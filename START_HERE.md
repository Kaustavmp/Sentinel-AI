# 🛡️ SentinelAI - START HERE

## Welcome to SentinelAI!

A **real-time cybersecurity system** with intelligent agents for autonomous threat detection, triage, and response.

### ⚡ 5-Minute Setup

```bash
# Backend
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
python run.py  # Runs on http://localhost:5000

# Frontend (in new terminal)
cd frontend
npm install
npm run dev  # Runs on http://localhost:3000
```

**That's it!** 🎉 Visit http://localhost:3000

---

## 📚 Documentation Guide

Read these in order:

1. **[START_HERE.md](./START_HERE.md)** ← You are here
2. **[QUICKSTART.md](./QUICKSTART.md)** - Setup & testing
3. **[README.md](./README.md)** - Full project overview
4. **[API_REFERENCE.md](./API_REFERENCE.md)** - API documentation
5. **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment
6. **[PROJECT_INDEX.md](./PROJECT_INDEX.md)** - File reference
7. **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - What's built

---

## 🎯 What You Get

### Backend (Python/Flask)
✅ Threat detection API with anomaly detection
✅ Incident management and triage
✅ LLM integration ready (OpenAI API)
✅ RAG pipeline for threat intelligence
✅ Multi-agent orchestration framework
✅ Real-time analytics endpoint

### Frontend (React/Tailwind)
✅ Beautiful dark-themed dashboard
✅ Real-time metrics and KPIs
✅ Incident search and filtering
✅ Detailed threat analysis view
✅ Agent management interface
✅ Trend analytics with charts

### Features
- **Real-Time Detection** - Anomaly detection + threat classification
- **Dashboard** - Live metrics, trends, incident visualization
- **Incident Triage** - LLM-powered analysis with threat intel
- **Agent System** - Deploy and manage analysis agents
- **REST API** - Complete API with examples
- **Docker Ready** - Run with docker-compose

---

## 🚀 Try It Now

### 1. Start Both Services
```bash
# Terminal 1 - Backend
cd backend && python -m venv venv && source venv/bin/activate
pip install -r requirements.txt && python run.py

# Terminal 2 - Frontend  
cd frontend && npm install && npm run dev
```

### 2. Send Test Data
```bash
curl -X POST http://localhost:5000/api/threats/detect \
  -H "Content-Type: application/json" \
  -d '{
    "logs": [
      "ALERT: Malware detected",
      "WARNING: Brute force attack on SSH",
      "ERROR: Unauthorized data access"
    ]
  }'
```

### 3. View Dashboard
Open http://localhost:3000

You'll see:
- 📊 Real-time threat metrics
- 📈 Trend charts
- 🚨 Detected incidents
- 🔍 Threat distribution

---

## 🎓 Learning Path

### Beginner
1. Run locally with [QUICKSTART.md](./QUICKSTART.md)
2. Explore the dashboard at http://localhost:3000
3. Test API endpoints in [API_REFERENCE.md](./API_REFERENCE.md)

### Intermediate
1. Review backend code in `backend/app/`
2. Understand threat detection in `backend/models/`
3. Explore frontend components in `frontend/src/`

### Advanced
1. Set up OpenAI API for LLM features
2. Deploy with Docker Compose
3. Integrate with Elasticsearch for threat intel
4. Extend with custom agents

---

## 📁 Project Structure

```
Sentinel-AI/
├── backend/              # Python Flask API
│   ├── app/             # Routes & business logic
│   ├── models/          # ML models (anomaly, classifier)
│   └── agents/          # Agent framework
├── frontend/            # React dashboard
│   ├── src/
│   │   ├── pages/       # Dashboard, Incidents, Analytics, Agents
│   │   ├── components/  # Reusable UI components
│   │   └── services/    # API client
├── Documentation files  # README, QUICKSTART, etc.
└── docker-compose.yml   # Full stack deployment
```

---

## 🔑 Key Endpoints

### Threat Detection
```
POST   /api/threats/detect           # Detect threats in logs
GET    /api/threats/incidents        # Get all incidents
GET    /api/threats/incident/:id     # Get incident details
POST   /api/threats/incident/:id/triage  # LLM analysis
```

### Analytics
```
GET    /api/analytics/dashboard      # Metrics & KPIs
GET    /api/analytics/trends         # Trend data
```

### Agents
```
GET    /api/agents/status            # Get all agents
POST   /api/agents/deploy            # Deploy agent
POST   /api/agents/execute           # Execute task
```

---

## 🎨 Dashboard Pages

