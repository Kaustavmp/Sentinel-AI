import { useState, useEffect } from 'react';
import IncidentCard from '../components/IncidentCard';
import { useNavigate } from 'react-router-dom';
import { threatAPI } from '../services/api';
import { Search, Filter } from 'lucide-react';

export default function IncidentList() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [filteredIncidents, setFilteredIncidents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await threatAPI.getIncidents();
        setIncidents(response.data.incidents);
      } catch (error) {
        console.error('Failed to fetch incidents:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  useEffect(() => {
    let filtered = incidents;

    if (searchTerm) {
      filtered = filtered.filter(inc =>
        inc.threat_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inc.id.includes(searchTerm)
      );
    }

    if (severityFilter !== 'all') {
      filtered = filtered.filter(inc => inc.severity === severityFilter);
    }

    setFilteredIncidents(filtered);
  }, [searchTerm, severityFilter, incidents]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading incidents...</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">All Incidents</h1>
        <p className="text-gray-400">Detected threats and security incidents</p>
      </div>

      {/* Filters */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search by threat type or ID..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
          >
            <option value="all">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-3">
        {filteredIncidents.length > 0 ? (
          filteredIncidents.map((incident) => (
            <IncidentCard
              key={incident.id}
              incident={incident}
              onClick={() => navigate(`/incident/${incident.id}`)}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">No incidents found</p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="mt-8 bg-slate-800 rounded-lg border border-slate-700 p-4">
        <p className="text-gray-400">
          Showing {filteredIncidents.length} of {incidents.length} incidents
        </p>
      </div>
    </div>
  );
}
