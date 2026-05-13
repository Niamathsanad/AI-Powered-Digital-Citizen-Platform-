from fastapi import APIRouter

from app.api.v1.endpoints import auth, citizens, documents, jobs, education, health, ai_assistant

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(citizens.router, prefix="/citizens", tags=["Citizens"])
api_router.include_router(documents.router, prefix="/documents", tags=["Documents"])
api_router.include_router(jobs.router, prefix="/jobs", tags=["Jobs"])
api_router.include_router(education.router, prefix="/education", tags=["Education"])
api_router.include_router(health.router, prefix="/health", tags=["Health"])
api_router.include_router(ai_assistant.router, prefix="/ai", tags=["AI Assistant"])
