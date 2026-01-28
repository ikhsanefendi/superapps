'use client';

import { useState } from 'react';
import ReferralLinks from './ReferralLinks';
import ReferralStats from './ReferralStats';
import ReferralRewards from './ReferralRewards';

type ActiveTab = 'links' | 'stats' | 'rewards';

export default function ReferralSystem() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('links');

  const tabs = [
    { id: 'links', label: 'My Referral Links', icon: '🔗' },
    { id: 'stats', label: 'Statistics', icon: '📊' },
    { id: 'rewards', label: 'Rewards & Commission', icon: '💰' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Referral System</h1>
        <p className="text-slate-400 mt-2">Manage your referral links and track your earnings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as ActiveTab)}
            className={`px-4 py-3 font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'links' && <ReferralLinks />}
        {activeTab === 'stats' && <ReferralStats />}
        {activeTab === 'rewards' && <ReferralRewards />}
      </div>
    </div>
  );
}
