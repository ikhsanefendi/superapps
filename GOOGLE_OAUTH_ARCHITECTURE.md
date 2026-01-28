# Google OAuth Integration - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          USER BROWSER                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────┐         ┌─────────────────────────────┐          │
│  │  Login Page          │         │  Google Login (popup)       │          │
│  │                      │   →→→   │  - Email verification      │          │
│  │  [Email/Pass Input]  │         │  - Password entry          │          │
│  │  [Google Button]     │         │  - 2FA (if enabled)        │          │
│  └──────────────────────┘         └─────────────────────────────┘          │
│         ▲                                       │                           │
│         │                                       ▼                           │
│         │                              Google redirects                    │
│         │                              with auth code                      │
│         │                                                                   │
│         └───────────────────────────────────────────────────────────────┐  │
│                                                                         │  │
└──────────────────────────────────────────────────────────────────────────┼──┘
                                                                            │
                                                                            ▼
                    ┌─────────────────────────────────────────────┐
                    │   GOOGLE OAUTH SERVER                       │
                    │  https://accounts.google.com                │
                    │  https://oauth2.googleapis.com              │
                    │  https://www.googleapis.com                 │
                    └─────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────┐
│                      NEXT.JS APPLICATION SERVER                              │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  POST /api/auth/google                                             │    │
│  │  ────────────────────────────────────────────────────────────────  │    │
│  │  1. Generate state token (CSRF protection)                         │    │
│  │  2. Generate nonce token                                           │    │
│  │  3. Set HTTP-only cookies with tokens                             │    │
│  │  4. Return Google authorization URL                               │    │
│  │  5. Browser redirects to Google login                             │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                               │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │  GET /api/auth/google/callback                                      │    │
│  │  ────────────────────────────────────────────────────────────────  │    │
│  │  1. Receive auth code from Google                                  │    │
│  │  2. Exchange code for access token                                 │    │
│  │     POST https://oauth2.googleapis.com/token                       │    │
│  │     - client_id, client_secret, code, redirect_uri               │    │
│  │                                                                     │    │
│  │  3. Fetch user info from Google                                    │    │
│  │     GET https://www.googleapis.com/oauth2/v2/userinfo             │    │
│  │     - Authorization: Bearer {accessToken}                          │    │
│  │                                                                     │    │
│  │  4. Query database for existing user                               │    │
│  │     SELECT * FROM users WHERE email = ?                           │    │
│  │                                                                     │    │
│  │  5. If user doesn't exist:                                         │    │
│  │     INSERT INTO users (email, name, avatar_url, ...)              │    │
│  │                                                                     │    │
│  │  6. Generate JWT tokens                                            │    │
│  │     - auth_token (Base64 encoded JWT)                             │    │
│  │     - refresh_token (Base64 encoded JWT)                          │    │
│  │                                                                     │    │
│  │  7. Store refresh token in database                                │    │
│  │     INSERT INTO refresh_tokens (...) VALUES (...)                 │    │
│  │                                                                     │    │
│  │  8. Set authentication cookies                                     │    │
│  │     - auth_token (httpOnly, Secure, SameSite=Lax)                │    │
│  │     - user_id (httpOnly, Secure, SameSite=Lax)                   │    │
│  │                                                                     │    │
│  │  9. Redirect to /dashboard                                         │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                               │
│  ┌──────────────────────────────────────────────────────────┐               │
│  │  AuthContext (contexts/AuthContext.tsx)                  │               │
│  │  ────────────────────────────────────────────────────   │               │
│  │  • loginWithGoogle()  - Initiates OAuth flow             │               │
│  │  • login()            - Email/password login             │               │
│  │  • logout()           - Clears auth state                │               │
│  │  • User state         - Persisted in localStorage        │               │
│  └──────────────────────────────────────────────────────────┘               │
│                                                                               │
│  ┌──────────────────────────────────────────────────────────┐               │
│  │  LoginForm (components/auth/LoginForm.tsx)               │               │
│  │  ────────────────────────────────────────────────────   │               │
│  │  • Email input field                                     │               │
│  │  • Password input field                                  │               │
│  │  • Google OAuth button → loginWithGoogle()               │               │
│  │  • Error handling                                        │               │
│  │  • Loading states                                        │               │
│  └──────────────────────────────────────────────────────────┘               │
│                                                                               │
│  ┌──────────────────────────────────────────────────────────┐               │
│  │  OAuth Utilities (lib/google-oauth.ts)                   │               │
│  │  ────────────────────────────────────────────────────   │               │
│  │  • getGoogleOAuthUrl() - Constructs auth URL             │               │
│  │  • exchangeGoogleCode() - Token exchange                 │               │
│  │  • getGoogleUserInfo() - Fetch user profile              │               │
│  │  • GOOGLE_CONFIG - OAuth configuration                   │               │
│  └──────────────────────────────────────────────────────────┘               │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────────────┐
│                          DATABASE (SUPABASE)                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                               │
│  Table: users                                                                │
│  ───────────────────────────────────────────────────────────                │
│  - id (PRIMARY KEY)                                                         │
│  - email (UNIQUE)                                                           │
│  - name                                                                      │
│  - avatar_url                                                               │
│  - password (NULL for OAuth users)                                          │
│  - created_at                                                               │
│  - updated_at                                                               │
│                                                                               │
│  Table: refresh_tokens                                                       │
│  ───────────────────────────────────────────────────────────                │
│  - id (PRIMARY KEY)                                                         │
│  - user_id (FOREIGN KEY → users.id)                                         │
│  - token (UNIQUE)                                                           │
│  - expires_at                                                               │
│  - created_at                                                               │
│                                                                               │
└──────────────────────────────────────────────────────────────────────────────┘


