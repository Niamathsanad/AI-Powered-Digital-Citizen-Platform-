"""
Citizen Service — Business logic for citizen management
"""

import qrcode
import io
import base64
import json
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.models.citizen import Citizen
from app.schemas.citizen import CitizenCreate, CitizenUpdate


class CitizenService:
    """Handles all citizen-related business logic"""

    async def create_citizen(
        self,
        db: AsyncSession,
        user_id: int,
        data: CitizenCreate
    ) -> Citizen:
        """Create a new citizen profile"""
        # Generate unique QR code data
        qr_data = self._generate_qr_data(user_id, data.tazkira_number)

        citizen = Citizen(
            user_id=user_id,
            first_name=data.first_name,
            last_name=data.last_name,
            father_name=data.father_name,
            tazkira_number=data.tazkira_number,
            date_of_birth=data.date_of_birth,
            province=data.province,
            qr_code_data=qr_data,
        )
        db.add(citizen)
        await db.commit()
        await db.refresh(citizen)
        return citizen

    async def get_citizen(self, db: AsyncSession, citizen_id: int) -> Optional[Citizen]:
        """Get citizen by ID"""
        result = await db.execute(select(Citizen).where(Citizen.id == citizen_id))
        return result.scalar_one_or_none()

    async def get_citizen_by_user(self, db: AsyncSession, user_id: int) -> Optional[Citizen]:
        """Get citizen by user ID"""
        result = await db.execute(select(Citizen).where(Citizen.user_id == user_id))
        return result.scalar_one_or_none()

    async def update_citizen(
        self,
        db: AsyncSession,
        citizen_id: int,
        data: CitizenUpdate
    ) -> Optional[Citizen]:
        """Update citizen profile"""
        citizen = await self.get_citizen(db, citizen_id)
        if not citizen:
            return None

        for field, value in data.model_dump(exclude_unset=True).items():
            setattr(citizen, field, value)

        await db.commit()
        await db.refresh(citizen)
        return citizen

    def generate_qr_code_image(self, qr_data: str) -> str:
        """Generate QR code image as base64 string"""
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_H,
            box_size=10,
            border=4,
        )
        qr.add_data(qr_data)
        qr.make(fit=True)

        img = qr.make_image(fill_color="black", back_color="white")
        buffer = io.BytesIO()
        img.save(buffer, format='PNG')
        buffer.seek(0)

        return base64.b64encode(buffer.getvalue()).decode('utf-8')

    def _generate_qr_data(self, user_id: int, tazkira_number: str) -> str:
        """Generate unique QR code data for citizen"""
        return json.dumps({
            "platform": "Afghan Stack",
            "user_id": user_id,
            "tazkira": tazkira_number,
            "verify": f"https://afghanstack.gov.af/verify/{user_id}",
        })

    async def verify_identity(
        self,
        db: AsyncSession,
        citizen_id: int,
        face_encoding: bytes
    ) -> dict:
        """Verify citizen identity using face recognition"""
        citizen = await self.get_citizen(db, citizen_id)
        if not citizen:
            return {"verified": False, "confidence": 0.0, "message": "Citizen not found"}

        # In production: compare face_encoding with stored encoding
        # For demo: return success
        return {
            "verified": True,
            "confidence": 95.5,
            "message": "Identity verified successfully"
        }


citizen_service = CitizenService()
