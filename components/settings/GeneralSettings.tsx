'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function GeneralSettings() {
  const [settings, setSettings] = useState({
    language: 'en',
    timezone: 'UTC',
    theme: 'dark',
    dateFormat: 'DD/MM/YYYY',
    currency: 'USD',
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    // TODO: Implement save settings API call
    console.log('Settings saved:', settings);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-6">
        <h3 className="text-lg font-semibold text-white">Preferences</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
            <select
              name="language"
              value={settings.language}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="en">English</option>
              <option value="id">Bahasa Indonesia</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Timezone</label>
            <select
              name="timezone"
              value={settings.timezone}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="UTC">UTC</option>
              <option value="GMT+7">GMT+7 (Asia/Jakarta)</option>
              <option value="EST">EST (America/New_York)</option>
              <option value="PST">PST (America/Los_Angeles)</option>
              <option value="CET">CET (Europe/Paris)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Theme</label>
            <select
              name="theme"
              value={settings.theme}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="auto">Auto</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Date Format</label>
            <select
              name="dateFormat"
              value={settings.dateFormat}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Currency</label>
            <select
              name="currency"
              value={settings.currency}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="IDR">IDR (Rp)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-slate-300 bg-transparent">
            Reset to Defaults
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
            Save Changes
          </Button>
        </div>
      </div>

      {/* API Settings */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">API Settings</h3>
        <p className="text-slate-400 text-sm">Manage your API keys for integrations</p>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">API Key</label>
          <div className="flex items-center gap-2">
            <Input
              type="password"
              value="sk_live_abc123def456ghi789"
              readOnly
              className="bg-white/5 border-white/10 text-slate-400 font-mono text-sm"
            />
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-slate-300 bg-transparent">
              Copy
            </Button>
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-slate-300 bg-transparent">
              Regenerate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
