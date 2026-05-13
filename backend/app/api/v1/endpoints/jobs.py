from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db

router = APIRouter()

@router.get("/")
async def list_jobs(
    skip: int = 0,
    limit: int = 20,
    job_type: str = None,
    sector: str = None,
    db: AsyncSession = Depends(get_db)
):
    """List available jobs"""
    return {
        "jobs": [],
        "total": 0
    }

@router.get("/{job_id}")
async def get_job(
    job_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Get job details"""
    return {
        "job_id": job_id,
        "title": "Software Engineer",
        "company": "Tech Company"
    }

@router.post("/")
async def create_job(
    title: str,
    description: str,
    company_name: str,
    db: AsyncSession = Depends(get_db)
):
    """Create new job posting"""
    return {
        "message": "Job created successfully",
        "job_id": 1
    }

@router.post("/{job_id}/apply")
async def apply_for_job(
    job_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Apply for a job"""
    return {
        "message": "Application submitted successfully",
        "application_id": 1
    }

@router.post("/match-cv")
async def match_cv_to_jobs(
    cv_text: str,
    db: AsyncSession = Depends(get_db)
):
    """AI-powered CV matching to find suitable jobs"""
    return {
        "matched_jobs": [],
        "match_scores": []
    }
