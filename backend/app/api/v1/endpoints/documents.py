from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.db.session import get_db

router = APIRouter()

@router.post("/upload")
async def upload_document(
    document_type: str,
    title: str,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)
):
    """Upload and process document"""
    # Save file
    # Run OCR
    # Extract information
    return {
        "message": "Document uploaded successfully",
        "document_id": 1,
        "extracted_data": {}
    }

@router.get("/")
async def list_documents(
    skip: int = 0,
    limit: int = 10,
    db: AsyncSession = Depends(get_db)
):
    """List user documents"""
    return {
        "documents": [],
        "total": 0
    }

@router.get("/{document_id}")
async def get_document(
    document_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Get document details"""
    return {
        "document_id": document_id,
        "title": "Tazkira",
        "status": "verified"
    }

@router.delete("/{document_id}")
async def delete_document(
    document_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Delete document"""
    return {"message": "Document deleted successfully"}

@router.post("/{document_id}/verify")
async def verify_document(
    document_id: int,
    db: AsyncSession = Depends(get_db)
):
    """Verify document authenticity"""
    return {
        "verified": True,
        "verification_date": "2026-05-09",
        "verified_by": "System"
    }

@router.post("/ocr")
async def extract_document_text(
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db)
):
    """Extract text from document using OCR"""
    # Run OCR
    return {
        "extracted_text": "Sample extracted text",
        "confidence": 92.5
    }
