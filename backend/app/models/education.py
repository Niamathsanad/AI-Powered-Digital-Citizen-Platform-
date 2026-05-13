from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, ForeignKey, Date
from sqlalchemy.sql import func

from app.db.base import Base

class Education(Base):
    __tablename__ = "education_records"
    
    id = Column(Integer, primary_key=True, index=True)
    citizen_id = Column(Integer, ForeignKey("citizens.id"))
    
    # Institution Information
    institution_name = Column(String, nullable=False)
    institution_type = Column(String)  # University, School, College
    location = Column(String)
    
    # Degree Information
    degree_type = Column(String)  # Bachelor, Master, PhD, Diploma
    field_of_study = Column(String)
    major = Column(String)
    
    # Dates
    start_date = Column(Date)
    end_date = Column(Date)
    graduation_date = Column(Date)
    
    # Academic Performance
    gpa = Column(String)
    grade = Column(String)
    honors = Column(String)
    
    # Verification
    is_verified = Column(Boolean, default=False)
    verification_date = Column(DateTime(timezone=True))
    certificate_number = Column(String)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def __repr__(self):
        return f"<Education {self.degree_type} in {self.field_of_study}>"
