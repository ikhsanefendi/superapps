'use client';

import { useState } from 'react';
import GeneralSettings from './GeneralSettings';
import SecuritySettings from './SecuritySettings';
import NotificationSettings from './NotificationSettings';
import BillingSettings from './BillingSettings';

type SettingsTab = 'general' | 'security' | 'notifications' | 'billing';

export default function SettingsPanel() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'billing', label: 'Billing', icon: '💳' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-2">Manage your account and preferences</p>
      </div>

      {/* Settings Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as SettingsTab)}
            className={`p-4 rounded-lg border transition-all ${
              activeTab === tab.id
                ? 'bg-blue-600/20 border-blue-500 text-white'
                : 'bg-slate-800/50 border-white/10 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="text-2xl mb-2">{tab.icon}</div>
            <div className="text-sm font-semibold">{tab.label}</div>
          </button>
        ))}
      </div>

      {/* Settings Content */}
      <div>
        {activeTab === 'general' && <GeneralSettings />}
        {activeTab === 'security' && <SecuritySettings />}
        {activeTab === 'notifications' && <NotificationSettings />}
        {activeTab === 'billing' && <BillingSettings />}
      </div>
    </div>
  );
}
