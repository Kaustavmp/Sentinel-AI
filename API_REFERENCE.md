# API Reference - SentinelAI

Complete API documentation for threat detection, analytics, and agent management.

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently API is open. Add JWT authentication by updating `app/__init__.py` with:
```python
from flask_jwt_extended import JWTManager
jwt = JWTManager(app)
```

## Threat Detection Endpoints

### POST /threats/detect
Detect threats in provided log entries.

**Request:**
```bash
curl -X POST http://localhost:5000/api/threats/detect \
  -H "Content-Type: application/json" \
  -d '{
    "logs": [
      "error on system boot",
      "unauthorized access attempt",
      "connection refused on port 443"
    ]
  }'
```

**Response (200):**
```json
{
  "status": "success",
  "detections": [
    {
      "id": "detection-uuid",
      "timestamp": "2024-01-18T10:30:00.000000",
      "log": "unauthorized access attempt",
      "anomaly_score": 0.85,
      "threat_type": "intrusion",
      "confidence": 0.92,
      "severity": "HIGH"
    }
  ],
  "count": 1
}
```

### GET /threats/incidents
Retrieve all detected incidents.

**Request:**
```bash
curl http://localhost:5000/api/threats/incidents
```

**Response (200):**
```json
{
  "status": "success",
  "incidents": [
    {
      "id": "incident-uuid",
      "detection_id": "detection-uuid",
      "status": "new",
      "timestamp": "2024-01-18T10:30:00.000000",
      "threat_type": "malware",
      "severity": "CRITICAL",
      "anomaly_score": 0.92,
      "confidence": 0.95,
      "log_data": "Alert: potential malware detected",
      "triage_data": null,
      "response_actions": []
    }
  ],
  "total": 1
}
```

### GET /threats/incident/:id
Get detailed information about a specific incident.

**Request:**
```bash
curl http://localhost:5000/api/threats/incident/incident-uuid
```

**Response (200):**
```json
{
  "status": "success",
  "incident": {
    "id": "incident-uuid",
    "threat_type": "data_breach",
    "severity": "CRITICAL",
    "timestamp": "2024-01-18T10:30:00.000000",
    "confidence": 0.88,
    "anomaly_score": 0.90,
    "log_data": "Sensitive data export detected"
  }
}
```

**Response (404):**
```json
{
  "status": "error",
  "message": "Incident not found"
}
```

### POST /threats/incident/:id/triage
Run LLM-powered threat analysis with RAG-based intelligence.

**Request:**
```bash
curl -X POST http://localhost:5000/api/threats/incident/incident-uuid/triage
```

**Response (200):**
```json
{
  "status": "success",
  "incident_id": "incident-uuid",
  "threat_intel": {
    "related_cves": [
      {
        "id": "CVE-2024-0001",
        "severity": "HIGH",
        "description": "Related to data_breach",
        "published": "2024-01-15"
      }
    ],
    "mitre_techniques": [
      {
        "id": "T1001",
        "name": "Data Obfuscation",
        "tactic": "Command and Control",
        "probability": 0.85
      }
    ],
    "indicators": [
      {
        "type": "IP",
        "value": "192.168.1.100",
        "severity": "HIGH"
      }
    ],
    "response_procedures": [
      "Isolate affected systems",
      "Collect forensic evidence",
      "Block malicious IPs"
    ]
  },
  "analysis": {
    "summary": "Detected data_breach threat with 0.88 confidence",
    "risk_assessment": {
      "impact": "HIGH",
      "likelihood": "HIGH",
      "overall_risk": "CRITICAL"
    },
    "recommendations": [
      "Immediately isolate affected systems",
      "Activate incident response team",
      "Monitor related systems for lateral movement"
    ],
    "predicted_next_actions": [
      "Privilege escalation attempt",
      "Data exfiltration",
      "Lateral movement to other systems"
    ]
  }
}
```

## Analytics Endpoints

### GET /analytics/dashboard
Retrieve dashboard metrics and KPIs.

**Request:**
```bash
curl http://localhost:5000/api/analytics/dashboard
```

**Response (200):**
```json
{
  "status": "success",
  "metrics": {
    "total_incidents": 42,
    "critical_threats": 5,
    "detection_rate": 78.5,
    "avg_response_time": 45,
    "threat_distribution": {
      "malware": 8,
      "intrusion": 12,
      "data_breach": 5,
      "ddos": 3,
      "privilege_escalation": 4,
      "lateral_movement": 7,
      "c2": 3
    }
  }
}
```

### GET /analytics/trends?days=7
Get threat trend data over specified time period.

**Request:**
```bash
curl http://localhost:5000/api/analytics/trends?days=7
curl http://localhost:5000/api/analytics/trends?days=30
curl http://localhost:5000/api/analytics/trends?days=90
```

