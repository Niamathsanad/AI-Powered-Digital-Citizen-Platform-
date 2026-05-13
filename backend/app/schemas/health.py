from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime


class HealthRecordBase(BaseModel):
    record_type: str
    title: str
    description: Optional[str] = None
    diagnosis: Optional[str] = None
    treatment: Optional[str] = None
    medications: Optional[str] = None
    provider_name: Optional[str] = None
    doctor_name: Optional[str] = None
    record_date: Optional[date] = None
    is_private: bool = True


class HealthRecordCreate(HealthRecordBase):
    pass


class HealthRecordResponse(HealthRecordBase):
    id: int
    citizen_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class VaccinationBase(BaseModel):
    vaccine_name: str
    vaccine_dose: Optional[str] = None
    vaccination_date: Optional[date] = None
    next_dose_date: Optional[date] = None
    provider_name: Optional[str] = None
    provider_location: Optional[str] = None


class VaccinationCreate(VaccinationBase):
    pass


class VaccinationResponse(VaccinationBase):
    id: int
    citizen_id: int

    class Config:
        from_attributes = True


class VaccinationCardResponse(BaseModel):
    citizen_name: str
    vaccinations: list[VaccinationResponse]
    qr_code: str