| Page | Path | Purpose |
|------|------|---------|
| Dashboard | `/` | Real-time metrics & trends |
| Incidents | `/incidents` | Search & filter incidents |
| Detail | `/incident/:id` | Full incident analysis |
| Analytics | `/analytics` | Trend analysis & metrics |
| Agents | `/agents` | Agent orchestration |

---

## 🔧 Configuration

### Backend (.env)
```env
FLASK_ENV=development
DEBUG=True
PORT=5000
OPENAI_API_KEY=sk-...  # For LLM features
```

### Frontend
API automatically connects to `http://localhost:5000/api`

---

## 🐳 Docker Setup (Optional)

```bash
docker-compose up -d
```

Runs:
- Frontend on 3000
- Backend on 5000
- Elasticsearch on 9200
- Kafka on 9092

---

## 🎯 What's Working

✅ Threat detection from logs
✅ Anomaly scoring (entropy + patterns)
✅ Threat classification (7 categories)
✅ Real-time dashboard
✅ Incident search & filtering
✅ Detailed analysis view
✅ Agent deployment UI
✅ Analytics & trends
✅ REST API (all endpoints)
✅ Docker containerization

---

## 🚀 Next Steps

### 1. Customize for Your Environment
- Update threat patterns in `backend/models/threat_classifier.py`
- Adjust severity thresholds in `backend/models/anomaly_detector.py`
- Customize dashboard colors in `frontend/src/index.css`

### 2. Add OpenAI Integration
- Get API key from https://platform.openai.com
- Add to `.env` file: `OPENAI_API_KEY=sk-...`
- Uncomment OpenAI calls in `backend/app/services.py`

### 3. Set Up Elasticsearch
- Install Elasticsearch locally or use docker-compose version
- Customize RAG pipeline in `backend/app/services.py`

### 4. Deploy to Production
- See [DEPLOYMENT.md](./DEPLOYMENT.md)
- Docker Compose for simple deployment
- Kubernetes for scaling
- Cloud platforms (AWS/GCP/Azure)

---

## 📞 Need Help?

- **Setup Issues?** → See [QUICKSTART.md](./QUICKSTART.md)
- **API Questions?** → See [API_REFERENCE.md](./API_REFERENCE.md)
- **Deployment?** → See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **Code Overview?** → See [PROJECT_INDEX.md](./PROJECT_INDEX.md)
- **Architecture?** → See [README.md](./README.md)

---

## 💡 Tips

1. **Test API with curl** - Examples in [API_REFERENCE.md](./API_REFERENCE.md)
2. **Monitor logs** - Both backend and frontend print detailed logs
3. **Use browser DevTools** - Network tab shows API calls
4. **Check sample data** - Dashboard generates mock incidents
5. **Customize styling** - All UI uses Tailwind CSS (simple to modify)

---

## 🎯 Common Tasks

### Send Test Logs
```bash
curl -X POST http://localhost:5000/api/threats/detect \
  -H "Content-Type: application/json" \
  -d '{"logs": ["malware detected", "unauthorized access"]}'
```

### Get Dashboard Data
```bash
curl http://localhost:5000/api/analytics/dashboard
```

### Deploy Agent
```bash
curl -X POST http://localhost:5000/api/agents/deploy \
  -H "Content-Type: application/json" \
  -d '{"type": "ThreatAnalyzer", "config": {}}'
```

### Build for Production
```bash
cd frontend && npm run build  # Creates optimized dist/
```

---

## ✨ Tech Stack

- **Backend**: Flask, scikit-learn, PyTorch, LangChain, Ray
- **Frontend**: React 18, Tailwind CSS, Recharts, Vite
- **DevOps**: Docker, Docker Compose, Kubernetes-ready

---

## 📊 Architecture at a Glance

```
Logs → Anomaly Detection → Threat Classification → Incidents
        (Isolation Forest)     (Pattern Matching)
                                      ↓
                              Dashboard Display
                                      ↓
                    User Triggers Triage (Optional)
                                      ↓
                      LLM Analysis + Threat Intel (RAG)
                                      ↓
                          Risk Assessment & Actions
```

---

## 🎉 You're Ready!

1. ✅ Understand what this is
2. ✅ Know how to run it
3. ✅ See what endpoints are available
4. ✅ Know where to find more info

**Now go build something awesome!** 🚀

---

**Next:** Read [QUICKSTART.md](./QUICKSTART.md) for step-by-step setup

**Questions?** Check the specific documentation file above or [README.md](./README.md)

---

*SentinelAI - Autonomous, real-time cybersecurity with intelligent agents* 🛡️
