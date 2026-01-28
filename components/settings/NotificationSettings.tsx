'use client';

import { useState } from 'react';

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  email: boolean;
  push: boolean;
  sms: boolean;
}

const initialSettings: NotificationSetting[] = [
  {
    id: '1',
    title: 'New Subscriber',
    description: 'Get notified when someone joins through your referral link',
    email: true,
    push: true,
    sms: false,
  },
  {
    id: '2',
    title: 'Conversion',
    description: 'Receive alerts when a subscriber makes a purchase',
    email: true,
    push: true,
    sms: true,
  },
  {
    id: '3',
    title: 'Withdrawal Request',
    description: 'Get updates on your withdrawal status',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: '4',
    title: 'Security Alert',
    description: 'Important security notifications',
    email: true,
    push: true,
    sms: true,
  },
  {
    id: '5',
    title: 'Marketing Updates',
    description: 'News, tips, and special offers',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: '6',
    title: 'Account Activity',
    description: 'Digest of your account activity',
    email: true,
    push: false,
    sms: false,
  },
];

export default function NotificationSettings() {
  const [settings, setSettings] = useState<NotificationSetting[]>(initialSettings);

  const handleToggle = (id: string, type: 'email' | 'push' | 'sms') => {
    setSettings((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, [type]: !s[type] }
          : s
      )
    );
  };

  const handleSelectAll = (type: 'email' | 'push' | 'sms', value: boolean) => {
    setSettings((prev) =>
      prev.map((s) => ({
        ...s,
        [type]: value,
      }))
    );
  };

  const allEmailEnabled = settings.every((s) => s.email);
  const allPushEnabled = settings.every((s) => s.push);
  const allSmsEnabled = settings.every((s) => s.sms);

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Notification Channels</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: '📧', label: 'Email', description: 'Receive notifications via email' },
            { icon: '🔔', label: 'Push', description: 'Browser push notifications' },
            { icon: '💬', label: 'SMS', description: 'Text message notifications' },
          ].map((channel) => (
            <div key={channel.label} className="p-4 bg-white/5 border border-white/10 rounded-lg">
              <div className="text-2xl mb-2">{channel.icon}</div>
              <h4 className="font-semibold text-white">{channel.label}</h4>
              <p className="text-xs text-slate-400 mt-1">{channel.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Notification Types</h3>
          <div className="flex gap-4">
            {[
              { label: 'Email', key: 'email', value: allEmailEnabled },
              { label: 'Push', key: 'push', value: allPushEnabled },
              { label: 'SMS', key: 'sms', value: allSmsEnabled },
            ].map((channel) => (
              <label key={channel.key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channel.value}
                  onChange={(e) => handleSelectAll(channel.key as 'email' | 'push' | 'sms', e.target.checked)}
                  className="w-4 h-4 rounded bg-white/10 border-white/20 cursor-pointer"
                />
                <span className="text-sm text-slate-300">{channel.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Notification Items */}
        <div className="space-y-3">
          {settings.map((setting) => (
            <div key={setting.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-white">{setting.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{setting.description}</p>
              </div>

              <div className="flex gap-4 ml-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={setting.email}
                    onChange={() => handleToggle(setting.id, 'email')}
                    className="w-4 h-4 rounded bg-white/10 border-white/20 cursor-pointer"
                  />
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={setting.push}
                    onChange={() => handleToggle(setting.id, 'push')}
                    className="w-4 h-4 rounded bg-white/10 border-white/20 cursor-pointer"
                  />
                </label>

                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={setting.sms}
                    onChange={() => handleToggle(setting.id, 'sms')}
                    className="w-4 h-4 rounded bg-white/10 border-white/20 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quiet Hours */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Quiet Hours</h3>
        <p className="text-slate-400 text-sm">Don't receive notifications during these hours</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Start Time</label>
            <input
              type="time"
              defaultValue="22:00"
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">End Time</label>
            <input
              type="time"
              defaultValue="08:00"
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            defaultChecked
            className="w-4 h-4 rounded bg-white/10 border-white/20 cursor-pointer"
          />
          <span className="text-sm text-slate-300">Enable Quiet Hours</span>
        </label>
      </div>
    </div>
  );
}
