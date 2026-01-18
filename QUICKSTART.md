# Quick Start Guide - SentinelAI

## 🚀 Getting Started in 5 Minutes

### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env

# Start Flask server
python run.py
```

**Server running at:** `http://localhost:5000`

### Step 2: Frontend Setup

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Dashboard running at:** `http://localhost:3000`

## 📋 Default Endpoints

### Dashboard
- **URL:** `http://localhost:3000`
- Shows real-time threat metrics, incident cards, trends, and threat distribution

### API Base
- **URL:** `http://localhost:5000/api`

### Key Routes

#### Threat Detection
```bash
# Get all incidents
curl http://localhost:5000/api/threats/incidents

# Detect threats from logs
curl -X POST http://localhost:5000/api/threats/detect \
  -H "Content-Type: application/json" \
  -d '{"logs": ["error on system boot", "unauthorized access attempt"]}'

# Triage specific incident
curl -X POST http://localhost:5000/api/threats/incident/{id}/triage
```

#### Analytics
```bash
# Get dashboard metrics
curl http://localhost:5000/api/analytics/dashboard

# Get 7-day trends
curl http://localhost:5000/api/analytics/trends?days=7
```

#### Agents
```bash
# Get agent status
curl http://localhost:5000/api/agents/status

# Deploy new agent
curl -X POST http://localhost:5000/api/agents/deploy \
  -H "Content-Type: application/json" \
  -d '{"type": "ThreatAnalyzer", "config": {}}'
```

## 🧪 Testing with Sample Data

### Send Test Logs to Threat Detector

```bash
curl -X POST http://localhost:5000/api/threats/detect \
  -H "Content-Type: application/json" \
  -d '{
    "logs": [
      "ALERT: Potential malware detected - trojan signature matched",
      "WARNING: Brute force attack detected on SSH port",
      "ERROR: SQL injection attempt blocked",
      "CRITICAL: Data exfiltration detected from server"
    ]
  }'
```

### Example Response
```json
{
  "status": "success",
  "detections": [
    {
      "id": "detection-1",
      "timestamp": "2024-01-18T10:30:00",
      "log": "ALERT: Potential malware detected",
      "anomaly_score": 0.92,
      "threat_type": "malware",
      "confidence": 0.95,
      "severity": "CRITICAL"
    }
  ],
  "count": 4
}
```

## 🎯 Key Features to Explore

### 1. Dashboard
- View real-time security metrics
- Monitor incident trends over time
- Check threat type distribution

### 2. Incidents Page
- Search and filter incidents by type and severity
- View detailed incident information
- Click incident to see full details and analysis

### 3. Incident Details
- See anomaly score and confidence level
- View original log data
- Run LLM triage for threat analysis
- Get recommended response actions

### 4. Analytics
- View threat timeline over 7/30/90 days
- See average incidents per day
- Identify peak threat periods

### 5. Agents
- Deploy new analysis agents
- Monitor agent status and activity
- Track completed tasks

## 🔧 Configuration

### Backend Environment Variables (.env)

```env
FLASK_ENV=development
DEBUG=True
PORT=5000
SECRET_KEY=your_secret_key_here

# OpenAI (for LLM analysis)
OPENAI_API_KEY=sk-...

# Elasticsearch (optional - for advanced threat intel)
ELASTICSEARCH_HOST=localhost
ELASTICSEARCH_PORT=9200

# Kafka (optional - for stream processing)
KAFKA_BROKER=localhost:9092
KAFKA_TOPIC=security_logs

# Ray Dashboard (optional - for agent monitoring)
RAY_DASHBOARD_HOST=localhost
RAY_DASHBOARD_PORT=8265
```

### Frontend Environment Variables

Create `frontend/.env.local`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📦 Project Structure

**Backend:**
- `app/routes.py` - API endpoints
- `app/services.py` - Business logic (threat detection, RAG, LLM agents)
- `models/anomaly_detector.py` - ML-based anomaly detection
- `models/threat_classifier.py` - Threat type classification

**Frontend:**
- `src/pages/Dashboard.jsx` - Main security dashboard
- `src/pages/IncidentList.jsx` - Incident list and search
- `src/pages/IncidentDetail.jsx` - Detailed incident analysis
- `src/pages/Analytics.jsx` - Threat trends and metrics
- `src/pages/Agents.jsx` - Agent orchestration
- `src/components/` - Reusable React components

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Module Not Found Errors
```bash
# Ensure you're in the correct virtual environment
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### CORS Issues
- Backend already has CORS enabled
- If issues persist, check Flask-CORS configuration in `app/__init__.py`

### Frontend Not Connecting to Backend
- Verify backend is running on `localhost:5000`
- Check `vite.config.js` proxy settings
- Ensure `REACT_APP_API_URL` matches backend URL

## 📊 Sample Data Flow

1. **Log Ingestion** → Receive security logs via API
2. **Anomaly Detection** → Isolation Forest + entropy analysis
3. **Threat Classification** → Pattern-based classifier
4. **Incident Creation** → Generate incident ID and metadata
5. **Dashboard Display** → Real-time visualization
6. **On-Demand Triage** → LLM analysis with RAG + threat intel
7. **Response** → Agent-based automated actions

## 🚀 Next Steps

1. Configure OpenAI API key for LLM features
2. Set up Elasticsearch for advanced threat intelligence
3. Configure Kafka for stream processing
4. Deploy agents for specific threat scenarios
5. Customize threat classifier patterns for your environment
6. Set up incident response playbooks

## 📚 Documentation

- Full README: See [README.md](./README.md)
- API Reference: Check route definitions in `backend/app/routes.py`
- Component Docs: See individual component files in `frontend/src/`

## 💡 Tips

- Use browser DevTools to monitor API calls
- Check Flask logs for detailed error messages
- Use `http://localhost:5000/api/threats/incidents` to debug incident creation
- Dashboard auto-refreshes every 30 seconds

---

Happy threat hunting! 🛡️
