from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Enum, Boolean, Text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum

from app.db.base import Base

class DocumentType(str, enum.Enum):
    TAZKIRA = "tazkira"
    PASSPORT = "passport"
    BIRTH_CERTIFICATE = "birth_certificate"
    EDUCATION_CERTIFICATE = "education_certificate"
    DEGREE = "degree"
    MEDICAL_REPORT = "medical_report"
    VACCINATION_CARD = "vaccination_card"
    OTHER = "other"

class DocumentStatus(str, enum.Enum):
    PENDING = "pending"
    VERIFIED = "verified"
    REJECTED = "rejected"
    EXPIRED = "expired"

class Document(Base):
    __tablename__ = "documents"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Document Information
    document_type = Column(Enum(DocumentType), nullable=False)
    document_number = Column(String, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    
    # File Information
    file_path = Column(String, nullable=False)
    file_name = Column(String)
    file_size = Column(Integer)
    mime_type = Column(String)
    
    # OCR Extracted Data
    extracted_text = Column(Text)
    extracted_data = Column(Text)  # JSON string of extracted structured data
    
    # Verification
    status = Column(Enum(DocumentStatus), default=DocumentStatus.PENDING)
    verified_by = Column(Integer, ForeignKey("users.id"))
    verification_date = Column(DateTime(timezone=True))
    verification_notes = Column(Text)
    
    # Metadata
    issue_date = Column(DateTime(timezone=True))
    expiry_date = Column(DateTime(timezone=True))
    issuing_authority = Column(String)
    
    # Timestamps
    uploaded_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User", back_populates="documents", foreign_keys=[user_id])
    
    def __repr__(self):
        return f"<Document {self.title} - {self.document_type}>"