**Response (200):**
```json
{
  "status": "success",
  "trends": [
    {
      "date": "2024-01-11",
      "incidents": 6
    },
    {
      "date": "2024-01-12",
      "incidents": 8
    },
    {
      "date": "2024-01-13",
      "incidents": 5
    },
    {
      "date": "2024-01-14",
      "incidents": 10
    },
    {
      "date": "2024-01-15",
      "incidents": 7
    },
    {
      "date": "2024-01-16",
      "incidents": 9
    },
    {
      "date": "2024-01-17",
      "incidents": 12
    },
    {
      "date": "2024-01-18",
      "incidents": 14
    }
  ]
}
```

## Agent Management Endpoints

### GET /agents/status
Get status of all deployed agents.

**Request:**
```bash
curl http://localhost:5000/api/agents/status
```

**Response (200):**
```json
{
  "status": "success",
  "agents": [
    {
      "id": "agent_0",
      "type": "ThreatAnalyzer",
      "status": "active",
      "tasks_completed": 10,
      "last_activity": "2024-01-18T10:35:00.000000"
    },
    {
      "id": "agent_1",
      "type": "IntelligenceGatherer",
      "status": "active",
      "tasks_completed": 23,
      "last_activity": "2024-01-18T10:33:15.000000"
    }
  ]
}
```

### POST /agents/deploy
Deploy a new agent instance.

**Request:**
```bash
curl -X POST http://localhost:5000/api/agents/deploy \
  -H "Content-Type: application/json" \
  -d '{
    "type": "ThreatAnalyzer",
    "config": {}
  }'
```

**Available Types:**
- `ThreatAnalyzer` - Analyzes threats with RAG + LLM
- `ResponseOrchestrator` - Orchestrates incident response
- `IntelligenceGatherer` - Fetches CVE and MITRE data
- `TrendAnalyzer` - Analyzes threat patterns

**Response (201):**
```json
{
  "status": "success",
  "agent_id": "agent_2",
  "message": "Agent deployed successfully"
}
```

### POST /agents/execute
Execute a task on a specific agent.

**Request:**
```bash
curl -X POST http://localhost:5000/api/agents/execute \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "agent_0",
    "task": "analyze_threat_pattern"
  }'
```

**Response (200):**
```json
{
  "status": "success",
  "agent_id": "agent_0",
  "result": "Task completed: analyze_threat_pattern",
  "timestamp": "2024-01-18T10:36:00.000000"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "status": "error",
  "message": "Invalid request parameters"
}
```

### 404 Not Found
```json
{
  "status": "error",
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

## Rate Limiting (Optional)

Add rate limiting to `app/__init__.py`:
```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.remote_addr)

@threat_bp.route('/detect', methods=['POST'])
@limiter.limit("100 per minute")
def detect_threat():
    # ...
```

## Pagination (Future Enhancement)

```bash
# Get incidents with pagination
curl "http://localhost:5000/api/threats/incidents?page=1&limit=10"
```

## Filtering Examples

```bash
# Filter by severity
curl "http://localhost:5000/api/threats/incidents?severity=CRITICAL"

# Filter by threat type
curl "http://localhost:5000/api/threats/incidents?threat_type=malware"

# Combined filters
curl "http://localhost:5000/api/threats/incidents?severity=HIGH&status=new"
```

## Python Client Example

```python
import requests

API_BASE = "http://localhost:5000/api"

# Detect threats
response = requests.post(
    f"{API_BASE}/threats/detect",
    json={"logs": ["error: malware detected"]}
)
detections = response.json()

# Get incidents
incidents = requests.get(f"{API_BASE}/threats/incidents").json()

# Triage incident
analysis = requests.post(
    f"{API_BASE}/threats/incident/{incident_id}/triage"
).json()

# Deploy agent
agent = requests.post(
    f"{API_BASE}/agents/deploy",
    json={"type": "ThreatAnalyzer", "config": {}}
).json()

# Get analytics
dashboard = requests.get(f"{API_BASE}/analytics/dashboard").json()
trends = requests.get(f"{API_BASE}/analytics/trends?days=7").json()
```

## JavaScript/Fetch Example

```javascript
// Detect threats
fetch('http://localhost:5000/api/threats/detect', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ logs: ["unauthorized access"] })
})
.then(r => r.json())
.then(data => console.log(data.detections))

// Get dashboard
fetch('http://localhost:5000/api/analytics/dashboard')
  .then(r => r.json())
  .then(data => console.log(data.metrics))
```

## cURL Examples with Authentication (Future)

```bash
# With JWT token
TOKEN="eyJhbGciOiJIUzI1NiIs..."
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/threats/incidents

# With API Key
curl -H "X-API-Key: your-api-key" \
  http://localhost:5000/api/threats/incidents
```

## Webhook Support (Future)

Configure webhooks for incident notifications:
```bash
curl -X POST http://localhost:5000/api/webhooks \
  -d '{
    "event": "incident.created",
    "url": "https://your-app.com/webhook",
    "secret": "webhook-secret"
  }'
```

---

**Last Updated:** January 2024
**API Version:** 1.0.0
