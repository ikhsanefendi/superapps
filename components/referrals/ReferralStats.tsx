'use client';

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const chartData = [
  { month: 'Jan', clicks: 400, conversions: 24, earnings: 2400 },
  { month: 'Feb', clicks: 560, conversions: 35, earnings: 2210 },
  { month: 'Mar', clicks: 720, conversions: 48, earnings: 2290 },
  { month: 'Apr', clicks: 850, conversions: 62, earnings: 2000 },
  { month: 'May', clicks: 920, conversions: 75, earnings: 2181 },
  { month: 'Jun', clicks: 1240, conversions: 89, earnings: 2500 },
];

const topLinks = [
  { name: 'Main Promotion', clicks: 1240, conversions: 89, rate: '7.2%' },
  { name: 'Social Media', clicks: 856, conversions: 64, rate: '7.5%' },
  { name: 'Email Campaign', clicks: 432, conversions: 28, rate: '6.5%' },
];

export default function ReferralStats() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Clicks', value: '3,528', change: '+12%' },
          { label: 'Conversions', value: '281', change: '+8%' },
          { label: 'Conversion Rate', value: '7.9%', change: '+0.3%' },
          { label: 'Total Earnings', value: '$7,460', change: '+15%' },
        ].map((metric, i) => (
          <div key={i} className="bg-slate-800/50 border border-white/10 rounded-lg p-4">
            <p className="text-slate-400 text-sm">{metric.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
            <p className="text-green-400 text-xs mt-2">{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clicks Over Time */}
        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Clicks & Conversions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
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
              <Line type="monotone" dataKey="clicks" stroke="#0ea5e9" strokeWidth={2} />
              <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Earnings Over Time */}
        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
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
              <Bar dataKey="earnings" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Links */}
      <div className="bg-slate-800/50 border border-white/10 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Top Performing Links</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Link Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Clicks</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Conversions</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-300">Conv. Rate</th>
              </tr>
            </thead>
            <tbody>
              {topLinks.map((link, i) => (
                <tr key={i} className="border-b border-white/10 hover:bg-white/5">
                  <td className="px-4 py-3 text-white">{link.name}</td>
                  <td className="px-4 py-3 text-slate-300">{link.clicks.toLocaleString()}</td>
                  <td className="px-4 py-3 text-cyan-400 font-semibold">{link.conversions}</td>
                  <td className="px-4 py-3 text-green-400 font-semibold">{link.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
