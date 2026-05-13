from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.job import JobType, JobSector


class JobBase(BaseModel):
    title: str
    description: str
    requirements: Optional[str] = None
    responsibilities: Optional[str] = None
    job_type: JobType
    sector: JobSector
    location: Optional[str] = None
    salary_range: Optional[str] = None
    company_name: str
    company_description: Optional[str] = None
    application_deadline: Optional[datetime] = None
    contact_email: Optional[str] = None


class JobCreate(JobBase):
    pass


class JobResponse(JobBase):
    id: int
    is_active: bool
    is_featured: bool
    created_at: datetime

    class Config:
        from_attributes = True


class JobListResponse(BaseModel):
    jobs: list[JobResponse]
    total: int


class JobApplicationRequest(BaseModel):
    cover_letter: Optional[str] = None


class CVMatchRequest(BaseModel):
    cv_text: str


class CVMatchResponse(BaseModel):
    matched_jobs: list[JobResponse]
    match_scores: list[float]
