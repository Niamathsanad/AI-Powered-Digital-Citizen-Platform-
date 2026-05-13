# Deployment Guide

## Prerequisites

### System Requirements
- **OS**: Ubuntu 20.04+ or similar Linux distribution
- **RAM**: Minimum 8GB (16GB recommended)
- **Storage**: 50GB+ SSD
- **CPU**: 4+ cores

### Software Requirements
- Docker 20.10+
- Docker Compose 2.0+
- Node.js 18+
- Python 3.10+
- PostgreSQL 14+
- MongoDB 6+

## Local Development Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd afghan-digital-platform
```

### 2. Environment Configuration

#### Backend Environment
```bash
cd backend
cp .env.example .env
# Edit .env with your configuration
```

#### Frontend Environment
```bash
cd frontend
cp .env.example .env.local
# Edit .env.local with your configuration
```

### 3. Using Docker Compose (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

### 4. Manual Setup (Without Docker)

#### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
alembic upgrade head

# Start server
uvicorn main:app --reload
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## Production Deployment

### Option 1: AWS Deployment

#### 1. EC2 Instance Setup
```bash
# Launch EC2 instance (t3.medium or larger)
# Install Docker
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
```

#### 2. RDS Database Setup
- Create PostgreSQL RDS instance
- Create MongoDB Atlas cluster
- Update connection strings in .env

#### 3. S3 Bucket Setup
```bash
# Create S3 bucket for documents
aws s3 mb s3://afghan-platform-documents
```

#### 4. Deploy Application
```bash
# Clone repository
git clone <repository-url>
cd afghan-digital-platform

# Configure environment
cp backend/.env.example backend/.env
# Update with production values

# Start services
docker-compose -f docker-compose.prod.yml up -d
```

#### 5. Configure NGINX
```nginx
server {
    listen 80;
    server_name afghanplatform.gov.af;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### 6. SSL Certificate
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d afghanplatform.gov.af
```

### Option 2: Kubernetes Deployment

#### 1. Create Kubernetes Manifests
```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: afghan-platform-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: afghan-platform-backend:latest
        ports:
        - containerPort: 8000
```

#### 2. Deploy to Kubernetes
```bash
kubectl apply -f k8s/
kubectl get pods
kubectl get services
```

### Option 3: Heroku Deployment

#### Backend
```bash
cd backend
heroku create afghan-platform-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

#### Frontend
```bash
cd frontend
vercel deploy --prod
```

## Database Migration

### Initial Setup
```bash
cd backend
alembic init alembic
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### Apply Migrations
```bash
alembic upgrade head
```

### Rollback
```bash
alembic downgrade -1
```

## Monitoring Setup

### 1. Prometheus
```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'afghan-platform'
    static_configs:
      - targets: ['localhost:8000']
```

### 2. Grafana
```bash
docker run -d -p 3001:3000 grafana/grafana
```

### 3. Sentry
```python
# In backend/main.py
import sentry_sdk
sentry_sdk.init(dsn="your-sentry-dsn")
```

## Backup Strategy

### Database Backup
```bash
# PostgreSQL
pg_dump -U afghan_user afghan_platform > backup.sql

# MongoDB
mongodump --uri="mongodb://localhost:27017/afghan_platform"
```

### Automated Backups
```bash
# Add to crontab
0 2 * * * /path/to/backup-script.sh
```

## Security Checklist

- [ ] Change all default passwords
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up rate limiting
- [ ] Enable audit logging
- [ ] Regular security updates
- [ ] Backup encryption
- [ ] API key rotation
- [ ] Database encryption at rest
- [ ] Regular penetration testing

## Performance Optimization

### 1. Database Indexing
```sql
CREATE INDEX idx_citizen_tazkira ON citizens(tazkira_number);
CREATE INDEX idx_document_user ON documents(user_id);
```

### 2. Redis Caching
```python
# Cache frequently accessed data
redis_client.setex("citizen:123", 3600, citizen_data)
```

### 3. CDN Setup
- Configure CloudFront or similar CDN
- Cache static assets
- Optimize images

## Troubleshooting

### Common Issues

#### Database Connection Error
```bash
# Check database status
docker-compose ps
# Restart database
docker-compose restart postgres
```

#### Port Already in Use
```bash
# Find process using port
lsof -i :8000
# Kill process
kill -9 <PID>
```

#### Out of Memory
```bash
# Increase Docker memory limit
# Edit docker-compose.yml
services:
  backend:
    mem_limit: 2g
```

## Maintenance

### Regular Tasks
- Daily: Check logs and monitoring
- Weekly: Review security alerts
- Monthly: Update dependencies
- Quarterly: Performance review
- Annually: Security audit

### Update Process
```bash
# Pull latest changes
git pull origin main

# Update dependencies
cd backend && pip install -r requirements.txt
cd frontend && npm install

# Run migrations
alembic upgrade head

# Restart services
docker-compose restart
```
