# 🚀 Quick Start Guide

## Get Running in 5 Minutes!

### Prerequisites
- Docker Desktop installed
- Git installed

### Steps

#### 1. Clone the Project
```bash
git clone <repository-url>
cd afghan-digital-platform
```

#### 2. Start Everything
```bash
docker-compose up
```

Wait for all services to start (about 2-3 minutes first time).

#### 3. Access the Platform

Open your browser:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/api/docs

That's it! You're running the complete platform! 🎉

## What's Running?

- ✅ Next.js Frontend (React)
- ✅ FastAPI Backend (Python)
- ✅ PostgreSQL Database
- ✅ MongoDB Database
- ✅ Redis Cache

## First Steps

### 1. Explore the Frontend
Visit http://localhost:3000 to see:
- Landing page with all features
- Digital Identity system
- AI Assistant chatbot
- Document upload
- Job portal
- Education portal
- Health records

### 2. Try the API
Visit http://localhost:8000/api/docs to:
- See all available endpoints
- Test API calls directly
- View request/response schemas

### 3. Test the AI Assistant
1. Go to the AI Assistant page
2. Ask questions in English, Pashto, or Dari
3. Get help with government services

## Common Commands

```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild after changes
docker-compose up --build
```

## Need Help?

- 📖 Read [INSTALLATION.md](INSTALLATION.md) for detailed setup
- 🔧 Check [DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) for development
- 📚 See [API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for API details
- 🏗️ Review [ARCHITECTURE.md](docs/ARCHITECTURE.md) for system design

## What's Next?

1. **Customize**: Edit environment variables in `.env`
2. **Develop**: Add new features following the development guide
3. **Deploy**: Use the deployment guide for production
4. **Contribute**: Read CONTRIBUTING.md to contribute

## Troubleshooting

### Port Already in Use?
```bash
# Stop other services using ports 3000, 8000, 5432, 27017
docker-compose down
```

### Services Not Starting?
```bash
# Reset everything
docker-compose down -v
docker-compose up --build
```

### Need Fresh Start?
```bash
# Remove all data and start fresh
docker-compose down -v
docker system prune -a
docker-compose up
```

## Project Structure

```
afghan-digital-platform/
├── frontend/          # Next.js React app
├── backend/           # FastAPI Python app
├── ai-services/       # AI/ML services
├── docs/              # Documentation
└── docker-compose.yml # Docker configuration
```

## Key Features Implemented

✅ **Digital Identity**
- QR code generation
- Face verification
- Citizen profiles

✅ **AI Assistant**
- Multilingual support (Pashto, Dari, English)
- Government services help
- Real-time chat

✅ **Document Management**
- Secure upload
- OCR text extraction
- Document verification

✅ **Job Portal**
- Job listings
- AI CV matching
- Application system

✅ **Education**
- Student records
- Certificate verification
- Scholarship information

✅ **Health Records**
- Vaccination tracking
- Medical reports
- Digital prescriptions

## Support

Having issues? Create an issue on GitHub with:
- Your operating system
- Error messages
- Steps to reproduce

Happy coding! 🇦🇫
