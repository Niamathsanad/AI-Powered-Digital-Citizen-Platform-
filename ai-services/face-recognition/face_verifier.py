"""
Face Recognition and Verification System
For secure identity verification
"""

import face_recognition
import cv2
import numpy as np
from typing import Dict, List, Tuple, Optional
from pathlib import Path

class FaceVerifier:
    """Face recognition system for identity verification"""
    
    def __init__(self, tolerance: float = 0.6, model: str = "hog"):
        """
        Initialize face verifier
        
        Args:
            tolerance: How much distance between faces to consider a match (lower is more strict)
            model: 'hog' for CPU, 'cnn' for GPU (more accurate but slower)
        """
        self.tolerance = tolerance
        self.model = model
    
    def load_image(self, image_path: str) -> np.ndarray:
        """Load image from file"""
        return face_recognition.load_image_file(image_path)
    
    def detect_faces(self, image_path: str) -> List[Tuple]:
        """
        Detect all faces in an image
        
        Returns:
            List of face locations (top, right, bottom, left)
        """
        image = self.load_image(image_path)
        face_locations = face_recognition.face_locations(image, model=self.model)
        return face_locations
    
    def get_face_encoding(self, image_path: str) -> Optional[np.ndarray]:
        """
        Get face encoding from image
        
        Returns:
            128-dimensional face encoding or None if no face found
        """
        image = self.load_image(image_path)
        face_encodings = face_recognition.face_encodings(image, model=self.model)
        
        if len(face_encodings) == 0:
            return None
        
        # Return first face encoding
        return face_encodings[0]
    
    def verify_faces(self, image1_path: str, image2_path: str) -> Dict:
        """
        Verify if two images contain the same person
        
        Args:
            image1_path: Path to first image
            image2_path: Path to second image
            
        Returns:
            Dict with verification result and confidence
        """
        # Get face encodings
        encoding1 = self.get_face_encoding(image1_path)
        encoding2 = self.get_face_encoding(image2_path)
        
        if encoding1 is None:
            return {
                "match": False,
                "confidence": 0.0,
                "error": "No face detected in first image"
            }
        
        if encoding2 is None:
            return {
                "match": False,
                "confidence": 0.0,
                "error": "No face detected in second image"
            }
        
        # Compare faces
        face_distance = face_recognition.face_distance([encoding1], encoding2)[0]
        match = face_distance <= self.tolerance
        
        # Convert distance to confidence percentage
        confidence = max(0, (1 - face_distance) * 100)
        
        return {
            "match": bool(match),
            "confidence": float(confidence),
            "distance": float(face_distance),
            "threshold": self.tolerance
        }
    
    def verify_live_capture(self, live_image_path: str, stored_encoding: np.ndarray) -> Dict:
        """
        Verify live captured image against stored face encoding
        
        Args:
            live_image_path: Path to live captured image
            stored_encoding: Previously stored face encoding
            
        Returns:
            Dict with verification result
        """
        live_encoding = self.get_face_encoding(live_image_path)
        
        if live_encoding is None:
            return {
                "match": False,
                "confidence": 0.0,
                "error": "No face detected in live image"
            }
        
        face_distance = face_recognition.face_distance([stored_encoding], live_encoding)[0]
        match = face_distance <= self.tolerance
        confidence = max(0, (1 - face_distance) * 100)
        
        return {
            "match": bool(match),
            "confidence": float(confidence),
            "distance": float(face_distance)
        }
    
    def detect_face_quality(self, image_path: str) -> Dict:
        """
        Check if image is suitable for face recognition
        
        Returns:
            Dict with quality metrics
        """
        image = self.load_image(image_path)
        face_locations = face_recognition.face_locations(image, model=self.model)
        
        if len(face_locations) == 0:
            return {
                "suitable": False,
                "reason": "No face detected",
                "face_count": 0
            }
        
        if len(face_locations) > 1:
            return {
                "suitable": False,
                "reason": "Multiple faces detected",
                "face_count": len(face_locations)
            }
        
        # Check face size
        top, right, bottom, left = face_locations[0]
        face_width = right - left
        face_height = bottom - top
        image_height, image_width = image.shape[:2]
        
        face_area_ratio = (face_width * face_height) / (image_width * image_height)
        
        if face_area_ratio < 0.05:
            return {
                "suitable": False,
                "reason": "Face too small",
                "face_count": 1,
                "face_area_ratio": face_area_ratio
            }
        
        return {
            "suitable": True,
            "face_count": 1,
            "face_area_ratio": face_area_ratio,
            "face_location": face_locations[0]
        }
    
    def extract_face_image(self, image_path: str, output_path: str) -> bool:
        """
        Extract and save face from image
        
        Args:
            image_path: Input image path
            output_path: Output path for extracted face
            
        Returns:
            True if successful, False otherwise
        """
        image = cv2.imread(image_path)
        face_locations = self.detect_faces(image_path)
        
        if len(face_locations) == 0:
            return False
        
        # Get first face
        top, right, bottom, left = face_locations[0]
        
        # Add padding
        padding = 20
        top = max(0, top - padding)
        right = min(image.shape[1], right + padding)
        bottom = min(image.shape[0], bottom + padding)
        left = max(0, left - padding)
        
        # Extract face
        face_image = image[top:bottom, left:right]
        
        # Save
        cv2.imwrite(output_path, face_image)
        return True

# Example usage
if __name__ == "__main__":
    verifier = FaceVerifier()
    
    # Test face detection
    # faces = verifier.detect_faces("sample_photo.jpg")
    # print(f"Detected {len(faces)} faces")
    
    # Test face verification
    # result = verifier.verify_faces("photo1.jpg", "photo2.jpg")
    # print(f"Match: {result['match']}, Confidence: {result['confidence']:.2f}%")
