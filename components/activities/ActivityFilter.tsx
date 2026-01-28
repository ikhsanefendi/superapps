'use client';

interface ActivityFilterProps {
  filterType: string;
  onFilterChange: (type: string) => void;
  dateRange: string;
  onDateRangeChange: (range: string) => void;
}

const activityTypes = [
  { id: 'all', label: 'All Activities', icon: '📊' },
  { id: 'login', label: 'Login', icon: '🔓' },
  { id: 'logout', label: 'Logout', icon: '🔐' },
  { id: 'referral', label: 'Referral Click', icon: '🔗' },
  { id: 'conversion', label: 'Conversion', icon: '✨' },
  { id: 'settings', label: 'Settings Change', icon: '⚙️' },
];

const dateRanges = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
  { id: 'all', label: 'All Time' },
];

export default function ActivityFilter({ filterType, onFilterChange, dateRange, onDateRangeChange }: ActivityFilterProps) {
  return (
    <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Activity Type Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">Activity Type</label>
          <div className="flex flex-wrap gap-2">
            {activityTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => onFilterChange(type.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  filterType === type.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {type.icon} {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date Range Filter */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-3">Date Range</label>
          <div className="flex gap-2 flex-wrap">
            {dateRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => onDateRangeChange(range.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  dateRange === range.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex justify-end pt-4 border-t border-white/10">
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors">
          📥 Export Report
        </button>
      </div>
    </div>
  );
}
