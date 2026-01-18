import { AlertTriangle, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const statusIcons = {
  new: <AlertCircle className="w-5 h-5 text-blue-400" />,
  triaged: <Clock className="w-5 h-5 text-yellow-400" />,
  resolved: <CheckCircle className="w-5 h-5 text-green-400" />,
};

const severityBadges = {
  CRITICAL: 'badge-critical',
  HIGH: 'badge-high',
  MEDIUM: 'badge-medium',
  LOW: 'badge-low',
};

export default function IncidentCard({ incident, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-slate-600 cursor-pointer transition hover:bg-slate-750"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className="pt-1">
            {statusIcons[incident.status] || statusIcons.new}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">
              {incident.threat_type}
            </h3>
            <p className="text-sm text-gray-400 mb-2">
              {new Date(incident.timestamp).toLocaleString()}
            </p>
            <div className="flex gap-2">
              <span className={severityBadges[incident.severity] || 'badge-low'}>
                {incident.severity}
              </span>
              <span className="text-xs bg-slate-700 text-gray-300 px-2 py-1 rounded">
                Confidence: {(incident.confidence * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-mono text-gray-500">
            ID: {incident.id.slice(0, 8)}
          </p>
        </div>
      </div>
    </div>
  );
}
