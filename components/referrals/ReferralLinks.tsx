'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ReferralLink {
  id: string;
  name: string;
  url: string;
  code: string;
  createdAt: string;
  clicks: number;
  conversions: number;
  earnings: number;
  isActive: boolean;
}

const sampleLinks: ReferralLink[] = [
  {
    id: '1',
    name: 'Main Promotion',
    url: 'https://promo.hub/ref/abc123',
    code: 'abc123',
    createdAt: '2024-01-15',
    clicks: 1240,
    conversions: 89,
    earnings: 2540,
    isActive: true,
  },
  {
    id: '2',
    name: 'Social Media Campaign',
    url: 'https://promo.hub/ref/xyz789',
    code: 'xyz789',
    createdAt: '2024-02-20',
    clicks: 856,
    conversions: 64,
    earnings: 1920,
    isActive: true,
  },
  {
    id: '3',
    name: 'Email List',
    url: 'https://promo.hub/ref/def456',
    code: 'def456',
    createdAt: '2024-03-10',
    clicks: 432,
    conversions: 28,
    earnings: 840,
    isActive: false,
  },
];

export default function ReferralLinks() {
  const [links, setLinks] = useState<ReferralLink[]>(sampleLinks);
  const [showCreate, setShowCreate] = useState(false);
  const [formData, setFormData] = useState({ name: '', targetUrl: '' });
  const [copied, setCopied] = useState<string | null>(null);

  const handleCreateLink = (e: React.FormEvent) => {
    e.preventDefault();
    const newLink: ReferralLink = {
      id: String(links.length + 1),
      name: formData.name,
      url: `https://promo.hub/ref/${Math.random().toString(36).substr(2, 6)}`,
      code: Math.random().toString(36).substr(2, 6),
      createdAt: new Date().toISOString().split('T')[0],
      clicks: 0,
      conversions: 0,
      earnings: 0,
      isActive: true,
    };
    setLinks([...links, newLink]);
    setFormData({ name: '', targetUrl: '' });
    setShowCreate(false);
  };

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleToggleStatus = (id: string) => {
    setLinks(
      links.map((link) =>
        link.id === id ? { ...link, isActive: !link.isActive } : link
      )
    );
  };

  const handleDeleteLink = (id: string) => {
    setLinks(links.filter((link) => link.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Create New Link */}
      <div className="flex justify-end">
        <Button
          onClick={() => setShowCreate(!showCreate)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          + Create New Link
        </Button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateLink} className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Link Name</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Twitter Campaign"
              required
              className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target URL</label>
            <Input
              value={formData.targetUrl}
              onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
              placeholder="https://example.com"
              type="url"
              className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex gap-2">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Create Link
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreate(false)}
              className="border-white/10 hover:bg-white/5 text-slate-300"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Links List */}
      <div className="grid grid-cols-1 gap-4">
        {links.map((link) => (
          <div
            key={link.id}
            className="bg-slate-800/50 border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Left Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-semibold text-white">{link.name}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      link.isActive
                        ? 'bg-green-500/10 text-green-300 border-green-500/30'
                        : 'bg-slate-500/10 text-slate-300 border-slate-500/30'
                    }`}
                  >
                    {link.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <code className="bg-slate-900/50 px-3 py-1 rounded text-cyan-400 text-sm font-mono">
                    {link.url}
                  </code>
                  <button
                    onClick={() => handleCopy(link.url, link.id)}
                    className="p-1.5 hover:bg-white/10 rounded transition-colors"
                  >
                    {copied === link.id ? (
                      <span className="text-green-400 text-sm">✓ Copied</span>
                    ) : (
                      <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 3a1 1 0 011-1h2a1 1 0 011 1v1h2V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v1H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2h-2V3z" />
                      </svg>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-400">Created {link.createdAt}</p>
              </div>

              {/* Stats */}
              <div className="flex gap-6 py-4 lg:py-0 lg:border-l lg:border-white/10 lg:pl-6">
                <div>
                  <p className="text-xs text-slate-400">Clicks</p>
                  <p className="text-xl font-bold text-white">{link.clicks.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Conversions</p>
                  <p className="text-xl font-bold text-cyan-400">{link.conversions}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Earnings</p>
                  <p className="text-xl font-bold text-green-400">${link.earnings.toLocaleString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 lg:flex-col lg:border-l lg:border-white/10 lg:pl-6">
                <button
                  onClick={() => handleToggleStatus(link.id)}
                  className="px-3 py-1 text-sm rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
                >
                  {link.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => handleDeleteLink(link.id)}
                  className="px-3 py-1 text-sm rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
