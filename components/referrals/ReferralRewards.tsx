'use client';

import { useState } from 'react';

interface Transaction {
  id: string;
  type: 'earn' | 'withdraw' | 'refund';
  amount: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

const transactions: Transaction[] = [
  {
    id: '1',
    type: 'earn',
    amount: 150,
    description: 'Conversion from main promo link',
    date: '2024-06-15',
    status: 'completed',
  },
  {
    id: '2',
    type: 'earn',
    amount: 85,
    description: 'Conversion from social campaign',
    date: '2024-06-14',
    status: 'completed',
  },
  {
    id: '3',
    type: 'withdraw',
    amount: 1000,
    description: 'Withdrawal to bank account',
    date: '2024-06-10',
    status: 'completed',
  },
  {
    id: '4',
    type: 'earn',
    amount: 120,
    description: 'Conversion from email campaign',
    date: '2024-06-08',
    status: 'completed',
  },
  {
    id: '5',
    type: 'earn',
    amount: 95,
    description: 'Conversion from twitter',
    date: '2024-06-07',
    status: 'completed',
  },
];

const rewardTiers = [
  { tier: 'Bronze', conversions: '0-50', commission: '10%', badge: '🥉' },
  { tier: 'Silver', conversions: '51-100', commission: '12%', badge: '🥈' },
  { tier: 'Gold', conversions: '101-200', commission: '15%', badge: '🥇' },
  { tier: 'Platinum', conversions: '200+', commission: '20%', badge: '💎' },
];

export default function ReferralRewards() {
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'earn':
        return 'text-green-400';
      case 'withdraw':
        return 'text-blue-400';
      case 'refund':
        return 'text-red-400';
      default:
        return 'text-slate-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'earn':
        return '⬆️';
      case 'withdraw':
        return '⬇️';
      case 'refund':
        return '↩️';
      default:
        return '•';
    }
  };

  return (
    <div className="space-y-6">
      {/* Rewards Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-6">
          <p className="text-slate-300 text-sm">Current Balance</p>
          <p className="text-3xl font-bold text-green-400 mt-2">$2,540</p>
          <p className="text-slate-400 text-xs mt-2">Available for withdrawal</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-6">
          <p className="text-slate-300 text-sm">Total Earnings</p>
          <p className="text-3xl font-bold text-blue-400 mt-2">$7,460</p>
          <p className="text-slate-400 text-xs mt-2">All-time earnings</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6">
          <p className="text-slate-300 text-sm">Current Tier</p>
          <p className="text-3xl font-bold text-purple-400 mt-2">🥇 Gold</p>
          <p className="text-slate-400 text-xs mt-2">89/200 conversions</p>
        </div>
      </div>

      {/* Reward Tiers */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Commission Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {rewardTiers.map((item, i) => (
            <div
              key={i}
              className={`p-4 rounded-lg border transition-all ${
                i === 2
                  ? 'bg-yellow-500/10 border-yellow-500/30'
                  : 'bg-slate-700/50 border-white/10'
              }`}
            >
              <div className="text-2xl mb-2">{item.badge}</div>
              <h4 className="font-semibold text-white">{item.tier}</h4>
              <p className="text-xs text-slate-400 mt-1">{item.conversions}</p>
              <p className="text-lg font-bold text-green-400 mt-2">{item.commission}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Withdrawal Section */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Withdrawal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Amount</label>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">$</span>
              <input
                type="number"
                placeholder="500"
                min="100"
                step="10"
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">Minimum: $100</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Method</label>
            <select className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Bank Transfer</option>
              <option>PayPal</option>
              <option>Crypto Wallet</option>
              <option>Check</option>
            </select>
          </div>
        </div>

        <button className="mt-4 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors">
          Request Withdrawal
        </button>
      </div>

      {/* Transaction History */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Transaction History</h3>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Time</option>
            <option value="month">This Month</option>
            <option value="week">This Week</option>
          </select>
        </div>

        <div className="space-y-2">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <span className="text-xl">{getTypeIcon(transaction.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium">{transaction.description}</p>
                  <p className="text-xs text-slate-400">{transaction.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`font-bold ${getTypeColor(transaction.type)}`}>
                  {transaction.type === 'withdraw' ? '-' : '+'}${transaction.amount}
                </span>
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    transaction.status === 'completed'
                      ? 'bg-green-500/10 text-green-300'
                      : transaction.status === 'pending'
                        ? 'bg-yellow-500/10 text-yellow-300'
                        : 'bg-red-500/10 text-red-300'
                  }`}
                >
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
