# PromoHub - Theme & Features Guide

## Light & Dark Theme Support

PromoHub now supports both light and dark themes with seamless switching capability.

### Theme Features

#### 1. **Automatic Theme Detection**
- System automatically detects user's OS preference (light/dark)
- User preference is stored in localStorage
- Persists across sessions

#### 2. **Theme Toggle Button**
- Located in the top-right corner of pages
- Available on Home, Login, and Register pages
- Quick icon switch (Sun for dark mode, Moon for light mode)
- Smooth transitions between themes

#### 3. **Comprehensive Theme Implementation**
All components support both themes:
- **Light Theme**: Clean, professional, high-contrast for daytime use
- **Dark Theme**: Eye-friendly, modern, reduces strain for nighttime use

#### 4. **Color System**
Uses semantic design tokens that automatically adjust:
- `--primary` / `--primary-foreground`
- `--background` / `--foreground`
- `--card` / `--card-foreground`
- `--muted` / `--muted-foreground`
- `--accent` / `--accent-foreground`
- `--border` / `--input` / `--ring`

---

## Password Visibility Toggle

Both Login and Register forms now include password visibility controls.

### Features

#### 1. **Eye Icon Toggle**
- Click the eye icon in password fields to show/hide password
- Eye icon changes to EyeOff icon when password is visible
- Works for both password and confirm password fields

#### 2. **Visual Feedback**
- Icon color changes on hover
- Smooth transitions
- Disabled state when form is loading

#### 3. **Accessibility**
- Proper ARIA labels
- Keyboard accessible
- Screen reader friendly

---

## Superuser Account Setup

A superuser account has been created for administrative access.

### Superuser Credentials

```
Email: ikhsanefendi67@gmail.com
Password: Tps1234!@#$
Role: superuser
```

### Database Setup

Run the seed script to create the superuser:

```bash
# The script will:
# 1. Create user account with provided credentials
# 2. Create user profile
# 3. Grant superuser role
```

**Important**: In production, passwords should be hashed using bcrypt or similar secure methods.

---

## Animations & Transitions

The interface now includes smooth, professional animations throughout.

### Animation Types

#### 1. **Fade In Up** (`animate-fade-in-up`)
- Elements fade in while sliding up
- Used for: Page titles, CTAs, form sections
- Duration: 0.6s
- Staggered delays for sequential elements

#### 2. **Float** (`animate-float`)
- Subtle up-down floating motion
- Used for: Background elements, feature icons
- Duration: 3s
- Infinite loop

#### 3. **Scale In** (`animate-scale-in`)
- Elements scale from small to full size
- Used for: Feature cards, stats
- Duration: 0.5s
- Smooth easing

#### 4. **Slide In Right** (`animate-slide-in-right`)
- Elements slide in from the left
- Used for: Dashboard items
- Duration: 0.6s

#### 5. **Glow** (`animate-glow`)
- Subtle box-shadow pulsing effect
- Used for: Stats numbers, important metrics
- Duration: 2s
- Infinite loop

#### 6. **Shimmer** (`animate-shimmer`)
- Light shimmer effect across elements
- Used for: Loading states
- Duration: 2s

### Staggered Animation Delays

Elements on the same page use staggered delays for cascade effects:
- First element: 0s
- Second element: 0.1s
- Third element: 0.2s
- And so on...

This creates a wave-like entrance effect that's more engaging than simultaneous animations.

---

## Alignment & Layout

All components have been carefully aligned and spaced using Tailwind's gap and flex utilities.

### Key Layout Principles

1. **Flexbox First**: Primary layout method for most components
2. **Semantic Spacing**: Using Tailwind spacing scale (px-4, py-6, etc.)
3. **Responsive Design**: Mobile-first approach with md: and lg: breakpoints
4. **Visual Hierarchy**: Proper use of whitespace and sizing

### Pages Updated

1. **Home Page** (`/app/page.tsx`)
   - Navigation with theme toggle
   - Hero section with animations
   - Feature grid with hover effects
   - Stats section with glow effects
   - CTA section
   - Footer

2. **Login Page** (`/app/auth/login/page.tsx`)
   - Theme-aware background
   - Theme toggle in top-right
   - Animated card entrance
   - Password visibility toggle

3. **Register Page** (`/app/auth/register/page.tsx`)
   - Theme-aware background
   - Theme toggle in top-right
   - Animated card entrance
   - Password visibility toggles for both fields

---

## Component Updates

### ThemeProvider Component
- **Location**: `/components/ThemeProvider.tsx`
- **Purpose**: Manages theme state globally
- **Features**:
  - Auto-detection of system preference
  - localStorage persistence
  - Context-based theme management

### ThemeToggle Component
- **Location**: `/components/ThemeToggle.tsx`
- **Purpose**: Theme switching button
- **Features**:
  - Icon changes based on current theme
  - Click to toggle
  - Styled with hover effects

### Form Components
- **LoginForm**: Added password visibility toggle, theme-aware styling
- **RegisterForm**: Added dual password visibility toggles, theme-aware styling

---

## CSS Updates

### New Classes in globals.css

```css
/* Animation classes */
.animate-fade-in-up
.animate-slide-in-right
.animate-scale-in
.animate-float
.animate-glow
.animate-shimmer
```

### New Keyframes

```css
@keyframes fadeInUp
@keyframes slideInRight
@keyframes scaleIn
@keyframes float
@keyframes glow
@keyframes shimmer
```

---

## Usage Guide

### Applying Animations

```jsx
// Fade in with stagger
<div className="animate-fade-in-up" style={{ animationDelay: '0s' }}>
  Content
</div>

// Float effect
<div className="animate-float" style={{ animationDelay: '1s' }}>
  Icon
</div>

// Scale in
<div className="animate-scale-in">
  Card
</div>
```

### Using Theme Toggle

```jsx
import { ThemeToggle } from '@/components/ThemeToggle';

export default function MyPage() {
  return (
    <div>
      <ThemeToggle />
      {/* Rest of page */}
    </div>
  );
}
```

### Using ThemeProvider

Already configured in root layout - no additional setup needed!

---

## Testing Checklist

- [ ] Light theme loads correctly
- [ ] Dark theme loads correctly
- [ ] Theme toggle works on Home page
- [ ] Theme toggle works on Login page
- [ ] Theme toggle works on Register page
- [ ] Password visibility toggle works on login form
- [ ] Password visibility toggle works on both fields in register form
- [ ] Animations play smoothly on all pages
- [ ] Animations stagger correctly (cascade effect)
- [ ] Superuser account can be created (run seed script)
- [ ] All colors have proper contrast in both themes
- [ ] Responsive design works on mobile

---

## Future Enhancements

1. Add theme selector (more than just light/dark)
2. Custom color schemes
3. Animation speed settings (reduced motion preferences)
4. Theme preview before saving
5. Per-page theme overrides if needed
