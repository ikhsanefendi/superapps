'use client';

interface Activity {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  user: string;
  details?: Record<string, string>;
}

interface ActivityTimelineProps {
  filterType: string;
  dateRange: string;
}

const sampleActivities: Activity[] = [
  {
    id: '1',
    type: 'login',
    title: 'User Login',
    description: 'Successful login from Chrome on Mac',
    timestamp: '2024-06-15 14:32:10',
    icon: '🔓',
    user: 'You',
    details: { 'IP Address': '192.168.1.1', 'Browser': 'Chrome', 'Device': 'MacBook Pro' },
  },
  {
    id: '2',
    type: 'referral',
    title: 'Referral Link Clicked',
    description: 'New subscriber via Twitter campaign',
    timestamp: '2024-06-15 13:45:22',
    icon: '🔗',
    user: 'Subscriber',
    details: { 'Source': 'Twitter', 'Campaign': 'Q2 Launch', 'Status': 'Converted' },
  },
  {
    id: '3',
    type: 'conversion',
    title: 'Conversion Completed',
    description: 'Subscriber completed purchase',
    timestamp: '2024-06-15 12:28:45',
    icon: '✨',
    user: 'Subscriber',
    details: { 'Amount': '$50', 'Product': 'Premium Plan', 'Commission': '$10' },
  },
  {
    id: '4',
    type: 'settings',
    title: 'Settings Updated',
    description: 'Profile information changed',
    timestamp: '2024-06-15 10:15:30',
    icon: '⚙️',
    user: 'You',
    details: { 'Field': 'Email', 'Old': 'old@example.com', 'New': 'new@example.com' },
  },
  {
    id: '5',
    type: 'login',
    title: 'User Login',
    description: 'Successful login from Safari on iPhone',
    timestamp: '2024-06-14 18:20:15',
    icon: '🔓',
    user: 'You',
    details: { 'IP Address': '192.168.1.50', 'Browser': 'Safari', 'Device': 'iPhone 15' },
  },
  {
    id: '6',
    type: 'logout',
    title: 'User Logout',
    description: 'Session ended',
    timestamp: '2024-06-14 17:45:00',
    icon: '🔐',
    user: 'You',
    details: { 'Duration': '2 hours', 'Actions': '12' },
  },
];

export default function ActivityTimeline({ filterType, dateRange }: ActivityTimelineProps) {
  const filteredActivities =
    filterType === 'all'
      ? sampleActivities
      : sampleActivities.filter((activity) => activity.type === filterType);

  return (
    <div className="space-y-4">
      {filteredActivities.length === 0 ? (
        <div className="bg-slate-800/50 border border-white/10 rounded-lg p-12 text-center">
          <p className="text-slate-400 text-lg">No activities found</p>
        </div>
      ) : (
        filteredActivities.map((activity, index) => (
          <div key={activity.id} className="bg-slate-800/50 border border-white/10 rounded-lg p-5 hover:border-white/20 transition-all">
            <div className="flex gap-4">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-lg">
                  {activity.icon}
                </div>
                {index < filteredActivities.length - 1 && (
                  <div className="w-0.5 h-12 bg-gradient-to-b from-blue-500/50 to-transparent mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-white">{activity.title}</h4>
                    <p className="text-sm text-slate-400 mt-1">{activity.description}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap ml-4">
                    {activity.timestamp}
                  </span>
                </div>

                {/* Details */}
                {activity.details && (
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.entries(activity.details).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-slate-400">{key}</p>
                        <p className="text-sm text-white font-medium">{value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
