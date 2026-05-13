"""
Multilingual AI Assistant for Afghan Digital Platform
Supports: Pashto, Dari, English
"""

from typing import Dict, List, Optional
from langchain.chat_models import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.chains import ConversationChain
from langchain.memory import ConversationBufferMemory
import os

class MultilingualAssistant:
    """AI Assistant supporting Pashto, Dari, and English"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("OPENAI_API_KEY")
        self.llm = ChatOpenAI(
            temperature=0.7,
            model_name="gpt-4",
            openai_api_key=self.api_key
        )
        self.memory = ConversationBufferMemory()
        self.conversation = ConversationChain(
            llm=self.llm,
            memory=self.memory,
            verbose=True
        )
        
        self.system_prompt = """
        You are a helpful AI assistant for the Afghan Digital Citizen Platform.
        You help citizens with:
        - Government services (visa, passport, ID cards)
        - Education information and scholarships
        - Healthcare services and records
        - Job opportunities and applications
        - Document verification
        
        You can communicate in:
        - English
        - Pashto (پښتو)
        - Dari (دری)
        
        Be respectful, helpful, and provide accurate information about Afghan government services.
        """
    
    def detect_language(self, text: str) -> str:
        """Detect the language of input text"""
        # Simple detection based on character sets
        if any('\u0600' <= char <= '\u06FF' for char in text):
            # Check for Pashto-specific characters
            if any(char in 'ټډړږښېۍ' for char in text):
                return "pashto"
            return "dari"
        return "english"
    
    async def chat(self, message: str, user_id: str, language: Optional[str] = None) -> Dict:
        """
        Process user message and return AI response
        
        Args:
            message: User's message
            user_id: Unique user identifier
            language: Optional language override
            
        Returns:
            Dict with response and metadata
        """
        if not language:
            language = self.detect_language(message)
        
        # Add language context to prompt
        contextualized_message = f"[Language: {language}] {message}"
        
        try:
            response = self.conversation.predict(input=contextualized_message)
            
            return {
                "response": response,
                "language": language,
                "user_id": user_id,
                "success": True
            }
        except Exception as e:
            return {
                "response": "I apologize, but I encountered an error. Please try again.",
                "error": str(e),
                "success": False
            }
    
    def get_service_info(self, service_type: str, language: str = "english") -> str:
        """Get information about specific government services"""
        services = {
            "passport": {
                "english": "To apply for a passport, you need: National ID (Tazkira), birth certificate, and 2 photos.",
                "pashto": "د پاسپورټ لپاره تاسو ته اړتیا ده: ملي پیژندنه، د زیږون سند، او ۲ عکسونه.",
                "dari": "برای درخواست پاسپورت، شما نیاز دارید: تذکره ملی، سند تولد، و ۲ عکس."
            },
            "visa": {
                "english": "Visa applications require: Valid passport, application form, and supporting documents.",
                "pashto": "د ویزې غوښتنلیک ته اړتیا ده: اعتباري پاسپورټ، غوښتنلیک فورمه، او ملاتړي اسناد.",
                "dari": "درخواست ویزا نیاز دارد: پاسپورت معتبر، فورم درخواست، و اسناد پشتیبان."
            },
            "education": {
                "english": "Education services include: Scholarship applications, certificate verification, and online courses.",
                "pashto": "د زده کړې خدمتونه شامل دي: د بورس غوښتنلیک، د سند تصدیق، او آنلاین کورسونه.",
                "dari": "خدمات آموزشی شامل: درخواست بورسیه، تصدیق سند، و دوره‌های آنلاین."
            }
        }
        
        return services.get(service_type, {}).get(language, "Service information not available.")
    
    def clear_history(self, user_id: str):
        """Clear conversation history for a user"""
        self.memory.clear()

# Example usage
if __name__ == "__main__":
    assistant = MultilingualAssistant()
    
    # Test in English
    print(assistant.chat("How do I apply for a passport?", "user123"))
    
    # Test in Pashto
    print(assistant.chat("زه څنګه د پاسپورټ لپاره غوښتنلیک کولی شم؟", "user123"))
