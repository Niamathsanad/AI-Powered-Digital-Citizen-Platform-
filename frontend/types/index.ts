// ─── Core Types ───────────────────────────────────────────────────────────────

export type Lang = 'en' | 'ps' | 'fa'

export type UserRole = 'citizen' | 'admin' | 'government_official' | 'verifier'

export type DocumentType =
    | 'tazkira'
    | 'passport'
    | 'birth_certificate'
    | 'education_certificate'
    | 'degree'
    | 'medical_report'
    | 'vaccination_card'
    | 'other'

export type DocumentStatus = 'pending' | 'verified' | 'rejected' | 'expired'

export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship' | 'remote'

export type JobSector = 'government' | 'private' | 'ngo' | 'international'

// ─── User & Auth ──────────────────────────────────────────────────────────────

export interface User {
    id: number
    email: string
    phone_number?: string
    role: UserRole
    is_active: boolean
    is_verified: boolean
    created_at: string
    last_login?: string
}

export interface AuthTokens {
    access_token: string
    token_type: string
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterData {
    email: string
    password: string
    phone_number?: string
    full_name: string
}

// ─── Citizen ──────────────────────────────────────────────────────────────────

export interface Citizen {
    id: number
    user_id: number
    first_name: string
    last_name: string
    father_name?: string
    grandfather_name?: string
    tazkira_number: string
    date_of_birth?: string
    place_of_birth?: string
    province?: string
    district?: string
    village?: string
    current_address?: string
    qr_code_data?: string
    identity_verified: boolean
    verification_date?: string
}

export interface CitizenCreate {
    first_name: string
    last_name: string
    father_name?: string
    tazkira_number: string
    date_of_birth?: string
    province?: string
}

// ─── Document ─────────────────────────────────────────────────────────────────

export interface Document {
    id: number
    user_id: number
    document_type: DocumentType
    document_number?: string
    title: string
    description?: string
    file_path: string
    file_name?: string
    file_size?: number
    mime_type?: string
    extracted_text?: string
    extracted_data?: string
    status: DocumentStatus
    issue_date?: string
    expiry_date?: string
    issuing_authority?: string
    uploaded_at: string
}

export interface DocumentUpload {
    document_type: DocumentType
    title: string
    description?: string
    file: File
}

// ─── Job ──────────────────────────────────────────────────────────────────────

export interface Job {
    id: number
    title: string
    description: string
    requirements?: string
    responsibilities?: string
    job_type: JobType
    sector: JobSector
    location?: string
    salary_range?: string
    company_name: string
    company_description?: string
    application_deadline?: string
    application_url?: string
    contact_email?: string
    is_active: boolean
    is_featured: boolean
    created_at: string
}

export interface JobApplication {
    job_id: number
    cover_letter?: string
    cv_file?: File
}

// ─── Education ────────────────────────────────────────────────────────────────

export interface EducationRecord {
    id: number
    citizen_id: number
    institution_name: string
    institution_type?: string
    location?: string
    degree_type?: string
    field_of_study?: string
    major?: string
    start_date?: string
    end_date?: string
    graduation_date?: string
    gpa?: string
    grade?: string
    is_verified: boolean
    certificate_number?: string
}

export interface Scholarship {
    id: number
    name: string
    amount: string
    deadline: string
    field: string
    description?: string
    requirements?: string
    provider?: string
}

// ─── Health ───────────────────────────────────────────────────────────────────

export interface HealthRecord {
    id: number
    citizen_id: number
    record_type: string
    title: string
    description?: string
    diagnosis?: string
    treatment?: string
    medications?: string
    provider_name?: string
    doctor_name?: string
    record_date?: string
    is_private: boolean
}

export interface Vaccination {
    id: number
    citizen_id: number
    vaccine_name: string
    vaccine_dose?: string
    vaccination_date?: string
    next_dose_date?: string
    provider_name?: string
    lot_number?: string
}

// ─── AI ───────────────────────────────────────────────────────────────────────

export interface ChatMessage {
    id: number
    text: string
    sender: 'user' | 'ai'
    timestamp: string
    language: Lang
}

export interface ChatRequest {
    message: string
    language: Lang
    user_id?: string
}

export interface ChatResponse {
    response: string
    language: Lang
    suggestions?: string[]
}

// ─── API Response ─────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
    data?: T
    message?: string
    error?: string
    success: boolean
}

export interface PaginatedResponse<T> {
    items: T[]
    total: number
    skip: number
    limit: number
}

// ─── UI State ─────────────────────────────────────────────────────────────────

export interface LoadingState {
    isLoading: boolean
    error?: string
}

export interface FormField {
    value: string
    error?: string
    touched: boolean
}

export interface Notification {
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    title: string
    message: string
    timestamp: string
    read: boolean
}
