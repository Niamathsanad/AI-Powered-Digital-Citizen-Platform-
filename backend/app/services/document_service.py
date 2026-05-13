"""
Document Service — Business logic for document management
"""

import os
import uuid
import json
from typing import Optional
from pathlib import Path
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.document import Document, DocumentType, DocumentStatus
from app.core.config import settings


UPLOAD_DIR = Path("uploads/documents")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


class DocumentService:
    """Handles document upload, storage, and verification"""

    async def upload_document(
        self,
        db: AsyncSession,
        user_id: int,
        document_type: DocumentType,
        title: str,
        file_content: bytes,
        file_name: str,
        mime_type: str,
    ) -> Document:
        """Upload and store a document"""
        # Generate unique filename
        ext = Path(file_name).suffix
        unique_name = f"{uuid.uuid4()}{ext}"
        file_path = UPLOAD_DIR / unique_name

        # Save file
        with open(file_path, 'wb') as f:
            f.write(file_content)

        # Create document record
        document = Document(
            user_id=user_id,
            document_type=document_type,
            title=title,
            file_path=str(file_path),
            file_name=file_name,
            file_size=len(file_content),
            mime_type=mime_type,
            status=DocumentStatus.PENDING,
        )

        db.add(document)
        await db.commit()
        await db.refresh(document)
        return document

    async def get_document(self, db: AsyncSession, document_id: int) -> Optional[Document]:
        """Get document by ID"""
        result = await db.execute(select(Document).where(Document.id == document_id))
        return result.scalar_one_or_none()

    async def list_documents(
        self,
        db: AsyncSession,
        user_id: int,
        skip: int = 0,
        limit: int = 10
    ) -> tuple[list[Document], int]:
        """List user documents with pagination"""
        query = select(Document).where(Document.user_id == user_id)
        result = await db.execute(query.offset(skip).limit(limit))
        documents = result.scalars().all()

        count_result = await db.execute(
            select(Document).where(Document.user_id == user_id)
        )
        total = len(count_result.scalars().all())

        return list(documents), total

    async def delete_document(self, db: AsyncSession, document_id: int) -> bool:
        """Delete a document"""
        document = await self.get_document(db, document_id)
        if not document:
            return False

        # Delete file
        try:
            if os.path.exists(document.file_path):
                os.remove(document.file_path)
        except OSError:
            pass

        await db.delete(document)
        await db.commit()
        return True

    async def verify_document(
        self,
        db: AsyncSession,
        document_id: int,
        verified_by: int
    ) -> Optional[Document]:
        """Mark document as verified"""
        from datetime import datetime
        document = await self.get_document(db, document_id)
        if not document:
            return None

        document.status = DocumentStatus.VERIFIED
        document.verified_by = verified_by
        document.verification_date = datetime.utcnow()

        await db.commit()
        await db.refresh(document)
        return document

    def extract_text_ocr(self, file_path: str) -> dict:
        """Extract text from document using OCR (simplified)"""
        # In production: use pytesseract or cloud OCR
        return {
            "extracted_text": "Sample extracted text from document",
            "confidence": 92.5,
        }


document_service = DocumentService()
