"""
Fraud Detection AI for Afghan Stack
Detects suspicious activity and document fraud
"""

import numpy as np
from typing import Dict, List, Optional
from datetime import datetime


class FraudDetector:
    """AI-powered fraud detection system"""

    def __init__(self):
        self.risk_thresholds = {
            'low': 0.3,
            'medium': 0.6,
            'high': 0.8,
        }

    def analyze_login(self, user_id: int, ip_address: str, user_agent: str,
                      login_time: datetime, previous_logins: List[dict]) -> Dict:
        """Analyze login attempt for suspicious activity"""
        risk_score = 0.0
        flags = []

        # Check for unusual login time (late night)
        hour = login_time.hour
        if hour < 5 or hour > 23:
            risk_score += 0.2
            flags.append("Unusual login time")

        # Check for multiple failed attempts
        recent_failures = [l for l in previous_logins
                          if not l.get('success') and
                          (login_time - datetime.fromisoformat(l['time'])).seconds < 3600]
        if len(recent_failures) > 3:
            risk_score += 0.4
            flags.append(f"Multiple failed attempts: {len(recent_failures)}")

        # Check for new IP
        known_ips = {l.get('ip') for l in previous_logins if l.get('success')}
        if ip_address not in known_ips and len(known_ips) > 0:
            risk_score += 0.1
            flags.append("New IP address")

        risk_level = self._get_risk_level(risk_score)

        return {
            "user_id": user_id,
            "risk_score": round(risk_score, 2),
            "risk_level": risk_level,
            "flags": flags,
            "allow_login": risk_score < self.risk_thresholds['high'],
            "require_mfa": risk_score >= self.risk_thresholds['medium'],
        }

    def analyze_document(self, document_data: dict) -> Dict:
        """Analyze document for potential fraud"""
        risk_score = 0.0
        flags = []

        # Check document metadata
        if not document_data.get('issuing_authority'):
            risk_score += 0.2
            flags.append("Missing issuing authority")

        if not document_data.get('document_number'):
            risk_score += 0.15
            flags.append("Missing document number")

        # Check for expired document
        if document_data.get('expiry_date'):
            try:
                expiry = datetime.fromisoformat(document_data['expiry_date'])
                if expiry < datetime.now():
                    risk_score += 0.3
                    flags.append("Document expired")
            except (ValueError, TypeError):
                risk_score += 0.1
                flags.append("Invalid expiry date format")

        risk_level = self._get_risk_level(risk_score)

        return {
            "document_id": document_data.get('id'),
            "risk_score": round(risk_score, 2),
            "risk_level": risk_level,
            "flags": flags,
            "is_suspicious": risk_score >= self.risk_thresholds['medium'],
            "recommendation": self._get_recommendation(risk_level),
        }

    def analyze_transaction(self, transaction: dict) -> Dict:
        """Analyze financial transaction for fraud"""
        risk_score = 0.0
        flags = []

        amount = transaction.get('amount', 0)

        # Large transaction
        if amount > 10000:
            risk_score += 0.3
            flags.append(f"Large transaction: {amount}")

        # Unusual frequency
        if transaction.get('daily_count', 0) > 10:
            risk_score += 0.2
            flags.append("High transaction frequency")

        risk_level = self._get_risk_level(risk_score)

        return {
            "transaction_id": transaction.get('id'),
            "risk_score": round(risk_score, 2),
            "risk_level": risk_level,
            "flags": flags,
            "block_transaction": risk_score >= self.risk_thresholds['high'],
        }

    def _get_risk_level(self, score: float) -> str:
        if score >= self.risk_thresholds['high']:
            return 'high'
        elif score >= self.risk_thresholds['medium']:
            return 'medium'
        elif score >= self.risk_thresholds['low']:
            return 'low'
        return 'minimal'

    def _get_recommendation(self, risk_level: str) -> str:
        recommendations = {
            'high': 'Block and flag for manual review',
            'medium': 'Require additional verification',
            'low': 'Monitor closely',
            'minimal': 'Allow with standard logging',
        }
        return recommendations.get(risk_level, 'Allow')


fraud_detector = FraudDetector()
