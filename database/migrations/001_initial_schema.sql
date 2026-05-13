-- Afghan Stack Database Schema
-- Migration 001: Initial Schema
-- Created: 2026-05-09

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Users Table ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id          SERIAL PRIMARY KEY,
    email       VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(20) UNIQUE,
    hashed_password VARCHAR(255) NOT NULL,
    role        VARCHAR(50) DEFAULT 'citizen' NOT NULL,
    is_active   BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE,
    last_login  TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone_number);

-- ─── Citizens Table ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS citizens (
    id                  SERIAL PRIMARY KEY,
    user_id             INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    first_name          VARCHAR(100) NOT NULL,
    last_name           VARCHAR(100) NOT NULL,
    father_name         VARCHAR(100),
    grandfather_name    VARCHAR(100),
    tazkira_number      VARCHAR(50) UNIQUE NOT NULL,
    date_of_birth       DATE,
    place_of_birth      VARCHAR(100),
    province            VARCHAR(100),
    district            VARCHAR(100),
    village             VARCHAR(100),
    current_address     TEXT,
    face_encoding       BYTEA,
    fingerprint_data    BYTEA,
    qr_code_data        VARCHAR(500) UNIQUE,
    identity_verified   BOOLEAN DEFAULT FALSE,
    verification_date   DATE,
    created_at          TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at          TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_citizens_tazkira ON citizens(tazkira_number);
CREATE INDEX idx_citizens_user ON citizens(user_id);

-- ─── Documents Table ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS documents (
    id                  SERIAL PRIMARY KEY,
    user_id             INTEGER REFERENCES users(id) ON DELETE CASCADE,
    document_type       VARCHAR(50) NOT NULL,
    document_number     VARCHAR(100),
    title               VARCHAR(255) NOT NULL,
    description         TEXT,
    file_path           VARCHAR(500) NOT NULL,
    file_name           VARCHAR(255),
    file_size           INTEGER,
    mime_type           VARCHAR(100),
    extracted_text      TEXT,
    extracted_data      JSONB,
    status              VARCHAR(50) DEFAULT 'pending',
    verified_by         INTEGER REFERENCES users(id),
    verification_date   TIMESTAMP WITH TIME ZONE,
    verification_notes  TEXT,
    issue_date          TIMESTAMP WITH TIME ZONE,
    expiry_date         TIMESTAMP WITH TIME ZONE,
    issuing_authority   VARCHAR(255),
    uploaded_at         TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at          TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_documents_user ON documents(user_id);
CREATE INDEX idx_documents_type ON documents(document_type);
CREATE INDEX idx_documents_status ON documents(status);

-- ─── Jobs Table ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS jobs (
    id                      SERIAL PRIMARY KEY,
    title                   VARCHAR(255) NOT NULL,
    description             TEXT NOT NULL,
    requirements            TEXT,
    responsibilities        TEXT,
    job_type                VARCHAR(50) NOT NULL,
    sector                  VARCHAR(50) NOT NULL,
    location                VARCHAR(100),
    salary_range            VARCHAR(100),
    company_name            VARCHAR(255) NOT NULL,
    company_description     TEXT,
    posted_by               INTEGER REFERENCES users(id),
    application_deadline    TIMESTAMP WITH TIME ZONE,
    application_url         VARCHAR(500),
    contact_email           VARCHAR(255),
    is_active               BOOLEAN DEFAULT TRUE,
    is_featured             BOOLEAN DEFAULT FALSE,
    created_at              TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at              TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_jobs_type ON jobs(job_type);
CREATE INDEX idx_jobs_sector ON jobs(sector);
CREATE INDEX idx_jobs_active ON jobs(is_active);

-- ─── Education Records Table ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS education_records (
    id                  SERIAL PRIMARY KEY,
    citizen_id          INTEGER REFERENCES citizens(id) ON DELETE CASCADE,
    institution_name    VARCHAR(255) NOT NULL,
    institution_type    VARCHAR(100),
    location            VARCHAR(100),
    degree_type         VARCHAR(100),
    field_of_study      VARCHAR(255),
    major               VARCHAR(255),
    start_date          DATE,
    end_date            DATE,
    graduation_date     DATE,
    gpa                 VARCHAR(20),
    grade               VARCHAR(50),
    honors              VARCHAR(100),
    is_verified         BOOLEAN DEFAULT FALSE,
    verification_date   TIMESTAMP WITH TIME ZONE,
    certificate_number  VARCHAR(100),
    created_at          TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at          TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_education_citizen ON education_records(citizen_id);

-- ─── Health Records Table ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS health_records (
    id                  SERIAL PRIMARY KEY,
    citizen_id          INTEGER REFERENCES citizens(id) ON DELETE CASCADE,
    record_type         VARCHAR(100),
    title               VARCHAR(255) NOT NULL,
    description         TEXT,
    diagnosis           TEXT,
    treatment           TEXT,
    medications         TEXT,
    provider_name       VARCHAR(255),
    provider_location   VARCHAR(255),
    doctor_name         VARCHAR(255),
    vaccine_name        VARCHAR(255),
    vaccine_dose        VARCHAR(50),
    vaccination_date    DATE,
    next_dose_date      DATE,
    document_id         INTEGER REFERENCES documents(id),
    is_private          BOOLEAN DEFAULT TRUE,
    shared_with         JSONB,
    record_date         DATE,
    created_at          TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at          TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_health_citizen ON health_records(citizen_id);
CREATE INDEX idx_health_type ON health_records(record_type);

-- ─── Audit Log Table ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS audit_logs (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER REFERENCES users(id),
    action      VARCHAR(100) NOT NULL,
    resource    VARCHAR(100),
    resource_id INTEGER,
    ip_address  VARCHAR(45),
    user_agent  TEXT,
    details     JSONB,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_created ON audit_logs(created_at);
