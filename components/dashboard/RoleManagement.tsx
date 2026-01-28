'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'promoter' | 'viewer';
  joinDate: string;
  status: 'active' | 'inactive';
}

const initialMembers: TeamMember[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'john@example.com',
    role: 'admin',
    joinDate: '2024-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Jane Promoter',
    email: 'jane@example.com',
    role: 'promoter',
    joinDate: '2024-02-20',
    status: 'active',
  },
  {
    id: '3',
    name: 'Mike Viewer',
    email: 'mike@example.com',
    role: 'viewer',
    joinDate: '2024-03-10',
    status: 'inactive',
  },
];

const roleDescriptions = {
  admin: 'Full access to all features and team management',
  promoter: 'Can create and manage referral links',
  viewer: 'Read-only access to analytics and reports',
};

const roleColors = {
  admin: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
  promoter: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
  viewer: 'bg-slate-500/10 text-slate-300 border-slate-500/30',
};

export default function RoleManagement() {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'promoter' | 'viewer'>('promoter');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement invite API call
    setInviteEmail('');
    setShowInvite(false);
  };

  const handleRoleChange = (memberId: string, newRole: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: newRole as TeamMember['role'] } : m))
    );
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Team & Roles</h2>
          <p className="text-slate-400 mt-1">Manage team members and their permissions</p>
        </div>
        <Button
          onClick={() => setShowInvite(!showInvite)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
        >
          Invite Member
        </Button>
      </div>

      {/* Invite Form */}
      {showInvite && (
        <form onSubmit={handleInvite} className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="user@example.com"
                required
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Role</label>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as 'promoter' | 'viewer')}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="promoter">Promoter</option>
                <option value="viewer">Viewer</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              Send Invite
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowInvite(false)}
              className="border-white/10 hover:bg-white/5 text-slate-300"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Members List */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Member</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Role</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Join Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-white">{member.name}</p>
                      <p className="text-sm text-slate-400">{member.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {member.role === 'admin' ? (
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${roleColors.admin}`}>
                        Admin
                      </span>
                    ) : (
                      <select
                        value={member.role}
                        onChange={(e) => handleRoleChange(member.id, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="promoter">Promoter</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-300 text-sm">
                    {new Date(member.joinDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                        member.status === 'active'
                          ? 'bg-green-500/10 text-green-300 border-green-500/30'
                          : 'bg-slate-500/10 text-slate-300 border-slate-500/30'
                      }`}
                    >
                      {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {member.role !== 'admin' && (
                      <button
                        onClick={() => handleRemoveMember(member.id)}
                        className="text-red-400 hover:text-red-300 font-medium text-sm transition-colors"
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Descriptions */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Role Descriptions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(roleDescriptions).map(([role, description]) => (
            <div
              key={role}
              className={`p-4 border rounded-lg ${roleColors[role as keyof typeof roleColors]}`}
            >
              <h4 className="font-semibold mb-2 capitalize">{role}</h4>
              <p className="text-sm opacity-90">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
