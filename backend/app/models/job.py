from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, Enum, ForeignKey
from sqlalchemy.sql import func
import enum

from app.db.base import Base

class JobType(str, enum.Enum):
    FULL_TIME = "full_time"
    PART_TIME = "part_time"
    CONTRACT = "contract"
    INTERNSHIP = "internship"
    REMOTE = "remote"

class JobSector(str, enum.Enum):
    GOVERNMENT = "government"
    PRIVATE = "private"
    NGO = "ngo"
    INTERNATIONAL = "international"

class Job(Base):
    __tablename__ = "jobs"
    
    id = Column(Integer, primary_key=True, index=True)
    
    # Job Information
    title = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=False)
    requirements = Column(Text)
    responsibilities = Column(Text)
    
    # Job Details
    job_type = Column(Enum(JobType), nullable=False)
    sector = Column(Enum(JobSector), nullable=False)
    location = Column(String)
    salary_range = Column(String)
    
    # Company/Organization
    company_name = Column(String, nullable=False)
    company_description = Column(Text)
    posted_by = Column(Integer, ForeignKey("users.id"))
    
    # Application
    application_deadline = Column(DateTime(timezone=True))
    application_url = Column(String)
    contact_email = Column(String)
    
    # Status
    is_active = Column(Boolean, default=True)
    is_featured = Column(Boolean, default=False)
    
    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def __repr__(self):
        return f"<Job {self.title} at {self.company_name}>"
