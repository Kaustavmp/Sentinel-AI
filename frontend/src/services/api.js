import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Threat Detection APIs
export const threatAPI = {
  detect: (logs) => api.post('/threats/detect', { logs }),
  getIncidents: () => api.get('/threats/incidents'),
  getIncident: (id) => api.get(`/threats/incident/${id}`),
  triageIncident: (id, data) => api.post(`/threats/incident/${id}/triage`, data),
};

// Analytics APIs
export const analyticsAPI = {
  getDashboardData: () => api.get('/analytics/dashboard'),
  getTrends: (days = 7) => api.get(`/analytics/trends?days=${days}`),
};

// Agent APIs
export const agentAPI = {
  getStatus: () => api.get('/agents/status'),
  deployAgent: (type, config) => api.post('/agents/deploy', { type, config }),
  executeAgent: (agentId, task) => api.post('/agents/execute', { agent_id: agentId, task }),
};

export default api;
