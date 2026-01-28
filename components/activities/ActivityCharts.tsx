'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface ActivityChartsProps {
  dateRange: string;
}

const loginData = [
  { day: 'Mon', logins: 12, logouts: 12, actions: 45 },
  { day: 'Tue', logins: 15, logouts: 15, actions: 52 },
  { day: 'Wed', logins: 18, logouts: 18, actions: 61 },
  { day: 'Thu', logins: 14, logouts: 14, actions: 48 },
  { day: 'Fri', logins: 16, logouts: 16, actions: 58 },
  { day: 'Sat', logins: 8, logouts: 8, actions: 28 },
  { day: 'Sun', logins: 10, logouts: 10, actions: 35 },
];

const activityData = [
  { name: 'Login', value: 35, color: '#0ea5e9' },
  { name: 'Referral', value: 25, color: '#10b981' },
  { name: 'Conversion', value: 20, color: '#f59e0b' },
  { name: 'Settings', value: 12, color: '#8b5cf6' },
  { name: 'Logout', value: 8, color: '#ef4444' },
];

const hourlyData = [
  { hour: '00:00', activities: 5 },
  { hour: '04:00', activities: 2 },
  { hour: '08:00', activities: 15 },
  { hour: '12:00', activities: 28 },
  { hour: '16:00', activities: 32 },
  { hour: '20:00', activities: 22 },
  { hour: '23:00', activities: 8 },
];

const deviceData = [
  { name: 'Desktop', value: 45, color: '#0ea5e9' },
  { name: 'Mobile', value: 35, color: '#10b981' },
  { name: 'Tablet', value: 20, color: '#f59e0b' },
];

export default function ActivityCharts({ dateRange }: ActivityChartsProps) {
  return (
    <div className="space-y-6">
      {/* Daily Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Daily Activity Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={loginData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend />
              <Line type="monotone" dataKey="logins" stroke="#0ea5e9" strokeWidth={2} />
              <Line type="monotone" dataKey="actions" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Activity by Hour</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="hour" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="activities" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Activity Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={activityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {activityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {activityData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-300">
                  {item.name} ({item.value})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Device Usage</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {deviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #475569',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="mt-4 space-y-2">
            {deviceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-slate-300">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Logins', value: '89', color: 'blue' },
          { label: 'Total Actions', value: '342', color: 'green' },
          { label: 'Avg Session', value: '42m', color: 'purple' },
          { label: 'Active Days', value: '26/30', color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-800/50 border border-white/10 rounded-lg p-4">
            <p className="text-xs text-slate-400">{stat.label}</p>
            <p className={`text-2xl font-bold mt-2 text-${stat.color}-400`}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