## OAuth Flow Sequence

Step 1: User Initiates Login
```

User clicks "Google" button on LoginForm
↓
loginWithGoogle() is called from AuthContext
↓
POST /api/auth/google is called

```

Step 2: Backend Prepares OAuth
```

/api/auth/google route:

- Generates random state token
- Generates random nonce token
- Sets HTTP-only cookies with state/nonce
- Returns Google authorization URL
  ↓
  Browser receives response with authUrl

```

Step 3: Redirect to Google
```

Browser redirected to:
https://accounts.google.com/o/oauth2/v2/auth?
client_id=...
redirect_uri=http://localhost:3000/api/auth/google/callback
response_type=code
scope=openid profile email
state=...
nonce=...
access_type=offline
prompt=consent

```

Step 4: User Authenticates with Google
```

User enters Google credentials
↓
Google verifies identity
↓
Google redirects back to our callback URL with code:
http://localhost:3000/api/auth/google/callback?code=4/...&state=...

```

Step 5: Backend Handles Callback
```

/api/auth/google/callback route receives auth code
↓
Exchange code for access token with Google:
POST https://oauth2.googleapis.com/token

- client_id, client_secret, code, redirect_uri, grant_type
  ↓
  Receive access_token and id_token from Google
  ↓
  Fetch user info from Google:
  GET https://www.googleapis.com/oauth2/v2/userinfo
  Header: Authorization: Bearer {accessToken}
  ↓
  Receive user profile: email, name, picture, etc.

```

Step 6: Create/Update User
```

Query database:
SELECT \* FROM users WHERE email = '{google_email}'
↓
If user exists:
Update user profile if needed
↓
If user doesn't exist:
INSERT INTO users (email, name, avatar_url, ...)
↓
User now exists in database

```

Step 7: Generate Auth Tokens
```

Create auth_token (JWT):
Base64({
sub: user_id,
email: user_email,
iat: current_timestamp
})
↓
Create refresh_token (JWT):
Base64({
sub: user_id,
type: 'refresh',
iat: current_timestamp
})
↓
Store refresh_token in database with expiration

```

Step 8: Set Cookies and Redirect
```

Response with Set-Cookie headers:

- auth_token=... (httpOnly, Secure, SameSite=Lax, Max-Age=7days)
- user_id=... (httpOnly, Secure, SameSite=Lax, Max-Age=7days)
  ↓
  HTTP 302 Redirect to /dashboard

```

Step 9: User Authenticated
```

Browser redirected to /dashboard
↓
Dashboard loads with authenticated user
↓
AuthContext reads cookies and maintains session
↓
User fully authenticated ✓

```


## Environment Configuration

```

.env.local
──────────────────────────────────────────
NEXT_PUBLIC_GOOGLE_CLIENT_ID=
254748377107-r8vlqkgvs3bqnt96haklls5nihu84vqn.apps.googleusercontent.com

NEXT_API_SECRET_KEY=
BNeu0sHzC_CUZveusQEKkJogc1MRHaML-nuSe

NEXT_PUBLIC_API_URL=
http://localhost:3000

NEXT_PUBLIC_SUPABASE_URL=
https://your-project.supabase.co

NEXT_PUBLIC_SUPABASE_ANON_KEY=
your-anon-key

```


## Security Features

1. CSRF Protection
   - Random state token generated per request
   - Stored in HTTP-only cookie
   - Validated on callback

2. Token Management
   - Access tokens generated from user data
   - Refresh tokens stored with expiration
   - HTTP-only cookies prevent XSS access

3. User Isolation
   - Users identified by unique email
   - OAuth users have NULL password field
   - Profile data from Google stored locally

4. Cookie Security
   - httpOnly: Prevents JavaScript access
   - Secure: HTTPS only in production
   - SameSite: Lax prevents CSRF attacks
   - Max-Age: 7 days expiration

5. Error Handling
   - All errors caught and logged
   - User-friendly error messages
   - No sensitive data exposed in responses
```
