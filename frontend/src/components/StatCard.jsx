export default function StatCard({ title, value, icon: Icon, trend, color = 'blue' }) {
  const colorClasses = {
    red: 'bg-red-900/20 border-red-700',
    orange: 'bg-orange-900/20 border-orange-700',
    blue: 'bg-blue-900/20 border-blue-700',
    green: 'bg-green-900/20 border-green-700'
  };

  return (
    <div className={`rounded-lg border ${colorClasses[color]} p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          {trend && (
            <p className={`text-sm mt-2 ${trend.direction === 'up' ? 'text-red-400' : 'text-green-400'}`}>
              {trend.direction === 'up' ? '↑' : '↓'} {trend.value}% from last day
            </p>
          )}
        </div>
        <Icon className="w-12 h-12 text-gray-500" />
      </div>
    </div>
  );
}
