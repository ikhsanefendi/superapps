'use client';

import { useAuth } from '@/contexts/AuthContext';
import StatCard from './StatCard';

export default function DashboardOverview() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-2">Welcome, {user?.name}!</h2>
        <p className="text-slate-300">
          Manage your promotions, track referrals, and monitor your performance all in one place.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Subscribers"
          value="1,234"
          change="+12%"
          icon="👥"
          color="blue"
        />
        <StatCard
          title="Active Referrals"
          value="89"
          change="+5%"
          icon="🔗"
          color="cyan"
        />
        <StatCard
          title="Total Earnings"
          value="$2,540"
          change="+23%"
          icon="💰"
          color="green"
        />
        <StatCard
          title="Login Count"
          value="342"
          change="+8%"
          icon="📊"
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-slate-800/50 border border-white/10 rounded-lg hover:bg-slate-800 transition-colors text-left">
            <div className="text-2xl mb-2">🔗</div>
            <h4 className="font-semibold text-white">Create Referral Link</h4>
            <p className="text-sm text-slate-400">Generate new promo link</p>
          </button>
          <button className="p-4 bg-slate-800/50 border border-white/10 rounded-lg hover:bg-slate-800 transition-colors text-left">
            <div className="text-2xl mb-2">👥</div>
            <h4 className="font-semibold text-white">Invite Team Member</h4>
            <p className="text-sm text-slate-400">Add collaborators</p>
          </button>
          <button className="p-4 bg-slate-800/50 border border-white/10 rounded-lg hover:bg-slate-800 transition-colors text-left">
            <div className="text-2xl mb-2">⚙️</div>
            <h4 className="font-semibold text-white">Settings</h4>
            <p className="text-sm text-slate-400">Manage account</p>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'New subscriber joined via referral', time: '2 hours ago', icon: '✨' },
            { action: 'Commission earned: $50', time: '5 hours ago', icon: '💎' },
            { action: 'Referral link created', time: '1 day ago', icon: '🔗' },
            { action: 'Account login', time: '1 day ago', icon: '🔓' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-3 bg-slate-800/50 border border-white/10 rounded-lg"
            >
              <span className="text-xl">{item.icon}</span>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{item.action}</p>
                <p className="text-slate-400 text-xs">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
