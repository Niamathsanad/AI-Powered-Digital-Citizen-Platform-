"""
File Handler Utilities — Upload, validation, and storage
"""

import os
import uuid
import mimetypes
from pathlib import Path
from typing import Optional

ALLOWED_TYPES = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/gif': '.gif',
    'application/pdf': '.pdf',
    'application/msword': '.doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
}

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
UPLOAD_BASE = Path("uploads")


def validate_file(content: bytes, filename: str, mime_type: str) -> tuple[bool, str]:
    """Validate file size and type"""
    if len(content) > MAX_FILE_SIZE:
        return False, f"File too large. Max size is {MAX_FILE_SIZE // 1024 // 1024}MB"

    if mime_type not in ALLOWED_TYPES:
        return False, f"File type not allowed: {mime_type}"

    return True, "Valid"


def save_file(content: bytes, filename: str, subfolder: str = "documents") -> str:
    """Save file to disk and return path"""
    upload_dir = UPLOAD_BASE / subfolder
    upload_dir.mkdir(parents=True, exist_ok=True)

    ext = Path(filename).suffix.lower()
    unique_name = f"{uuid.uuid4()}{ext}"
    file_path = upload_dir / unique_name

    with open(file_path, 'wb') as f:
        f.write(content)

    return str(file_path)


def delete_file(file_path: str) -> bool:
    """Delete a file from disk"""
    try:
        if os.path.exists(file_path):
            os.remove(file_path)
            return True
        return False
    except OSError:
        return False


def get_file_info(file_path: str) -> dict:
    """Get file metadata"""
    path = Path(file_path)
    if not path.exists():
        return {}

    stat = path.stat()
    mime_type, _ = mimetypes.guess_type(str(path))

    return {
        "name": path.name,
        "size": stat.st_size,
        "mime_type": mime_type or "application/octet-stream",
        "extension": path.suffix.lower(),
    }


def is_image(file_path: str) -> bool:
    """Check if file is an image"""
    mime_type, _ = mimetypes.guess_type(file_path)
    return mime_type is not None and mime_type.startswith('image/')
