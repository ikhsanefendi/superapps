'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Device {
  id: string;
  name: string;
  type: string;
  browser: string;
  lastActive: string;
  current: boolean;
}

const devices: Device[] = [
  {
    id: '1',
    name: 'MacBook Pro',
    type: 'desktop',
    browser: 'Chrome',
    lastActive: '2024-06-15 14:32',
    current: true,
  },
  {
    id: '2',
    name: 'iPhone 15',
    type: 'mobile',
    browser: 'Safari',
    lastActive: '2024-06-14 18:20',
    current: false,
  },
  {
    id: '3',
    name: 'iPad Air',
    type: 'tablet',
    browser: 'Safari',
    lastActive: '2024-06-10 10:15',
    current: false,
  },
];

export default function SecuritySettings() {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);

  return (
    <div className="space-y-6">
      {/* Change Password */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Password</h3>
            <p className="text-slate-400 text-sm mt-1">Change your password regularly to keep your account secure</p>
          </div>
          <Button
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            {showPasswordForm ? 'Cancel' : 'Change Password'}
          </Button>
        </div>

        {showPasswordForm && (
          <form className="space-y-4 pt-4 border-t border-white/10">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">New Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>

            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Update Password
            </Button>
          </form>
        )}
      </div>

      {/* Two-Factor Authentication */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Two-Factor Authentication</h3>
            <p className="text-slate-400 text-sm mt-1">Add an extra layer of security to your account</p>
          </div>
          <Button
            onClick={() => setShowTwoFactorSetup(!showTwoFactorSetup)}
            className={`font-semibold ${
              twoFactorEnabled
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {twoFactorEnabled ? '✓ Enabled' : 'Enable 2FA'}
          </Button>
        </div>

        {showTwoFactorSetup && !twoFactorEnabled && (
          <div className="space-y-4 pt-4 border-t border-white/10">
            <p className="text-slate-300 text-sm">
              Scan this QR code with an authenticator app (Google Authenticator, Authy, Microsoft Authenticator, etc.):
            </p>
            <div className="bg-white/10 p-6 rounded-lg w-fit">
              <div className="w-32 h-32 bg-white/20 rounded flex items-center justify-center text-white text-xs">
                QR Code
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Enter 6-digit code</label>
              <Input
                placeholder="000000"
                maxLength={6}
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>

            <div className="flex gap-2">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Verify & Enable
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowTwoFactorSetup(false)}
                className="border-white/10 hover:bg-white/5 text-slate-300"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {twoFactorEnabled && (
          <div className="pt-4 border-t border-white/10 bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <p className="text-green-400 text-sm">✓ Two-factor authentication is enabled for your account</p>
          </div>
        )}
      </div>

      {/* Active Sessions */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Active Sessions</h3>
        <p className="text-slate-400 text-sm">Manage your connected devices</p>

        <div className="space-y-3">
          {devices.map((device) => (
            <div key={device.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{device.type === 'mobile' ? '📱' : device.type === 'tablet' ? '📱' : '💻'}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-white">{device.name}</p>
                    {device.current && (
                      <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded font-semibold">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    {device.browser} • Last active: {device.lastActive}
                  </p>
                </div>
              </div>
              {!device.current && (
                <Button
                  variant="outline"
                  className="border-red-500/30 hover:bg-red-500/10 text-red-400 text-sm bg-transparent"
                >
                  Sign out
                </Button>
              )}
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-full border-red-500/30 hover:bg-red-500/10 text-red-400 font-semibold mt-4 bg-transparent"
        >
          Sign out all other sessions
        </Button>
      </div>
    </div>
  );
}
