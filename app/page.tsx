'use client';

import Link from 'next/link';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-8 py-6 animate-fade-in-up">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
          DOIEHub
        </div>
        <div className="flex gap-4 items-center">
          <ThemeToggle />
          <Link
            href="/auth/login"
            className="px-6 py-2 rounded-lg text-foreground hover:bg-accent/20 transition-colors font-medium"
          >
            Login
          </Link>
          <Link
            href="/auth/register"
            className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-28 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in-up">
          Manage Your <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">Referral Business</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          DOIEHub is the all-in-one platform for promotion management, referral tracking, and user activity analytics. 
          Create referral links, monitor performance, and earn commissions with ease.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <Link
            href="/auth/register"
            className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Free Trial
          </Link>
          <Link
            href="/auth/login"
            className="px-8 py-3 border border-border hover:border-accent rounded-lg text-foreground font-semibold transition-all transform hover:scale-105 hover:bg-accent/10"
          >
            Already have account?
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {[
            {
              icon: '🔗',
              title: 'Referral Links',
              description: 'Create and manage unlimited referral links with custom tracking',
            },
            {
              icon: '📊',
              title: 'Advanced Analytics',
              description: 'Track clicks, conversions, and earnings in real-time',
            },
            {
              icon: '💰',
              title: 'Commission Management',
              description: 'Transparent commission tracking and flexible withdrawal options',
            },
            {
              icon: '👥',
              title: 'Team Management',
              description: 'Collaborate with team members with role-based access',
            },
            {
              icon: '📈',
              title: 'Activity Tracking',
              description: 'Monitor all user activities and login history',
            },
            {
              icon: '🛡️',
              title: 'Secure & Reliable',
              description: 'Enterprise-grade security with 99.9% uptime',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="p-6 bg-background border border-border rounded-xl hover:bg-accent/10 dark:hover:bg-white/10 transition-all hover:border-primary/50 dark:hover:border-blue-500/50 hover:shadow-lg hover:scale-105 transform animate-scale-in"
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <div className="text-3xl mb-3 animate-float" style={{ animationDelay: `${0.2 * i}s` }}>{feature.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-16 border-y border-border animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { label: 'Active Users', value: '10K+' },
            { label: 'Referrals Tracked', value: '500K+' },
            { label: 'Earnings Paid', value: '$2M+' },
            { label: 'Uptime', value: '99.9%' },
          ].map((stat, i) => (
            <div key={i} className="text-center animate-scale-in" style={{ animationDelay: `${0.1 * i}s` }}>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2 animate-glow">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 py-16 text-center">
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 dark:from-blue-600/20 dark:to-cyan-600/20 border border-primary/30 dark:border-blue-500/30 rounded-2xl p-12 animate-fade-in-up hover:shadow-2xl transition-all" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Boost Your Earnings?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of successful promoters using DOIEHub to manage their referral business.
          </p>
          <Link
            href="/auth/register"
            className="inline-block px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border mt-20 py-8 text-center text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
        <p>&copy; 2024 DOIEHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
