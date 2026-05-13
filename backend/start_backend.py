"""
Simple Backend Starter - No Docker Required
Run this to start the backend server
"""

import sys
import subprocess

print("=" * 60)
print("🚀 Starting Afghan Digital Citizen Platform Backend")
print("=" * 60)

# Check if uvicorn is installed
try:
    import uvicorn
    print("✅ uvicorn found")
except ImportError:
    print("❌ uvicorn not found. Installing...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "uvicorn", "fastapi"])
    import uvicorn

# Check if fastapi is installed
try:
    import fastapi
    print("✅ fastapi found")
except ImportError:
    print("❌ fastapi not found. Installing...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "fastapi"])

print("\n" + "=" * 60)
print("🌐 Starting server at http://localhost:8000")
print("📚 API Docs will be at http://localhost:8000/api/docs")
print("=" * 60 + "\n")

# Start the server
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
