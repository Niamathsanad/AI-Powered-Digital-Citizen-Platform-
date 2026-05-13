"""
OCR Document Reader for Afghan Documents
Supports: Tazkira, Passport, Certificates, etc.
"""

import cv2
import pytesseract
from PIL import Image
import numpy as np
from typing import Dict, List, Optional
import re

class DocumentReader:
    """OCR system for reading Afghan documents"""
    
    def __init__(self):
        # Configure Tesseract for multiple languages
        self.languages = "eng+fas+ara"  # English, Farsi/Dari, Arabic/Pashto
        
    def preprocess_image(self, image_path: str) -> np.ndarray:
        """Preprocess image for better OCR results"""
        # Read image
        img = cv2.imread(image_path)
        
        # Convert to grayscale
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        
        # Apply thresholding
        _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        
        # Denoise
        denoised = cv2.fastNlMeansDenoising(thresh)
        
        return denoised
    
    def extract_text(self, image_path: str) -> str:
        """Extract text from document image"""
        try:
            # Preprocess image
            processed_img = self.preprocess_image(image_path)
            
            # Perform OCR
            text = pytesseract.image_to_string(
                processed_img,
                lang=self.languages,
                config='--psm 6'
            )
            
            return text.strip()
        except Exception as e:
            return f"Error extracting text: {str(e)}"
    
    def extract_tazkira_info(self, image_path: str) -> Dict:
        """Extract information from Afghan National ID (Tazkira)"""
        text = self.extract_text(image_path)
        
        # Extract key information using regex patterns
        info = {
            "document_type": "Tazkira",
            "full_name": self._extract_name(text),
            "father_name": self._extract_father_name(text),
            "id_number": self._extract_id_number(text),
            "date_of_birth": self._extract_date(text),
            "place_of_birth": self._extract_place(text),
            "raw_text": text
        }
        
        return info
    
    def extract_passport_info(self, image_path: str) -> Dict:
        """Extract information from Afghan Passport"""
        text = self.extract_text(image_path)
        
        info = {
            "document_type": "Passport",
            "passport_number": self._extract_passport_number(text),
            "full_name": self._extract_name(text),
            "nationality": "Afghan",
            "date_of_birth": self._extract_date(text),
            "expiry_date": self._extract_expiry_date(text),
            "raw_text": text
        }
        
        return info
    
    def extract_certificate_info(self, image_path: str) -> Dict:
        """Extract information from educational certificates"""
        text = self.extract_text(image_path)
        
        info = {
            "document_type": "Certificate",
            "student_name": self._extract_name(text),
            "institution": self._extract_institution(text),
            "degree": self._extract_degree(text),
            "date_issued": self._extract_date(text),
            "raw_text": text
        }
        
        return info
    
    # Helper methods for information extraction
    def _extract_name(self, text: str) -> Optional[str]:
        """Extract name from text"""
        # Pattern for name extraction (simplified)
        patterns = [
            r"Name[:\s]+([A-Za-z\s]+)",
            r"نام[:\s]+([^\n]+)",
        ]
        for pattern in patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1).strip()
        return None
    
    def _extract_father_name(self, text: str) -> Optional[str]:
        """Extract father's name"""
        patterns = [
            r"Father[:\s]+([A-Za-z\s]+)",
            r"پدر[:\s]+([^\n]+)",
        ]
        for pattern in patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return match.group(1).strip()
        return None
    
    def _extract_id_number(self, text: str) -> Optional[str]:
        """Extract ID number"""
        pattern = r"\b\d{10,15}\b"
        match = re.search(pattern, text)
        return match.group(0) if match else None
    
    def _extract_passport_number(self, text: str) -> Optional[str]:
        """Extract passport number"""
        pattern = r"[A-Z]{1,2}\d{7,9}"
        match = re.search(pattern, text)
        return match.group(0) if match else None
    
    def _extract_date(self, text: str) -> Optional[str]:
        """Extract date"""
        patterns = [
            r"\d{1,2}[/-]\d{1,2}[/-]\d{2,4}",
            r"\d{4}[/-]\d{1,2}[/-]\d{1,2}",
        ]
        for pattern in patterns:
            match = re.search(pattern, text)
            if match:
                return match.group(0)
        return None
    
    def _extract_expiry_date(self, text: str) -> Optional[str]:
        """Extract expiry date"""
        pattern = r"Expiry[:\s]+(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})"
        match = re.search(pattern, text, re.IGNORECASE)
        return match.group(1) if match else None
    
    def _extract_institution(self, text: str) -> Optional[str]:
        """Extract institution name"""
        pattern = r"University|College|Institute|School"
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            # Get surrounding context
            start = max(0, match.start() - 50)
            end = min(len(text), match.end() + 50)
            return text[start:end].strip()
        return None
    
    def _extract_degree(self, text: str) -> Optional[str]:
        """Extract degree information"""
        degrees = ["Bachelor", "Master", "PhD", "Diploma", "Certificate"]
        for degree in degrees:
            if degree.lower() in text.lower():
                return degree
        return None

# Example usage
if __name__ == "__main__":
    reader = DocumentReader()
    
    # Test with sample document
    # tazkira_info = reader.extract_tazkira_info("sample_tazkira.jpg")
    # print(tazkira_info)
