from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, Date, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.db.base import Base

class HealthRecord(Base):
    __tablename__ = "health_records"
    
    id = Column(Integer, primary_key=True, index=True)
    citizen_id = Column(Integer, ForeignKey("citizens.id"))
    
    # Record Information
    record_type = Column(String)  # Vaccination, Medical Report, Prescription
    title = Column(String, nullable=False)
    description = Column(Text)
    
    # Medical Details
    diagnosis = Column(Text)
    treatment = Column(Text)
    medications = Column(Text)
    
    # Healthcare Provider
    provider_name = Column(String)
    provider_location = Column(String)
    doctor_name = Column(String)
    
    # Vaccination Specific
    vaccine_name = Column(String)
    vaccine_dose = Column(String)
    vaccination_date = Column(Date)
    next_dose_date = Column(Date)
    
    # Document Reference
    document_id = Column(Integer, ForeignKey("documents.id"))
    
    # Privacy
    is_private = Column(Boolean, default=True)
    shared_with = Column(Text)  # JSON array of user IDs
    
    # Timestamps
    record_date = Column(Date)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    citizen = relationship("Citizen", back_populates="health_records")
    
    def __repr__(self):
        return f"<HealthRecord {self.title}>"
