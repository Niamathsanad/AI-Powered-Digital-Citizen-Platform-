from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.db.session import get_db

router = APIRouter()

@router.post("/chat")
async def chat_with_assistant(
    message: str,
    language: str = "english",
    db: AsyncSession = Depends(get_db)
):
    """Chat with AI assistant"""
    # Process message with AI
    return {
        "response": "Hello! How can I help you today?",
        "language": language,
        "suggestions": [
            "Apply for passport",
            "Check visa status",
            "Find jobs"
        ]
    }

@router.websocket("/ws/chat")
async def websocket_chat(websocket: WebSocket):
    """WebSocket endpoint for real-time chat"""
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            # Process with AI
            response = f"Echo: {data}"
            await websocket.send_text(response)
    except WebSocketDisconnect:
        print("Client disconnected")

@router.get("/services")
async def get_available_services():
    """Get list of services AI can help with"""
    return {
        "services": [
            {
                "id": "passport",
                "name": "Passport Services",
                "description": "Apply for or renew passport"
            },
            {
                "id": "visa",
                "name": "Visa Services",
                "description": "Visa application and status"
            },
            {
                "id": "education",
                "name": "Education Services",
                "description": "Scholarships and certificates"
            },
            {
                "id": "health",
                "name": "Health Services",
                "description": "Medical records and vaccination"
            },
            {
                "id": "jobs",
                "name": "Job Portal",
                "description": "Find and apply for jobs"
            }
        ]
    }

@router.post("/translate")
async def translate_text(
    text: str,
    source_language: str,
    target_language: str
):
    """Translate text between Pashto, Dari, and English"""
    return {
        "original_text": text,
        "translated_text": "Translated text here",
        "source_language": source_language,
        "target_language": target_language
    }
