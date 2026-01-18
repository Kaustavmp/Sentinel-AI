import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Shield, Zap, BookOpen } from 'lucide-react';
import { threatAPI } from '../services/api';

export default function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [triaging, setTriaging] = useState(false);

  useEffect(() => {
    const fetchIncident = async () => {
      try {
        const response = await threatAPI.getIncident(id);
        setIncident(response.data.incident);
      } catch (error) {
        console.error('Failed to fetch incident:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchIncident();
  }, [id]);

  const handleTriage = async () => {
    setTriaging(true);
    try {
      const response = await threatAPI.triageIncident(id, {});
      setAnalysis(response.data);
      setIncident(prev => ({ ...prev, status: 'triaged' }));
    } catch (error) {
      console.error('Failed to triage incident:', error);
    } finally {
      setTriaging(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading incident...</div>
      </div>
    );
  }

  if (!incident) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Incident not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/incidents')}
        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Incidents
      </button>

      {/* Incident Overview */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{incident.threat_type}</h1>
            <p className="text-gray-400">
              Detected: {new Date(incident.timestamp).toLocaleString()}
            </p>
          </div>
          <span className={`px-4 py-2 rounded-lg font-semibold ${
            incident.severity === 'CRITICAL' ? 'bg-red-900 text-red-100' :
            incident.severity === 'HIGH' ? 'bg-orange-900 text-orange-100' :
            incident.severity === 'MEDIUM' ? 'bg-yellow-900 text-yellow-100' :
            'bg-blue-900 text-blue-100'
          }`}>
            {incident.severity}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-700 rounded p-4">
            <p className="text-sm text-gray-400 mb-1">Anomaly Score</p>
            <p className="text-2xl font-bold text-white">{(incident.anomaly_score * 100).toFixed(1)}%</p>
          </div>
          <div className="bg-slate-700 rounded p-4">
            <p className="text-sm text-gray-400 mb-1">Confidence</p>
            <p className="text-2xl font-bold text-white">{(incident.confidence * 100).toFixed(1)}%</p>
          </div>
          <div className="bg-slate-700 rounded p-4">
            <p className="text-sm text-gray-400 mb-1">Status</p>
            <p className="text-2xl font-bold text-white capitalize">{incident.status}</p>
          </div>
        </div>
      </div>

      {/* Log Data */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Log Data
        </h2>
        <div className="bg-slate-900 rounded p-4 font-mono text-sm text-gray-300 overflow-auto max-h-48">
          {JSON.stringify(incident.log_data, null, 2)}
        </div>
      </div>

      {/* Triage Actions */}
      {incident.status === 'new' && (
        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Triage & Analysis
          </h2>
          <p className="text-gray-300 mb-4">
            Run LLM-powered threat analysis with RAG-based threat intelligence retrieval.
          </p>
          <button
            onClick={handleTriage}
            disabled={triaging}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-medium py-2 px-6 rounded transition-colors"
          >
            {triaging ? 'Analyzing...' : 'Run Triage'}
          </button>
        </div>
      )}

      {/* Analysis Results */}
      {analysis && (
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            LLM Analysis Results
          </h2>

          <div className="space-y-6">
            {/* Summary */}
            <div>
              <h3 className="font-semibold text-white mb-2">Summary</h3>
              <p className="text-gray-300">{analysis.analysis?.summary}</p>
            </div>

            {/* Risk Assessment */}
            <div>
              <h3 className="font-semibold text-white mb-2">Risk Assessment</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-700 rounded p-4">
                  <p className="text-sm text-gray-400">Impact</p>
                  <p className="text-white font-semibold">{analysis.analysis?.risk_assessment?.impact}</p>
                </div>
                <div className="bg-slate-700 rounded p-4">
                  <p className="text-sm text-gray-400">Likelihood</p>
                  <p className="text-white font-semibold">{analysis.analysis?.risk_assessment?.likelihood}</p>
                </div>
                <div className="bg-red-900/30 rounded p-4">
                  <p className="text-sm text-gray-400">Overall Risk</p>
                  <p className="text-red-300 font-semibold">{analysis.analysis?.risk_assessment?.overall_risk}</p>
                </div>
              </div>
            </div>

            {/* Threat Intelligence */}
            <div>
              <h3 className="font-semibold text-white mb-3">Threat Intelligence</h3>
              <div className="space-y-3">
                {analysis.threat_intel?.related_cves?.map((cve, i) => (
                  <div key={i} className="bg-slate-700 rounded p-3">
                    <p className="font-mono text-sm text-blue-400">{cve.id}</p>
                    <p className="text-sm text-gray-300">{cve.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="font-semibold text-white mb-3">Recommended Actions</h3>
              <ul className="space-y-2">
                {analysis.analysis?.recommendations?.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300">
                    <span className="text-green-400 mt-1">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
