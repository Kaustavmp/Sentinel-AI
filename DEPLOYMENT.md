# Deployment Guide - SentinelAI

## 🚀 Deployment Options

### Option 1: Docker Compose (Recommended for Development)

#### Prerequisites
- Docker & Docker Compose installed
- OpenAI API key

#### Deploy

```bash
# Clone and setup
cd /path/to/Sentinel-AI

# Create .env file
cp backend/.env.example .env

# Edit .env with your API keys
nano .env

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

**Access:**
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- Elasticsearch: `http://localhost:9200`
- Kafka: `localhost:9092`

#### Stop Services

```bash
docker-compose down
```

### Option 2: Manual Deployment (Production)

#### Prerequisites
- Python 3.9+
- Node.js 16+
- Elasticsearch 8.x (optional)
- Kafka 3.x (optional)

#### Backend Deployment

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure production environment
cp .env.example .env.production
nano .env.production

# Set Flask to production
export FLASK_ENV=production
export DEBUG=False

# Run with production server (gunicorn)
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 "run:app"
```

#### Frontend Deployment

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Serve with production server
npm install -g serve
serve -s dist -p 3000
```

### Option 3: Kubernetes Deployment

#### Create Helm Chart (Optional)

```bash
helm create sentinelai

# Update values.yaml with your configuration
# Deploy
helm install sentinelai ./sentinelai
```

#### Manual Kubernetes Deployment

Create `kubernetes/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: sentinelai-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: sentinelai-backend
  template:
    metadata:
      labels:
        app: sentinelai-backend
    spec:
      containers:
      - name: backend
        image: your-registry/sentinelai-backend:latest
        ports:
        - containerPort: 5000
        env:
        - name: FLASK_ENV
          value: "production"
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: sentinelai-secrets
              key: openai-api-key
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
```

Deploy:

```bash
kubectl apply -f kubernetes/deployment.yaml
kubectl apply -f kubernetes/service.yaml
```

### Option 4: Cloud Deployment

#### AWS Deployment

```bash
# Deploy backend to Lambda/ECS
sam deploy --guided

# Deploy frontend to S3 + CloudFront
aws s3 sync frontend/dist s3://my-bucket/
```

#### GCP Deployment

```bash
# Deploy to Cloud Run
gcloud run deploy sentinelai-backend \
  --source backend/ \
  --platform managed \
  --region us-central1 \
  --set-env-vars OPENAI_API_KEY=$OPENAI_API_KEY

# Deploy frontend to Firebase Hosting
firebase deploy
```

#### Azure Deployment

```bash
# Create resource group
az group create --name sentinelai --location eastus

# Deploy backend to App Service
az webapp up --name sentinelai-backend --resource-group sentinelai

# Deploy frontend to Static Web Apps
az staticwebapp create --name sentinelai-frontend
```

## 🔒 Production Checklist

- [ ] Set `DEBUG=False` in production
- [ ] Use strong `SECRET_KEY`
- [ ] Configure HTTPS/SSL certificates
- [ ] Set up proper logging and monitoring
- [ ] Configure database backups
- [ ] Set up rate limiting
- [ ] Enable CORS only for trusted origins
- [ ] Use environment variables for secrets
- [ ] Set up CI/CD pipeline
- [ ] Configure firewalls and security groups
- [ ] Use strong authentication (OAuth2, JWT)
- [ ] Implement API key rotation
- [ ] Set up DDoS protection
- [ ] Configure WAF rules
- [ ] Enable audit logging

## 📊 Monitoring & Observability

### Logging

Backend:
```python
import logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
```

Frontend:
```javascript
// Use Sentry for error tracking
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

### Metrics

Prometheus metrics available at `/metrics` (add to Flask app):
```python
from prometheus_flask_exporter import PrometheusMetrics
metrics = PrometheusMetrics(app)
```

### Alerting

Set up alerts for:
- High incident detection rate
- API response time degradation
- Service downtime
- Resource utilization

## 🔄 Scaling

### Horizontal Scaling

```bash
# Docker Compose scaling
docker-compose up --scale backend=3

# Kubernetes
kubectl scale deployment sentinelai-backend --replicas=5
```

### Load Balancing

```nginx
# Nginx configuration
upstream backend {
    server localhost:5000;
    server localhost:5001;
    server localhost:5002;
}

server {
    listen 80;
    
    location /api {
        proxy_pass http://backend;
    }
}
```

## 🚨 Disaster Recovery

### Backup Strategy

```bash
# Backup incidents database
pg_dump sentinelai_db > backup-$(date +%Y%m%d).sql

# Backup configuration
tar -czf config-backup-$(date +%Y%m%d).tar.gz ./config

# Backup to S3
aws s3 cp backup-$(date +%Y%m%d).sql s3://my-backup-bucket/
```

### Recovery

```bash
# Restore database
psql sentinelai_db < backup-20240118.sql

# Restore configuration
tar -xzf config-backup-20240118.tar.gz
```

## 🔐 Security Hardening

### Network Security

```bash
# Configure firewall rules
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 5000/tcp  # Backend (private)
```

### SSL/TLS

```bash
# Generate self-signed certificate for testing
openssl req -x509 -newkey rsa:4096 -nodes -out cert.pem -keyout key.pem -days 365

# Use Let's Encrypt for production
certbot certonly --standalone -d yourdomain.com
```

### Environment Variables

```bash
# Never commit secrets to git
echo ".env" >> .gitignore
echo ".env.production" >> .gitignore

# Use secure secret management
# - AWS Secrets Manager
# - Azure Key Vault
# - HashiCorp Vault
```

## 📈 Performance Tuning

### Backend Optimization

```python
# Use connection pooling
SQLALCHEMY_POOL_SIZE = 10
SQLALCHEMY_POOL_RECYCLE = 3600

# Enable caching
CACHE_TYPE = "RedisCache"
CACHE_REDIS_URL = "redis://localhost:6379/0"
```

### Frontend Optimization

```bash
# Code splitting and lazy loading
npm run build  # Creates optimized production build

# Minify and compress
gzip -k -r dist/
```

## 📞 Support & Maintenance

- Monitor logs regularly
- Review security updates
- Perform regular backups
- Update dependencies monthly
- Monitor resource utilization
- Review and optimize slow queries
- Conduct security audits

---

For questions or issues, refer to the [README](./README.md) or [QUICKSTART](./QUICKSTART.md).
