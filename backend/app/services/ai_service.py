"""
AI Service — Multilingual assistant and AI features
"""

from typing import Optional


RESPONSES = {
    "passport": {
        "en": "📘 To apply for a passport:\n1. Visit your nearest passport office\n2. Bring your Tazkira\n3. Bring 2 passport-size photos\n4. Fill the application form\n5. Pay the processing fee\n\nProcessing takes 7-14 business days.",
        "ps": "📘 د پاسپورټ لپاره غوښتنلیک:\n۱. خپل نږدې پاسپورټ دفتر ته لاړ شئ\n۲. خپله تذکره راوړئ\n۳. ۲ عکسونه راوړئ\n۴. فورمه ډکه کړئ\n۵. فیس ورکړئ",
        "fa": "📘 برای درخواست پاسپورت:\n۱. به دفتر پاسپورت مراجعه کنید\n۲. تذکره خود را بیاورید\n۳. ۲ عکس بیاورید\n۴. فرم را پر کنید\n۵. هزینه را پرداخت کنید",
    },
    "visa": {
        "en": "✈️ For visa inquiries:\n1. Visit the embassy website\n2. Fill the online application\n3. Prepare required documents\n4. Schedule an appointment\n\nNeed help with a specific country?",
        "ps": "✈️ د ویزې پوښتنو لپاره:\n۱. د سفارت ویبسایټ وګورئ\n۲. آنلاین غوښتنلیک ډک کړئ\n۳. اسناد چمتو کړئ\n۴. ملاقات مهال وسمه کړئ",
        "fa": "✈️ برای استعلام ویزا:\n۱. وب‌سایت سفارت را بررسی کنید\n۲. فرم آنلاین را پر کنید\n۳. اسناد را آماده کنید\n۴. وقت ملاقات بگیرید",
    },
    "default": {
        "en": "👋 Hello! I'm your Afghan Stack AI Assistant.\n\nI can help you with:\n• Passport & Visa services\n• Education & Scholarships\n• Health records\n• Job opportunities\n• Document verification\n\nWhat would you like to know?",
        "ps": "👋 سلام! زه ستاسو د افغان سټیک AI مرستیال یم.\n\nزه کولی شم مرسته وکړم:\n• پاسپورټ او ویزه\n• زده کړه او بورسیې\n• روغتیایي ریکارډونه\n• د کار فرصتونه\n• د سند تصدیق",
        "fa": "👋 سلام! من دستیار هوش مصنوعی افغان استک هستم.\n\nمی‌توانم کمک کنم:\n• پاسپورت و ویزا\n• آموزش و بورسیه\n• سوابق بهداشتی\n• فرصت‌های شغلی\n• تأیید اسناد",
    },
}


class AIService:
    """Multilingual AI assistant service"""

    def detect_language(self, text: str) -> str:
        """Detect language from text"""
        # Check for Pashto-specific characters
        pashto_chars = set('ټډړږښېۍ')
        if any(c in pashto_chars for c in text):
            return "pashto"
        # Check for Arabic script (Dari/Pashto)
        if any('\u0600' <= c <= '\u06FF' for c in text):
            return "dari"
        return "english"

    def get_response(self, message: str, language: str = "english") -> str:
        """Get AI response for a message"""
        lang_key = "ps" if language == "pashto" else "fa" if language == "dari" else "en"
        lower = message.lower()

        if any(w in lower for w in ["passport", "پاسپورټ", "پاسپورت"]):
            return RESPONSES["passport"][lang_key]
        if any(w in lower for w in ["visa", "ویزه", "ویزا"]):
            return RESPONSES["visa"][lang_key]

        return RESPONSES["default"][lang_key]

    def translate(self, text: str, source_lang: str, target_lang: str) -> str:
        """Translate text between languages (simplified)"""
        # In production: use a real translation API
        return f"[Translated from {source_lang} to {target_lang}]: {text}"

    def get_service_suggestions(self, language: str = "english") -> list:
        """Get service suggestions based on language"""
        if language == "pashto":
            return ["پاسپورټ", "ویزه", "بورس", "روغتیا", "کار"]
        elif language == "dari":
            return ["پاسپورت", "ویزا", "بورسیه", "سلامت", "کار"]
        return ["Passport", "Visa", "Scholarship", "Health", "Jobs"]


ai_service = AIService()
