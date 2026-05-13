"""
Security Utilities — Encryption, hashing, and token management
"""

import hashlib
import hmac
import secrets
import base64
from cryptography.fernet import Fernet
from app.core.config import settings


def generate_secret_key() -> str:
    """Generate a cryptographically secure secret key"""
    return secrets.token_urlsafe(32)


def generate_verification_token() -> str:
    """Generate a secure verification token"""
    return secrets.token_urlsafe(32)


def hash_tazkira(tazkira_number: str) -> str:
    """Hash Tazkira number for secure storage"""
    return hashlib.sha256(
        f"{tazkira_number}{settings.SECRET_KEY}".encode()
    ).hexdigest()


def verify_tazkira_hash(tazkira_number: str, hashed: str) -> bool:
    """Verify a Tazkira number against its hash"""
    return hmac.compare_digest(hash_tazkira(tazkira_number), hashed)


class DocumentEncryption:
    """AES-256 encryption for sensitive documents"""

    def __init__(self):
        # Derive encryption key from secret
        key_bytes = hashlib.sha256(settings.SECRET_KEY.encode()).digest()
        self.key = base64.urlsafe_b64encode(key_bytes)
        self.fernet = Fernet(self.key)

    def encrypt(self, data: bytes) -> bytes:
        """Encrypt document data"""
        return self.fernet.encrypt(data)

    def decrypt(self, encrypted_data: bytes) -> bytes:
        """Decrypt document data"""
        return self.fernet.decrypt(encrypted_data)

    def encrypt_text(self, text: str) -> str:
        """Encrypt text and return base64 string"""
        encrypted = self.encrypt(text.encode())
        return base64.urlsafe_b64encode(encrypted).decode()

    def decrypt_text(self, encrypted_text: str) -> str:
        """Decrypt base64 encoded encrypted text"""
        encrypted = base64.urlsafe_b64decode(encrypted_text.encode())
        return self.decrypt(encrypted).decode()


document_encryption = DocumentEncryption()
