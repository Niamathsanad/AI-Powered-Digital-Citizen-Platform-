from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime


class EducationRecordBase(BaseModel):
    institution_name: str
    institution_type: Optional[str] = None
    location: Optional[str] = None
    degree_type: Optional[str] = None
    field_of_study: Optional[str] = None
    major: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    graduation_date: Optional[date] = None
    gpa: Optional[str] = None
    grade: Optional[str] = None
    honors: Optional[str] = None


class EducationRecordCreate(EducationRecordBase):
    pass


class EducationRecordResponse(EducationRecordBase):
    id: int
    citizen_id: int
    is_verified: bool
    certificate_number: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class CertificateVerifyRequest(BaseModel):
    certificate_number: str
    institution: str


class CertificateVerifyResponse(BaseModel):
    verified: bool
    student_name: Optional[str] = None
    degree: Optional[str] = None
    institution: Optional[str] = None
    year: Optional[str] = None
