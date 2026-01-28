# Google OAuth Integration Guide

## Overview

This document outlines the Google OAuth 2.0 integration that has been added to the authentication system.

## Configuration

### Environment Variables

The following environment variables have been configured in `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=254748377107-r8vlqkgvs3bqnt96haklls5nihu84vqn.apps.googleusercontent.com
NEXT_API_SECRET_KEY=BNeu0sHzC_CUZveusQEKkJogc1MRHaML-nuSe
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Files Modified/Created

### 1. Authentication Context

**File**: `contexts/AuthContext.tsx`

- Added `loginWithGoogle: () => Promise<void>` method
- Handles Google OAuth flow initiation

### 2. Login Form Component

**File**: `components/auth/LoginForm.tsx`

- Added Google OAuth button with click handler
- Shows loading state during OAuth process
- Displays error messages if OAuth fails

### 3. Google OAuth API Routes

#### Initialize Google OAuth

**File**: `app/api/auth/google/route.ts`

- `POST /api/auth/google`
- Generates OAuth state and nonce for CSRF protection
- Returns Google authorization URL
- Stores state/nonce in HTTP-only cookies

#### Handle Google OAuth Callback

**File**: `app/api/auth/google/callback/route.ts`

- `GET /api/auth/google/callback`
- Exchanges authorization code for access token
- Fetches user information from Google
- Creates or updates user in database
- Sets authentication cookies
- Redirects to dashboard on success

### 4. OAuth Utilities

**File**: `lib/google-oauth.ts`

- Helper functions for Google OAuth operations:
  - `getGoogleOAuthUrl()` - Constructs OAuth authorization URL
  - `exchangeGoogleCode()` - Exchanges auth code for tokens
  - `getGoogleUserInfo()` - Retrieves user info from Google

## OAuth Flow

```
1. User clicks "Google" button on login page
   ↓
2. LoginForm calls loginWithGoogle()
   ↓
3. POST /api/auth/google
   - Generates state & nonce
   - Returns Google authorization URL
   ↓
4. Browser redirects to Google login
   ↓
5. User authenticates with Google
   ↓
6. Google redirects to /api/auth/google/callback?code=...&state=...
   ↓
7. Exchange code for token
   ↓
8. Fetch user info from Google
   ↓
9. Create/update user in database
   ↓
10. Set authentication cookies
    ↓
11. Redirect to /dashboard
```

## Security Features

- **CSRF Protection**: Random state token generated and validated
- **Nonce**: Unique nonce included in token request
- **HTTP-only Cookies**: Authentication tokens stored securely
- **Token Expiration**: Refresh tokens expire after 30 days
- **Secure Flag**: Cookies marked as secure in production
- **SameSite**: Cookies set with SameSite=Lax

## Database Integration

The callback route integrates with Supabase:

- Creates new users if they don't exist
- Uses Google profile information (name, picture, email)
- Stores refresh tokens with expiration
- Tracks Google OAuth users (null password field)

## Testing the Integration

1. **Development Server**

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

2. **Navigate to Login Page**
   - Go to `http://localhost:3000/auth/login`
   - Click the Google button

3. **Expected Behavior**
   - Redirected to Google login
   - After authentication, redirected to dashboard
   - User data saved in database
   - Authentication state maintained in context

## Error Handling

Common errors and handling:

- **Missing Client ID**: Returns 500 with "Google Client ID is not configured"
- **Invalid Code**: Returns error from token exchange
- **Failed User Fetch**: Returns error from user info endpoint
- **Database Insert Error**: Returns "Failed to create user"

All errors are logged to server console and returned to client.

## Next Steps (Optional Enhancements)

1. **Token Refresh**: Implement automatic token refresh before expiration
2. **Scope Expansion**: Add additional OAuth scopes as needed
3. **User Profile**: Display user's Google profile picture
4. **Account Linking**: Allow linking Google OAuth to existing accounts
5. **Sign Out**: Revoke Google tokens on logout
6. **Multi-provider**: Add Facebook, GitHub OAuth
7. **Token Validation**: Verify JWT tokens on protected routes

## Troubleshooting

### "redirect_uri_mismatch" Error

- Ensure `NEXT_PUBLIC_API_URL` matches your deployment URL
- Add the callback URL to Google Console Authorized Redirect URIs

### "Client ID not found"

- Verify `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set in .env.local
- Check the ID is correct from Google Console

### Users not created

- Ensure Supabase `users` table exists with proper schema
- Check `refresh_tokens` table for token storage
- Verify database permissions

### Authentication not persisting

- Check browser cookies are enabled
- Verify `NEXT_PUBLIC_SUPABASE_URL` and keys are configured
- Check localStorage for auth data after OAuth callback
