# PromoHub - Referral Management System

## Project Overview

PromoHub adalah sistem manajemen promosi dan referral yang **sangat interaktif dan profesional**. Dibangun dengan Next.js 16, React 19, Tailwind CSS, dan Supabase, sistem ini menyediakan platform lengkap untuk mengelola referral links, tracking earnings, dan monitoring aktivitas user.

## Fitur Utama

### 1. **Sistem Authentication**
- Email & Password login/register
- Google OAuth integration (siap untuk implementasi)
- Session management dengan token refresh
- Context-based user state management

### 2. **Dashboard Utama**
- Welcome banner dengan profile user
- Statistics cards (subscribers, referrals, earnings, login count)
- Quick actions untuk creating referral links
- Recent activity timeline
- Professional dark theme dengan gradient accents

### 3. **Referral System**
- **Create & Manage Referral Links**: Buat unlimited referral links dengan nama custom
- **Link Performance Tracking**: Monitor clicks, conversions, dan earnings per link
- **Activity Status**: Activate/deactivate links anytime
- **Statistics Dashboard**: Charts untuk daily trends, activity distribution, device usage
- **Top Performing Links**: Leaderboard untuk link terbaik

### 4. **Rewards & Commission**
- **Real-time Balance Display**: Tampilkan saldo deposit yang tersedia
- **Commission Tiers**: Bronze (10%), Silver (12%), Gold (15%), Platinum (20%)
- **Transaction History**: Tracking earn, withdraw, dan refund dengan status
- **Flexible Withdrawal**: Support bank transfer, PayPal, crypto, check
- **Withdrawal Requests**: Minimum $100, transparent tracking

### 5. **Activity Tracking & Analytics**
- **Activity Timeline**: Detailed log dengan timestamps dan device info
  - Login/Logout events
  - Referral clicks dan conversions
  - Settings changes
- **Advanced Charts**: 
  - Daily activity trends (logins vs actions)
  - Activity by hour distribution
  - Activity type pie chart
  - Device usage breakdown
- **Filters**: By activity type dan date range
- **Export Reports**: Download untuk analysis

### 6. **Team & Role Management**
- **Role-Based Access Control**:
  - Admin: Full access
  - Promoter: Create & manage referral links
  - Viewer: Read-only analytics
- **Team Member Management**: Invite, edit roles, remove members
- **Active Sessions**: Monitor devices connected to account
- **Collaboration**: Share data dengan team members

### 7. **User Profile & Settings**
- **Profile Management**: Edit name, email, phone, company, location
- **Account Status**: Display membership level dan tier
- **Roles & Permissions**: List all active roles
- **Security**:
  - Change password
  - Two-factor authentication (2FA)
  - Active devices management
  - Session management
- **Preferences**:
  - Language selection
  - Timezone configuration
  - Theme settings
  - Date & currency format
- **Notification Settings**:
  - Email, push, SMS preferences
  - Per-event notification control
  - Quiet hours configuration
- **Billing**:
  - Current plan display
  - Auto-renewal management
  - Payment methods
  - Billing history & invoices

## Tech Stack

```
Frontend:
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Recharts (for charts)
- ShadcnUI (components)

Backend:
- Node.js runtime (Next.js API routes)
- Supabase (PostgreSQL database)
- Custom authentication

External APIs:
- Custom N8N API (login/logout endpoints)
- Vercel AI Gateway (optional for future AI features)
```

## Folder Structure

```
/app
  /auth
    /login - Login page
    /register - Register page
  /dashboard - Main dashboard
    /referrals - Referral management
    /activities - Activity tracking
    /settings - Account settings
  /api
    /auth
      /login - Login API route
      /logout - Logout API route
  page.tsx - Home page
  layout.tsx - Root layout with AuthProvider
  globals.css - Tailwind config & theme

/components
  /auth
    LoginForm.tsx
    RegisterForm.tsx
  /dashboard
    DashboardLayout.tsx
    DashboardOverview.tsx
    Sidebar.tsx
    TopNav.tsx
    UserProfile.tsx
    RoleManagement.tsx
    StatCard.tsx
  /referrals
    ReferralSystem.tsx
    ReferralLinks.tsx
    ReferralStats.tsx
    ReferralRewards.tsx
  /activities
    ActivityDashboard.tsx
    ActivityTimeline.tsx
    ActivityCharts.tsx
    ActivityFilter.tsx
  /settings
    SettingsPanel.tsx
    GeneralSettings.tsx
    SecuritySettings.tsx
    NotificationSettings.tsx
    BillingSettings.tsx

/contexts
  AuthContext.tsx - Global auth state management

/lib
  auth.ts - Authentication utilities
  utils.ts - Helper functions

/scripts
  01_create_tables.sql - Database schema
```

