# Superuser Setup Instructions

## Overview

A superuser account has been created for administrative access to PromoHub.

## Account Details

```
Email: ikhsanefendi67@gmail.com
Password: Tps1234!@#$
Role: superuser
```

## Initial Setup Steps

### Step 1: Create Superuser in Database

Run the Supabase migration script to seed the superuser account:

```bash
# Execute the SQL script in Supabase SQL Editor
scripts/02_seed_superuser.sql
```

**Or manually in Supabase SQL Editor:**

```sql
-- This will:
-- 1. Create the user account
-- 2. Create user profile
-- 3. Set up superuser role
-- 4. Grant all permissions
```

### Step 2: Login with Superuser Account

1. Navigate to `/auth/login`
2. Enter email: `ikhsanefendi67@gmail.com`
3. Click the eye icon to reveal the password field
4. Enter password: `Tps1234!@#$`
5. Click Login button

### Step 3: Verify Superuser Access

Once logged in, the superuser should have:
- Access to all dashboard features
- Ability to manage all users
- Access to settings and admin panels
- Role management capabilities
- Activity tracking and analytics
- Referral system management

## Important Security Notes

⚠️ **PRODUCTION CONSIDERATIONS:**

1. **Change Superuser Password**
   - This is a demo password, must be changed in production
   - Use strong, unique passwords (min 16 characters with special chars)

2. **Password Hashing**
   - Current setup stores passwords as plain text (for demo)
   - In production, implement bcrypt or similar
   - Never store plaintext passwords in database

3. **Multi-Factor Authentication**
   - Implement 2FA for superuser accounts
   - Use authenticator apps (Google Authenticator, Authy)
   - Consider enforcing 2FA for all admin accounts

4. **Audit Logging**
   - Track all superuser actions
   - Implement activity logging for sensitive operations
   - Store logs in secure, immutable storage

5. **Rate Limiting**
   - Add rate limiting on login attempts
   - Prevent brute force attacks
   - Implement CAPTCHA for failed attempts

6. **Session Management**
   - Set appropriate session timeouts
   - Implement automatic logout on inactivity
   - Use secure, HTTP-only cookies

## Theme & Password Features

### Light/Dark Theme
- The login page supports both light and dark themes
- Use the theme toggle (sun/moon icon) in top-right corner
- Theme preference is saved to localStorage

### Password Visibility
- The password field has an eye icon to toggle visibility
- Click the eye to show/hide password
- Works on both login and register pages

## Testing Login

### Test Case 1: Successful Login
```
1. Go to /auth/login
2. Enter: ikhsanefendi67@gmail.com
3. Enter: Tps1234!@#$
4. Click Login
5. Expected: Redirects to /dashboard
```

### Test Case 2: Password Visibility
```
1. Go to /auth/login
2. Click eye icon in password field
3. Expected: Password should be visible
4. Click again
5. Expected: Password should be hidden
```

### Test Case 3: Theme Toggle
```
1. Go to /auth/login
2. Click the theme toggle (sun/moon icon)
3. Expected: Page switches between light and dark theme
4. Refresh page
5. Expected: Theme preference persists
```

## API Integration

The superuser account is created locally, but you'll need to:

1. **Sync with N8N API** if required:
   ```bash
   POST /webhook/login
   {
     "email": "ikhsanefendi67@gmail.com",
     "password": "Tps1234!@#$"
   }
   ```

2. **Update profile data** if needed:
   - Name: Super Admin
   - Company: PromoHub
   - Role: superuser
   - Commission Rate: 20%

## Permissions

Superuser has access to:

| Feature | Superuser |
|---------|----------|
| View Dashboard | ✅ |
| Manage Users | ✅ |
| View Analytics | ✅ |
| Create Referrals | ✅ |
| View Activities | ✅ |
| Access Settings | ✅ |
| Manage Roles | ✅ |
| Manage Permissions | ✅ |
| View All Reports | ✅ |

## Troubleshooting

### Issue: Login fails with "Invalid credentials"
- Check email spelling: `ikhsanefendi67@gmail.com`
- Verify password: `Tps1234!@#$`
- Ensure migration script was executed
- Check browser console for error details

### Issue: Can't see password field content
- Click the eye icon to toggle visibility
- Check that browser hasn't autofilled with different text
- Try clearing the field and re-entering

### Issue: Theme not changing
- Check that localStorage is enabled in browser
- Try clearing browser cache
- Refresh the page after toggling theme

### Issue: Redirects to login after creating account
- Ensure AuthContext is properly configured
- Check that token is being saved to localStorage
- Verify API responses are correct

## Next Steps

1. ✅ Create superuser account (done)
2. ✅ Add theme support (done)
3. ✅ Add password visibility toggle (done)
4. ⚠️ Configure secure password storage (TODO)
5. ⚠️ Implement 2FA (TODO)
6. ⚠️ Set up audit logging (TODO)
7. ⚠️ Add rate limiting (TODO)

## Support

For issues or questions:
1. Check THEME_AND_FEATURES.md for animation and theme details
2. Review PROJECT_OVERVIEW.md for system architecture
3. Check browser console for error messages
4. Verify database schema with `02_seed_superuser.sql`
