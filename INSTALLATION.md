# Installation Guide

## Quick Start (Recommended)

The fastest way to get started is using Docker Compose:

```bash
# Clone the repository
git clone <repository-url>
cd afghan-digital-platform

# Start all services
docker-compose up

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Documentation: http://localhost:8000/api/docs
```

That's it! The platform is now running with all services.

## Detailed Installation

### Prerequisites

#### Required Software
- **Git**: Version control
- **Docker**: 20.10+ (with Docker Compose)
- **Node.js**: 18+ (for local development)
- **Python**: 3.10+ (for local development)

#### Optional (for local development without Docker)
- **PostgreSQL**: 14+
- **MongoDB**: 6+
- **Redis**: 7+

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd afghan-digital-platform
```

### Step 2: Environment Configuration

#### Backend Environment
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
# Database
DATABASE_URL=postgresql://afghan_user:afghan_password@localhost:5432/afghan_platform
MONGODB_URL=mongodb://localhost:27017/afghan_platform

# Security
SECRET_KEY=your-secret-key-change-this
JWT_SECRET_KEY=your-jwt-secret-change-this

# AI Services (Optional for MVP)
OPENAI_API_KEY=your-openai-key
```

#### Frontend Environment
```bash
cd frontend
cp .env.example .env.local
```

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 3: Installation Methods

#### Option A: Docker Compose (Recommended)

```bash
# From project root
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/api/docs
- PostgreSQL: localhost:5432
- MongoDB: localhost:27017
- Redis: localhost:6379

#### Option B: Manual Installation

##### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Initialize database
alembic upgrade head

# Start server
uvicorn main:app --reload
```

Backend will be available at http://localhost:8000

##### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at http://localhost:3000

### Step 4: Database Setup

#### Using Docker (Automatic)
Databases are automatically created and configured when using Docker Compose.

#### Manual Setup

##### PostgreSQL
```bash
# Create database
createdb afghan_platform

# Or using psql
psql -U postgres
CREATE DATABASE afghan_platform;
CREATE USER afghan_user WITH PASSWORD 'afghan_password';
GRANT ALL PRIVILEGES ON DATABASE afghan_platform TO afghan_user;
```

##### MongoDB
```bash
# Start MongoDB
mongod

# Create database (automatic on first use)
mongo
use afghan_platform
```

### Step 5: Run Database Migrations

```bash
cd backend
alembic upgrade head
```

### Step 6: Verify Installation

#### Check Backend
```bash
curl http://localhost:8000/health
# Should return: {"status":"healthy"}
```

#### Check Frontend
Open browser: http://localhost:3000

#### Check API Documentation
Open browser: http://localhost:8000/api/docs

## Platform-Specific Instructions

### Windows

#### Install Prerequisites
```powershell
# Install Chocolatey (package manager)
Set-ExecutionPolicy Bypass -Scope Process -Force
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
iex ((New-Object System.Net.WebClient).DownloadString('https://chocolatey.org/install.ps1'))

# Install required software
choco install git nodejs python docker-desktop -y
```

#### Run Application
```powershell
# Clone and start
git clone <repository-url>
cd afghan-digital-platform
docker-compose up
```

### macOS

#### Install Prerequisites
```bash
# Install Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install required software
brew install git node python@3.10
brew install --cask docker
```

#### Run Application
```bash
# Clone and start
git clone <repository-url>
cd afghan-digital-platform
docker-compose up
```

### Linux (Ubuntu/Debian)

#### Install Prerequisites
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required software
sudo apt install git nodejs npm python3.10 python3-pip docker.io docker-compose -y

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

#### Run Application
```bash
# Clone and start
git clone <repository-url>
cd afghan-digital-platform
docker-compose up
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :8000
kill -9 <PID>
```

### Docker Issues

```bash
# Reset Docker
docker-compose down -v
docker system prune -a
docker-compose up --build
```

### Database Connection Error

```bash
# Check if databases are running
docker-compose ps

# Restart databases
docker-compose restart postgres mongodb
```

### Python Dependencies Error

```bash
# Upgrade pip
pip install --upgrade pip

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Node Modules Error

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

## Development Tools

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "ms-python.python",
    "ms-python.vscode-pylance",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-azuretools.vscode-docker"
  ]
}
```

### Database GUI Tools

- **PostgreSQL**: pgAdmin, DBeaver
- **MongoDB**: MongoDB Compass, Robo 3T
- **Redis**: RedisInsight

## Next Steps

After installation:

1. **Create Admin User**
```bash
cd backend
python scripts/create_admin.py
```

2. **Load Sample Data** (Optional)
```bash
python scripts/load_sample_data.py
```

3. **Run Tests**
```bash
# Backend
cd backend
pytest

# Frontend
cd frontend
npm test
```

4. **Read Documentation**
- [Development Guide](docs/DEVELOPMENT_GUIDE.md)
- [API Documentation](docs/API_DOCUMENTATION.md)
- [Architecture](docs/ARCHITECTURE.md)

## Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing [GitHub Issues](https://github.com/your-repo/issues)
3. Create a new issue with:
   - Your operating system
   - Error messages
   - Steps to reproduce

## Success Checklist

- [ ] Repository cloned
- [ ] Environment variables configured
- [ ] Docker containers running
- [ ] Backend accessible at http://localhost:8000
- [ ] Frontend accessible at http://localhost:3000
- [ ] API docs accessible at http://localhost:8000/api/docs
- [ ] Database migrations applied
- [ ] Tests passing

Congratulations! Your Afghan Digital Citizen Platform is now running! 🎉
