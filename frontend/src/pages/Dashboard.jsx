import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import IncidentCard from '../components/IncidentCard';
import ThreatTrendChart from '../components/ThreatTrendChart';
import ThreatDistributionChart from '../components/ThreatDistributionChart';
import { AlertTriangle, Activity, TrendingUp, Clock } from 'lucide-react';
import { analyticsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashResponse, trendsResponse] = await Promise.all([
          analyticsAPI.getDashboardData(),
          analyticsAPI.getTrends(7),
        ]);
        
        setDashboardData(dashResponse.data.metrics);
        setTrends(trendsResponse.data.trends);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Security Dashboard</h1>
        <p className="text-gray-400">Real-time threat detection and monitoring</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Incidents"
          value={dashboardData?.total_incidents || 0}
          icon={AlertTriangle}
          color="red"
          trend={{ direction: 'up', value: 5 }}
        />
        <StatCard
          title="Critical Threats"
          value={dashboardData?.critical_threats || 0}
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Detection Rate"
          value={`${(dashboardData?.detection_rate || 0).toFixed(1)}%`}
          icon={Activity}
          color="blue"
        />
        <StatCard
          title="Avg Response Time"
          value={`${dashboardData?.avg_response_time || 0}s`}
          icon={Clock}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <ThreatTrendChart data={trends} />
        <ThreatDistributionChart data={dashboardData?.threat_distribution || {}} />
      </div>

      {/* Recent Incidents */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Incidents</h2>
          <button
            onClick={() => navigate('/incidents')}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            View All →
          </button>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <IncidentCard
              key={i}
              incident={{
                id: `incident-${i}`,
                threat_type: ['Malware', 'Intrusion', 'Data Breach', 'DDoS', 'Privilege Escalation'][i - 1],
                timestamp: new Date(Date.now() - i * 3600000).toISOString(),
                severity: ['CRITICAL', 'HIGH', 'MEDIUM', 'HIGH', 'CRITICAL'][i - 1],
                confidence: 0.85 + Math.random() * 0.1,
                status: ['new', 'triaged', 'new', 'triaged', 'new'][i - 1],
              }}
              onClick={() => navigate(`/incident/incident-${i}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
