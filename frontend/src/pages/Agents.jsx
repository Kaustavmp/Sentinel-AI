import { useState, useEffect } from 'react';
import { agentAPI } from '../services/api';
import { Zap, Play, Settings } from 'lucide-react';

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deploying, setDeploying] = useState(false);
  const [newAgentType, setNewAgentType] = useState('ThreatAnalyzer');

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await agentAPI.getStatus();
        setAgents(response.data.agents);
      } catch (error) {
        console.error('Failed to fetch agents:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
    const interval = setInterval(fetchAgents, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDeployAgent = async () => {
    setDeploying(true);
    try {
      const response = await agentAPI.deployAgent(newAgentType, {});
      setAgents([...agents, {
        id: response.data.agent_id,
        type: newAgentType,
        status: 'active',
        tasks_completed: 0,
        last_activity: new Date().toISOString()
      }]);
    } catch (error) {
      console.error('Failed to deploy agent:', error);
    } finally {
      setDeploying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading agents...</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Agent Orchestration</h1>
        <p className="text-gray-400">Deploy and manage intelligent agents for threat analysis</p>
      </div>

      {/* Deploy New Agent */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 mb-8">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Deploy New Agent
        </h2>
        <div className="flex gap-4">
          <select
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            value={newAgentType}
            onChange={(e) => setNewAgentType(e.target.value)}
          >
            <option value="ThreatAnalyzer">Threat Analyzer</option>
            <option value="ResponseOrchestrator">Response Orchestrator</option>
            <option value="IntelligenceGatherer">Intelligence Gatherer</option>
            <option value="TrendAnalyzer">Trend Analyzer</option>
          </select>
          <button
            onClick={handleDeployAgent}
            disabled={deploying}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-medium py-2 px-6 rounded transition-colors"
          >
            {deploying ? 'Deploying...' : 'Deploy'}
          </button>
        </div>
      </div>

      {/* Active Agents */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Active Agents ({agents.length})</h2>
        {agents.length > 0 ? (
          agents.map((agent) => (
            <div key={agent.id} className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-slate-600 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-lg font-semibold text-white">{agent.type}</h3>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-green-900 text-green-100">
                      {agent.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-3">ID: {agent.id}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Tasks Completed</p>
                      <p className="text-lg font-semibold text-white">{agent.tasks_completed}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Last Activity</p>
                      <p className="text-sm text-gray-300">
                        {new Date(agent.last_activity).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
                <button className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition">
                  <Play className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-400">
            No active agents. Deploy one to get started.
          </div>
        )}
      </div>

      {/* Agent Info */}
      <div className="mt-8 bg-blue-900/20 border border-blue-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-3">About Agents</h3>
        <ul className="space-y-2 text-gray-300">
          <li>• <strong>Threat Analyzer:</strong> Analyzes incidents with RAG-based threat intelligence</li>
          <li>• <strong>Response Orchestrator:</strong> Automates incident response workflows</li>
          <li>• <strong>Intelligence Gatherer:</strong> Fetches live CVEs and MITRE ATT&CK data</li>
          <li>• <strong>Trend Analyzer:</strong> Identifies patterns and trends in security events</li>
        </ul>
      </div>
    </div>
  );
}
