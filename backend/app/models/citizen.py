from sqlalchemy import Column, Integer, String, Date, ForeignKey, LargeBinary, Boolean
from sqlalchemy.orm import relationship

from app.db.base import Base

class Citizen(Base):
    __tablename__ = "citizens"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True)
    
    # Personal Information
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    father_name = Column(String)
    grandfather_name = Column(String)
    
    # Tazkira Information
    tazkira_number = Column(String, unique=True, index=True)
    date_of_birth = Column(Date)
    place_of_birth = Column(String)
    
    # Address
    province = Column(String)
    district = Column(String)
    village = Column(String)
    current_address = Column(String)
    
    # Biometric Data
    face_encoding = Column(LargeBinary)  # Stored face encoding for verification
    fingerprint_data = Column(LargeBinary)  # Optional fingerprint data
    
    # QR Code
    qr_code_data = Column(String, unique=True)  # Unique QR code identifier
    
    # Verification Status
    identity_verified = Column(Boolean, default=False)
    verification_date = Column(Date)
    
    # Relationships
    user = relationship("User", back_populates="citizen")
    health_records = relationship("HealthRecord", back_populates="citizen")
    
    def __repr__(self):
        return f"<Citizen {self.first_name} {self.last_name}>"
