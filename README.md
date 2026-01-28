# PromoHub - Referral Management System

> A comprehensive, modern, and interactive SaaS platform for managing referrals, tracking earnings, and monitoring user activities.

![PromoHub](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-black?logo=supabase)

## Features

### Referral Management
- Create unlimited referral links with custom names
- Real-time performance tracking (clicks, conversions, earnings)
- Activate/deactivate links instantly
- Detailed analytics per link

### Earnings & Rewards
- Tiered commission system (10%-20%)
- Real-time balance tracking
- Transaction history with status
- Multiple withdrawal methods (Bank, PayPal, Crypto, Check)
- Flexible withdrawal management

### Activity Tracking
- Comprehensive activity timeline with timestamps
- Charts for trends, hourly distribution, activity types
- Device usage analytics
- Exportable reports

### User Management
- Role-based access control (Admin, Promoter, Viewer)
- Team collaboration features
- Active sessions management
- Two-factor authentication

### Settings & Account
- Profile customization
- Security settings (password change, 2FA)
- Notification preferences (Email, Push, SMS)
- Billing management
- API key management

## Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd promo-hub
npm install
```

2. **Setup Supabase**
- Create a new Supabase project
- Copy the migration script from `/scripts/01_create_tables.sql`
- Run it in your Supabase SQL editor

3. **Environment Variables**
Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_API_BASE_URL=https://wabot-n8n.qivd2c.easypanel.host
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
NEXT_PUBLIC_API_SECRET_KEY=your_api_secret_key
```

4. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages & Routes

### Public Routes
- `/` - Home page with features showcase
- `/auth/login` - User login
- `/auth/register` - User registration

### Protected Routes (Requires Authentication)
- `/dashboard` - Main dashboard overview
- `/dashboard/referrals` - Referral links management
  - `/dashboard/referrals` - Create and manage links
  - `/dashboard/referrals` (stats tab) - Performance analytics
  - `/dashboard/referrals` (rewards tab) - Earnings tracking
- `/dashboard/activities` - Activity tracking & analytics
- `/dashboard/settings` - Account settings
  - General preferences
  - Security settings
  - Notification preferences
  - Billing management

## Project Structure

```
promo-hub/
├── app/                          # Next.js app directory
│   ├── auth/                     # Authentication pages
│   ├── dashboard/                # Protected dashboard routes
│   ├── api/                      # API routes
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Tailwind config
├── components/                   # React components
│   ├── auth/                     # Auth forms
│   ├── dashboard/                # Dashboard components
│   ├── referrals/                # Referral management
│   ├── activities/               # Activity tracking
│   └── settings/                 # Settings pages
├── contexts/                     # React contexts
│   └── AuthContext.tsx           # Global auth state
├── lib/                          # Utilities
│   ├── auth.ts                   # Auth utilities
│   └── utils.ts                  # Helper functions
├── scripts/                      # Database scripts
│   └── 01_create_tables.sql      # Schema creation
├── PROJECT_OVERVIEW.md           # Detailed project docs
└── README.md                     # This file
```

## Authentication Flow

### Email/Password Login
1. User enters credentials
2. API call to `/webhook/login` (your N8N endpoint)
3. Receives `token`, `refresh_token`, user data
4. Store in localStorage + Supabase
5. Redirect to dashboard

### Google OAuth (Prepared)
- Configuration ready in components
- Implement callback handler in `/app/api/auth/callback/google`

## Database Schema

### Key Tables
- `users` - User accounts
- `profiles` - Extended user info
- `referral_links` - User's referral links
- `referral_clicks` - Link click tracking
- `conversions` - Conversion tracking
- `activities` - Activity log
- `rewards` - Commission tracking
- `team_members` - Team collaboration

See `/scripts/01_create_tables.sql` for full schema.

## API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/logout
```

### Activity Tracking
- Activities are automatically tracked on user actions
- Data stored in Supabase

## Styling

- **Framework**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Charts**: Recharts
- **Theme**: Dark mode with blue-cyan gradients

## Performance

- Server-side rendering for fast initial load
- Client-side hydration for interactive components
- Optimized images and assets
- Database indexing for queries
- API route optimization

## Security

- Secure token storage
- HTTPS-only deployment
- SQL injection prevention (parameterized queries)
- XSS protection
- CORS configuration
- Two-factor authentication support

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in project settings
4. Deploy

```bash
vercel deploy
```

### Deploy Elsewhere
- Ensure Node.js 18+ runtime
- Configure environment variables
- Run build: `npm run build`
- Start server: `npm start`

## API Integration

### Login Endpoint (Your N8N)
```
POST /webhook/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token",
  "refresh_token": "refresh_token",
  "id": "user_id",
  "name": "User Name",
  "email": "user@example.com"
}
```

### Logout Endpoint (Your N8N)
```
POST /webhook/logout
Content-Type: application/json

{
  "refresh_token": "refresh_token"
}

Response:
{
  "message": "Logged out successfully"
}
```

## Development Tips

### Adding New Features
1. Create component in `/components`
2. Add route in `/app` if needed
3. Connect to Supabase for data
4. Update AuthContext if state is needed

### Database Changes
1. Create migration in `/scripts`
2. Update types in components
3. Update API calls

### Testing
- Use development server with real data
- Check browser console for errors
- Use Supabase console for data verification

## Troubleshooting

### Login not working
- Check API_BASE_URL environment variable
- Verify N8N webhook is accessible
- Check browser console for errors

### Database errors
- Run migration script again
- Check Supabase connection
- Verify environment variables

### Build errors
- Clear `.next` folder
- Reinstall dependencies: `npm install`
- Check Node.js version

## Contributing

1. Create a feature branch
2. Make changes
3. Test locally
4. Create pull request

## License

MIT License - feel free to use this project

## Support

For issues and questions:
- Check documentation in `/PROJECT_OVERVIEW.md`
- Review API endpoints section
- Verify environment variables
- Check Supabase logs

## Roadmap

- [ ] Google OAuth implementation
- [ ] Email notifications
- [ ] Advanced analytics with ML
- [ ] API key management
- [ ] Bulk import/export
- [ ] Custom referral pages
- [ ] Webhook system
- [ ] Payment processor integration
- [ ] Multi-language support

## Built With

- [Next.js 16](https://nextjs.org) - React framework
- [React 19](https://react.dev) - UI library
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Supabase](https://supabase.com) - Database & Auth
- [Recharts](https://recharts.org) - Charts
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [shadcn/ui](https://ui.shadcn.com) - UI components

---

Made with passion using v0.app
