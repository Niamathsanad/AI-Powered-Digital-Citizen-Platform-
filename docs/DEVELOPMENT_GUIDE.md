# Development Guide

## Getting Started

### Prerequisites
- Git
- Node.js 18+
- Python 3.10+
- Docker & Docker Compose
- VS Code (recommended)

### Initial Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd afghan-digital-platform
```

2. **Install dependencies**
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Frontend
cd ../frontend
npm install
```

3. **Set up environment variables**
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env.local
```

4. **Start development servers**
```bash
# Using Docker Compose (recommended)
docker-compose up

# Or manually
# Terminal 1 - Backend
cd backend
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Project Structure

```
afghan-digital-platform/
├── frontend/                 # Next.js frontend
│   ├── app/                 # Next.js 14 app directory
│   ├── components/          # React components
│   │   ├── identity/       # Digital identity components
│   │   ├── ai-assistant/   # AI chatbot components
│   │   ├── documents/      # Document management
│   │   ├── jobs/           # Job portal components
│   │   ├── education/      # Education portal
│   │   └── health/         # Health records
│   ├── lib/                # Utility libraries
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript types
│   └── utils/              # Helper functions
│
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   │   └── v1/
│   │   │       └── endpoints/
│   │   ├── core/           # Core functionality
│   │   ├── db/             # Database configuration
│   │   ├── models/         # SQLAlchemy models
│   │   ├── schemas/        # Pydantic schemas
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── alembic/            # Database migrations
│   └── tests/              # Backend tests
│
├── ai-services/             # AI/ML services
│   ├── chatbot/            # Multilingual assistant
│   ├── ocr/                # Document OCR
│   ├── face-recognition/   # Face verification
│   ├── fraud-detection/    # Fraud detection AI
│   └── recommendation/     # Recommendation engine
│
├── mobile/                  # React Native mobile app
├── docs/                    # Documentation
├── infrastructure/          # DevOps configs
└── database/               # Database scripts
```

## Development Workflow

### 1. Feature Development

#### Create a new branch
```bash
git checkout -b feature/your-feature-name
```

#### Backend Development
```python
# 1. Create model (backend/app/models/)
# 2. Create schema (backend/app/schemas/)
# 3. Create service (backend/app/services/)
# 4. Create endpoint (backend/app/api/v1/endpoints/)
# 5. Write tests (backend/tests/)
```

#### Frontend Development
```typescript
// 1. Create component (frontend/components/)
// 2. Create types (frontend/types/)
// 3. Create API client (frontend/lib/api/)
// 4. Create page (frontend/app/)
// 5. Write tests
```

### 2. Database Changes

#### Create migration
```bash
cd backend
alembic revision --autogenerate -m "Add new table"
```

#### Apply migration
```bash
alembic upgrade head
```

#### Rollback migration
```bash
alembic downgrade -1
```

### 3. Testing

#### Backend Tests
```bash
cd backend
pytest
pytest --cov=app tests/
```

#### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### 4. Code Quality

#### Linting
```bash
# Backend
cd backend
flake8 app/
black app/

# Frontend
cd frontend
npm run lint
npm run lint:fix
```

#### Type Checking
```bash
# Backend
mypy app/

# Frontend
npm run type-check
```

## API Development

### Creating a New Endpoint

1. **Define the model** (`backend/app/models/`)
```python
from sqlalchemy import Column, Integer, String
from app.db.base import Base

class Example(Base):
    __tablename__ = "examples"
    
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
```

2. **Create Pydantic schema** (`backend/app/schemas/`)
```python
from pydantic import BaseModel

class ExampleCreate(BaseModel):
    name: str

class ExampleResponse(BaseModel):
    id: int
    name: str
```

3. **Implement service** (`backend/app/services/`)
```python
from sqlalchemy.ext.asyncio import AsyncSession

async def create_example(db: AsyncSession, data: ExampleCreate):
    # Business logic here
    pass
```

4. **Create endpoint** (`backend/app/api/v1/endpoints/`)
```python
from fastapi import APIRouter, Depends

router = APIRouter()

@router.post("/examples")
async def create_example(data: ExampleCreate):
    return {"message": "Created"}
```

## Frontend Development

### Creating a New Component

```typescript
// frontend/components/example/ExampleComponent.tsx
import React from 'react'

interface ExampleProps {
  title: string
}

export function ExampleComponent({ title }: ExampleProps) {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold">{title}</h2>
    </div>
  )
}
```

### API Integration

```typescript
// frontend/lib/api/example.ts
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export async function getExamples() {
  const response = await axios.get(`${API_URL}/examples`)
  return response.data
}
```

### Using React Query

```typescript
import { useQuery } from 'react-query'
import { getExamples } from '@/lib/api/example'

export function useExamples() {
  return useQuery('examples', getExamples)
}
```

## AI Services Development

### Adding a New AI Service

1. **Create service file** (`ai-services/your-service/`)
```python
class YourAIService:
    def __init__(self):
        # Initialize model
        pass
    
    def process(self, input_data):
        # AI processing logic
        pass
```

2. **Integrate with backend**
```python
# backend/app/services/ai_service.py
from ai_services.your_service import YourAIService

ai_service = YourAIService()
```

## Debugging

### Backend Debugging
```python
# Add breakpoint
import pdb; pdb.set_trace()

# Or use VS Code debugger
# Create .vscode/launch.json
```

### Frontend Debugging
```typescript
// Use browser DevTools
console.log('Debug:', data)

// Or VS Code debugger
debugger;
```

### Docker Debugging
```bash
# View logs
docker-compose logs -f backend

# Enter container
docker-compose exec backend bash

# Check database
docker-compose exec postgres psql -U afghan_user -d afghan_platform
```

## Best Practices

### Code Style
- Follow PEP 8 for Python
- Follow Airbnb style guide for JavaScript/TypeScript
- Use meaningful variable names
- Write self-documenting code
- Add comments for complex logic

### Git Commits
```bash
# Use conventional commits
git commit -m "feat: add user authentication"
git commit -m "fix: resolve database connection issue"
git commit -m "docs: update API documentation"
```

### Security
- Never commit secrets or API keys
- Use environment variables
- Validate all user inputs
- Sanitize data before database queries
- Use parameterized queries

### Performance
- Use database indexes
- Implement caching
- Optimize queries
- Lazy load components
- Compress images

## Common Tasks

### Add a New Database Table
1. Create model in `backend/app/models/`
2. Import in `backend/app/db/base.py`
3. Create migration: `alembic revision --autogenerate`
4. Apply migration: `alembic upgrade head`

### Add a New API Endpoint
1. Create endpoint in `backend/app/api/v1/endpoints/`
2. Add to router in `backend/app/api/v1/router.py`
3. Test with Swagger UI at `/api/docs`

### Add a New Frontend Page
1. Create page in `frontend/app/`
2. Create components in `frontend/components/`
3. Add navigation link

## Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