## Database Schema

### Tables Created:

1. **users** - User accounts
   - id, email, name, role, created_at, last_login

2. **profiles** - Extended user profiles
   - user_id, phone, company, location, bio, updated_at

3. **referral_links** - User referral links
   - id, user_id, code, name, target_url, is_active, created_at

4. **referral_clicks** - Track link clicks
   - id, link_id, timestamp, ip_address, user_agent, device_type

5. **conversions** - Track successful conversions
   - id, click_id, amount, commission, timestamp

6. **activities** - User activity log
   - id, user_id, activity_type, details, timestamp

7. **rewards** - Commission tracking
   - id, user_id, amount, type, status, created_at

8. **team_members** - Team collaboration
   - id, user_id, member_email, role, status, joined_at

## Environment Variables

Tambahkan ke Vercel project settings:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_API_BASE_URL=https://wabot-n8n.qivd2c.easypanel.host
NEXT_PUBLIC_GOOGLE_CLIENT_ID=254748377107-r8vlqkgvs3bqnt96haklls5nihu84vqn.apps.googleusercontent.com
NEXT_PUBLIC_API_SECRET_KEY=BNeu0sHzC_CUZveusQEKkJogc1MRHaML-nuSe
```

## Fitur Interaktif & Modern

### Design System:
- **Color Palette**: Dark slate background dengan blue-cyan gradients
- **Typography**: Clean sans-serif fonts (Geist)
- **Spacing**: Consistent Tailwind spacing scale
- **Visual Effects**: Glassmorphism, gradients, smooth transitions

### User Experience:
- Responsive design untuk mobile, tablet, desktop
- Real-time data updates
- Smooth animations dan transitions
- Clear visual hierarchy
- Accessible UI dengan proper ARIA labels
- Loading states dan error handling

### Interactive Elements:
- Toggle switches untuk feature activation
- Dropdown menus dengan filter options
- Modal dialogs untuk actions
- Collapsible sections
- Copy-to-clipboard buttons
- Expandable activity details

## API Integration Points

### Login Endpoint (dari user)
```
POST /webhook/login
Body: { email: string, password: string }
Response: { token, refresh_token, id, name, email, error? }
```

### Logout Endpoint (dari user)
```
POST /webhook/logout
Body: { refresh_token: string }
Response: { message?, error? }
```

## Setup Instructions

1. **Clone atau install project**:
   ```bash
   git clone <repo>
   cd promo-hub
   npm install
   ```

2. **Setup Supabase**:
   - Create Supabase project
   - Run migration: `/scripts/01_create_tables.sql`
   - Copy URL dan keys ke environment variables

3. **Configure API**:
   - Update `NEXT_PUBLIC_API_BASE_URL` dengan endpoint Anda
   - Setup API credentials di environment

4. **Run Development**:
   ```bash
   npm run dev
   ```

5. **Deploy to Vercel**:
   - Connect GitHub repository
   - Set environment variables
   - Deploy

## Future Enhancements

- [ ] Google OAuth full implementation
- [ ] Email notifications
- [ ] Advanced user analytics dengan ML predictions
- [ ] API key management
- [ ] Bulk import/export referrals
- [ ] Custom branding untuk referral pages
- [ ] Webhook support
- [ ] Integration dengan payment processors
- [ ] Advanced security features (IP whitelisting, etc)
- [ ] Multi-language support

## Testing Credentials

Untuk testing:
- Email: test@example.com
- Password: Test123456

## Support & Maintenance

- Regular security updates
- Performance monitoring
- User feedback integration
- Continuous improvement

---

**Built with v0.app - Vercel's AI Code Generator**
