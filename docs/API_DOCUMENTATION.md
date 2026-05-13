# API Documentation

## Base URL
```
Development: http://localhost:8000/api/v1
Production: https://api.afghanplatform.gov.af/api/v1
```

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "phone_number": "+93700000000"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=user@example.com&password=SecurePassword123
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### Citizens

#### Create Citizen Profile
```http
POST /citizens/
Authorization: Bearer <token>
Content-Type: application/json

{
  "first_name": "Ahmad",
  "last_name": "Ahmadi",
  "father_name": "Mohammad",
  "tazkira_number": "1234567890",
  "date_of_birth": "1990-01-01",
  "province": "Kabul"
}
```

#### Get Citizen Profile
```http
GET /citizens/{citizen_id}
Authorization: Bearer <token>
```

#### Verify Identity (Face Recognition)
```http
POST /citizens/{citizen_id}/verify-identity
Authorization: Bearer <token>
Content-Type: multipart/form-data

face_image: <file>
```

#### Get QR Code
```http
GET /citizens/{citizen_id}/qr-code
Authorization: Bearer <token>
```

### Documents

#### Upload Document
```http
POST /documents/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

document_type: tazkira
title: National ID Card
file: <file>
```

#### List Documents
```http
GET /documents/?skip=0&limit=10
Authorization: Bearer <token>
```

#### OCR Extract Text
```http
POST /documents/ocr
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <file>
```

### Jobs

#### List Jobs
```http
GET /jobs/?skip=0&limit=20&job_type=full_time&sector=government
```

#### Get Job Details
```http
GET /jobs/{job_id}
```

#### Apply for Job
```http
POST /jobs/{job_id}/apply
Authorization: Bearer <token>
```

#### AI CV Matching
```http
POST /jobs/match-cv
Authorization: Bearer <token>
Content-Type: application/json

{
  "cv_text": "Computer Science graduate with 3 years experience..."
}
```

### Education

#### Create Education Record
```http
POST /education/records
Authorization: Bearer <token>
Content-Type: application/json

{
  "institution_name": "Kabul University",
  "degree_type": "Bachelor",
  "field_of_study": "Computer Science",
  "start_date": "2015-01-01",
  "end_date": "2019-06-01"
}
```

#### List Scholarships
```http
GET /education/scholarships
```

#### Verify Certificate
```http
POST /education/verify-certificate
Content-Type: application/json

{
  "certificate_number": "KU-2019-12345",
  "institution": "Kabul University"
}
```

### Health

#### Add Vaccination Record
```http
POST /health/vaccinations
Authorization: Bearer <token>
Content-Type: application/json

{
  "vaccine_name": "COVID-19",
  "vaccination_date": "2023-01-15",
  "provider_name": "Kabul Health Center",
  "dose": "1"
}
```

#### Get Vaccination Card
```http
GET /health/vaccination-card
Authorization: Bearer <token>
```

### AI Assistant

#### Chat with AI
```http
POST /ai/chat
Authorization: Bearer <token>
Content-Type: application/json

{
  "message": "How do I apply for a passport?",
  "language": "english"
}
```

Response:
```json
{
  "response": "To apply for a passport, you need...",
  "language": "english",
  "suggestions": [
    "Apply for passport",
    "Check visa status"
  ]
}
```

#### WebSocket Chat
```javascript
const ws = new WebSocket('ws://localhost:8000/api/v1/ai/ws/chat');
ws.onmessage = (event) => {
  console.log('AI Response:', event.data);
};
ws.send('Hello, I need help with my passport');
```

#### Translate Text
```http
POST /ai/translate
Content-Type: application/json

{
  "text": "Hello, how are you?",
  "source_language": "english",
  "target_language": "pashto"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Could not validate credentials"
}
```

### 404 Not Found
```json
{
  "detail": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

## Rate Limiting

- Anonymous users: 100 requests per hour
- Authenticated users: 1000 requests per hour
- AI endpoints: 50 requests per hour

## Pagination

List endpoints support pagination:
```
?skip=0&limit=20
```

## Filtering

Many endpoints support filtering:
```
?job_type=full_time&sector=government&location=Kabul
```
