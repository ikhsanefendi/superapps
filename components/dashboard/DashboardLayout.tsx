'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import DashboardOverview from './DashboardOverview';
import UserProfile from './UserProfile';
import RoleManagement from './RoleManagement';

type ActiveTab = 'overview' | 'profile' | 'roles';

export default function DashboardLayout() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Top Navigation */}
        <TopNav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Content Area */}
        <main className="p-6 lg:p-8">
          {activeTab === 'overview' && <DashboardOverview />}
          {activeTab === 'profile' && <UserProfile />}
          {activeTab === 'roles' && <RoleManagement />}
        </main>
      </div>
    </div>
  );
}
