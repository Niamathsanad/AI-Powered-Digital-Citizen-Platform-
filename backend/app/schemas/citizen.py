from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime


class CitizenBase(BaseModel):
    first_name: str
    last_name: str
    father_name: Optional[str] = None
    grandfather_name: Optional[str] = None
    tazkira_number: str
    date_of_birth: Optional[date] = None
    place_of_birth: Optional[str] = None
    province: Optional[str] = None
    district: Optional[str] = None
    village: Optional[str] = None
    current_address: Optional[str] = None


class CitizenCreate(CitizenBase):
    pass


class CitizenUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    province: Optional[str] = None
    current_address: Optional[str] = None


class CitizenResponse(CitizenBase):
    id: int
    user_id: int
    qr_code_data: Optional[str] = None
    identity_verified: bool
    verification_date: Optional[date] = None

    class Config:
        from_attributes = True


class IdentityVerificationResponse(BaseModel):
    verified: bool
    confidence: float
    message: str


class QRCodeResponse(BaseModel):
    qr_code_data: str
    citizen_id: int
