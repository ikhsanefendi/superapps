interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  color: 'blue' | 'cyan' | 'green' | 'purple';
}

const colorClasses = {
  blue: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
  green: 'bg-green-500/10 border-green-500/30 text-green-400',
  purple: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
};

export default function StatCard({ title, value, change, icon, color }: StatCardProps) {
  const isPositive = change.startsWith('+');

  return (
    <div className={`p-6 border rounded-lg ${colorClasses[color]}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
      <div className={`text-xs font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {change} from last month
      </div>
    </div>
  );
}
