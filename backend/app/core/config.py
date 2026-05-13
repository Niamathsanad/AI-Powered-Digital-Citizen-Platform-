from pydantic_settings import BaseSettings
from typing import List
import os

class Settings(BaseSettings):
    # Application
    APP_NAME: str = "Afghan Digital Citizen Platform"
    APP_ENV: str = "development"
    DEBUG: bool = True
    SECRET_KEY: str = "change-this-secret-key-in-production"
    
    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/afghan_platform"
    MONGODB_URL: str = "mongodb://localhost:27017/afghan_platform"
    
    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # JWT
    JWT_SECRET_KEY: str = "change-this-jwt-secret-key"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001"]
    
    # AI Services
    OPENAI_API_KEY: str = ""
    HUGGINGFACE_API_KEY: str = ""
    
    # AWS
    AWS_ACCESS_KEY_ID: str = ""
    AWS_SECRET_ACCESS_KEY: str = ""
    AWS_REGION: str = "us-east-1"
    S3_BUCKET_NAME: str = "afghan-platform-documents"
    
    # Email
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    EMAILS_FROM_EMAIL: str = "noreply@afghanplatform.gov.af"
    
    # Face Recognition
    FACE_RECOGNITION_TOLERANCE: float = 0.6
    FACE_RECOGNITION_MODEL: str = "hog"
    
    # Document Processing
    MAX_UPLOAD_SIZE: int = 10485760  # 10MB
    ALLOWED_DOCUMENT_TYPES: List[str] = ["pdf", "jpg", "jpeg", "png", "docx"]
    
    # QR Code
    QR_CODE_VERSION: int = 1
    QR_CODE_ERROR_CORRECTION: str = "H"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
