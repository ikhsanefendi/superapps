'use client';

import { useState } from 'react';
import ActivityTimeline from './ActivityTimeline';
import ActivityCharts from './ActivityCharts';
import ActivityFilter from './ActivityFilter';

type ViewType = 'timeline' | 'charts';

export default function ActivityDashboard() {
  const [viewType, setViewType] = useState<ViewType>('timeline');
  const [filterType, setFilterType] = useState('all');
  const [dateRange, setDateRange] = useState('week');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Activity Tracking</h1>
        <p className="text-slate-400 mt-2">Monitor all user activities and login history</p>
      </div>

      {/* Filters */}
      <ActivityFilter
        filterType={filterType}
        onFilterChange={setFilterType}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
      />

      {/* View Toggle */}
      <div className="flex gap-2 border-b border-white/10">
        {[
          { id: 'timeline', label: 'Timeline', icon: '📋' },
          { id: 'charts', label: 'Analytics', icon: '📊' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setViewType(tab.id as ViewType)}
            className={`px-4 py-3 font-medium transition-colors border-b-2 ${
              viewType === tab.id
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-300'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {viewType === 'timeline' && <ActivityTimeline filterType={filterType} dateRange={dateRange} />}
        {viewType === 'charts' && <ActivityCharts dateRange={dateRange} />}
      </div>
    </div>
  );
}
