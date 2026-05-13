"""
Tests for Authentication API
"""

import pytest
from httpx import AsyncClient
from main_simple import app


@pytest.mark.asyncio
async def test_root():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "operational"


@pytest.mark.asyncio
async def test_health_check():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


@pytest.mark.asyncio
async def test_register_user():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/auth/register",
            params={
                "email": "test@example.com",
                "password": "TestPass123",
                "phone_number": "+93700000000"
            }
        )
    assert response.status_code == 200
    data = response.json()
    assert "message" in data


@pytest.mark.asyncio
async def test_login():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/auth/login",
            data={
                "username": "demo@afghan.gov.af",
                "password": "demo1234"
            }
        )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_ai_chat():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/ai/chat",
            params={
                "message": "How do I apply for a passport?",
                "language": "english"
            }
        )
    assert response.status_code == 200
    data = response.json()
    assert "response" in data


@pytest.mark.asyncio
async def test_list_jobs():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/jobs/")
    assert response.status_code == 200
    data = response.json()
    assert "jobs" in data


@pytest.mark.asyncio
async def test_list_scholarships():
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/api/v1/education/scholarships")
    assert response.status_code == 200
