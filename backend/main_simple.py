"""
Simplified Backend - Works without database
Perfect for testing and development
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Afghan Digital Citizen Platform API",
    description="AI-Powered Digital Public Infrastructure for Afghanistan",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Afghan Digital Citizen Platform API",
        "version": "1.0.0",
        "status": "operational",
        "note": "Backend is running successfully! 🎉"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": "not connected (using simple mode)",
        "api": "operational"
    }

@app.get("/api/v1/test")
async def test_endpoint():
    return {
        "message": "API is working!",
        "features": [
            "Digital Identity",
            "AI Assistant",
            "Document Vault",
            "Job Portal",
            "Education",
            "Health Records"
        ]
    }

# Mock endpoints for testing
@app.post("/api/v1/auth/register")
async def register(email: str, password: str):
    return {
        "message": "User registered successfully (mock)",
        "email": email
    }

@app.post("/api/v1/auth/login")
async def login(username: str, password: str):
    return {
        "access_token": "mock_token_12345",
        "token_type": "bearer"
    }

@app.get("/api/v1/citizens/test")
async def get_test_citizen():
    return {
        "citizen_id": 1,
        "first_name": "Ahmad",
        "last_name": "Ahmadi",
        "tazkira_number": "1234567890"
    }

if __name__ == "__main__":
    import uvicorn
    print("\n" + "="*60)
    print("🚀 Afghan Digital Citizen Platform Backend")
    print("="*60)
    print("🌐 Server: http://localhost:8000")
    print("📚 API Docs: http://localhost:8000/api/docs")
    print("="*60 + "\n")
    
    uvicorn.run("main_simple:app", host="0.0.0.0", port=8000, reload=True)
