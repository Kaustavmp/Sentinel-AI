import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { analyticsAPI } from '../services/api';

export default function Analytics() {
  const [trends, setTrends] = useState([]);
  const [timeRange, setTimeRange] = useState(7);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const response = await analyticsAPI.getTrends(timeRange);
        setTrends(response.data.trends);
      } catch (error) {
        console.error('Failed to fetch trends:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrends();
  }, [timeRange]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
            <p className="text-gray-400">Threat detection trends and metrics</p>
          </div>
          <select
            className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            value={timeRange}
            onChange={(e) => setTimeRange(parseInt(e.target.value))}
          >
            <option value={7}>Last 7 Days</option>
            <option value={30}>Last 30 Days</option>
            <option value={90}>Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* Threat Timeline */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4">Incident Timeline</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={trends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '6px'
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#ef4444"
              name="Incidents"
              strokeWidth={3}
              dot={{ fill: '#ef4444', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Total Incidents</h3>
          <p className="text-3xl font-bold text-white">
            {trends.reduce((sum, day) => sum + (day.incidents || 0), 0)}
          </p>
        </div>
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Average per Day</h3>
          <p className="text-3xl font-bold text-white">
            {trends.length > 0 
              ? (trends.reduce((sum, day) => sum + (day.incidents || 0), 0) / trends.length).toFixed(1)
              : 0}
          </p>
        </div>
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-sm font-semibold text-gray-400 mb-2">Peak Day</h3>
          <p className="text-3xl font-bold text-white">
            {trends.length > 0
              ? Math.max(...trends.map(d => d.incidents || 0))
              : 0}
          </p>
        </div>
      </div>
    </div>
  );
}
