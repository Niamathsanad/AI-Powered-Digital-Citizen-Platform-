/**
 * Afghan Stack API Client
 * Handles all communication with the FastAPI backend
 */

import type {
    AuthTokens, LoginCredentials, RegisterData,
    Citizen, CitizenCreate, Document, Job, JobApplication,
    EducationRecord, HealthRecord, Vaccination,
    ChatRequest, ChatResponse, ApiResponse, PaginatedResponse
} from '@/types'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
const API_V1 = `${BASE_URL}/api/v1`

// ─── Token Management ─────────────────────────────────────────────────────────

export const getToken = (): string | null => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('af_token')
}

export const setToken = (token: string): void => {
    localStorage.setItem('af_token', token)
}

export const removeToken = (): void => {
    localStorage.removeItem('af_token')
}

// ─── Base Fetch ───────────────────────────────────────────────────────────────

async function apiFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = getToken()

    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string>),
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(`${API_V1}${endpoint}`, {
        ...options,
        headers,
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }))
        throw new Error(error.detail || `HTTP ${response.status}`)
    }

    return response.json()
}

async function apiFormFetch<T>(
    endpoint: string,
    formData: FormData
): Promise<T> {
    const token = getToken()
    const headers: Record<string, string> = {}
    if (token) headers['Authorization'] = `Bearer ${token}`

    const response = await fetch(`${API_V1}${endpoint}`, {
        method: 'POST',
        headers,
        body: formData,
    })

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Upload failed' }))
        throw new Error(error.detail || `HTTP ${response.status}`)
    }

    return response.json()
}

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authApi = {
    register: (data: RegisterData) =>
        apiFetch<{ message: string; email: string }>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    login: async (credentials: LoginCredentials): Promise<AuthTokens> => {
        const formData = new URLSearchParams()
        formData.append('username', credentials.email)
        formData.append('password', credentials.password)

        const response = await fetch(`${API_V1}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: formData.toString(),
        })

        if (!response.ok) throw new Error('Invalid credentials')
        const tokens = await response.json()
        setToken(tokens.access_token)
        return tokens
    },

    logout: () => {
        removeToken()
    },

    verifyEmail: (token: string) =>
        apiFetch<{ message: string }>('/auth/verify-email', {
            method: 'POST',
            body: JSON.stringify({ token }),
        }),

    forgotPassword: (email: string) =>
        apiFetch<{ message: string }>('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        }),

    resetPassword: (token: string, newPassword: string) =>
        apiFetch<{ message: string }>('/auth/reset-password', {
            method: 'POST',
            body: JSON.stringify({ token, new_password: newPassword }),
        }),
}

// ─── Citizens API ─────────────────────────────────────────────────────────────

export const citizensApi = {
    create: (data: CitizenCreate) =>
        apiFetch<{ message: string; citizen_id: number }>('/citizens/', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    get: (id: number) =>
        apiFetch<Citizen>(`/citizens/${id}`),

    update: (id: number, data: Partial<CitizenCreate>) =>
        apiFetch<{ message: string }>(`/citizens/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        }),

    verifyIdentity: (id: number, faceImage: File) => {
        const formData = new FormData()
        formData.append('face_image', faceImage)
        return apiFormFetch<{ verified: boolean; confidence: number; message: string }>(
            `/citizens/${id}/verify-identity`,
            formData
        )
    },

    getQRCode: (id: number) =>
        apiFetch<{ qr_code_data: string; citizen_id: number }>(`/citizens/${id}/qr-code`),

    verifyQR: (qrData: string) =>
        apiFetch<{ valid: boolean; citizen_name: string; tazkira_number: string }>('/citizens/verify-qr', {
            method: 'POST',
            body: JSON.stringify({ qr_data: qrData }),
        }),
}

// ─── Documents API ────────────────────────────────────────────────────────────

export const documentsApi = {
    upload: (documentType: string, title: string, file: File) => {
        const formData = new FormData()
        formData.append('document_type', documentType)
        formData.append('title', title)
        formData.append('file', file)
        return apiFormFetch<{ message: string; document_id: number; extracted_data: object }>(
            '/documents/upload',
            formData
        )
    },

    list: (skip = 0, limit = 10) =>
        apiFetch<{ documents: Document[]; total: number }>(`/documents/?skip=${skip}&limit=${limit}`),

    get: (id: number) =>
        apiFetch<Document>(`/documents/${id}`),

    delete: (id: number) =>
        apiFetch<{ message: string }>(`/documents/${id}`, { method: 'DELETE' }),

    verify: (id: number) =>
        apiFetch<{ verified: boolean; verification_date: string; verified_by: string }>(
            `/documents/${id}/verify`,
            { method: 'POST' }
        ),

    ocr: (file: File) => {
        const formData = new FormData()
        formData.append('file', file)
        return apiFormFetch<{ extracted_text: string; confidence: number }>('/documents/ocr', formData)
    },
}

// ─── Jobs API ─────────────────────────────────────────────────────────────────

export const jobsApi = {
    list: (params?: { skip?: number; limit?: number; job_type?: string; sector?: string }) => {
        const query = new URLSearchParams(params as Record<string, string>).toString()
        return apiFetch<{ jobs: Job[]; total: number }>(`/jobs/?${query}`)
    },

    get: (id: number) =>
        apiFetch<Job>(`/jobs/${id}`),

    create: (data: Partial<Job>) =>
        apiFetch<{ message: string; job_id: number }>('/jobs/', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    apply: (id: number, application: JobApplication) =>
        apiFetch<{ message: string; application_id: number }>(`/jobs/${id}/apply`, {
            method: 'POST',
            body: JSON.stringify(application),
        }),

    matchCV: (cvText: string) =>
        apiFetch<{ matched_jobs: Job[]; match_scores: number[] }>('/jobs/match-cv', {
            method: 'POST',
            body: JSON.stringify({ cv_text: cvText }),
        }),
}

// ─── Education API ────────────────────────────────────────────────────────────

export const educationApi = {
    createRecord: (data: Partial<EducationRecord>) =>
        apiFetch<{ message: string; record_id: number }>('/education/records', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    listRecords: () =>
        apiFetch<{ records: EducationRecord[] }>('/education/records'),

    listScholarships: () =>
        apiFetch<{ scholarships: object[] }>('/education/scholarships'),

    verifyCertificate: (certificateNumber: string, institution: string) =>
        apiFetch<{ verified: boolean; student_name: string; degree: string }>(
            '/education/verify-certificate',
            {
                method: 'POST',
                body: JSON.stringify({ certificate_number: certificateNumber, institution }),
            }
        ),
}

// ─── Health API ───────────────────────────────────────────────────────────────

export const healthApi = {
    createRecord: (data: Partial<HealthRecord>) =>
        apiFetch<{ message: string; record_id: number }>('/health/records', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    listRecords: () =>
        apiFetch<{ records: HealthRecord[] }>('/health/records'),

    addVaccination: (data: Partial<Vaccination>) =>
        apiFetch<{ message: string; record_id: number }>('/health/vaccinations', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    listVaccinations: () =>
        apiFetch<{ vaccinations: Vaccination[] }>('/health/vaccinations'),

    getVaccinationCard: () =>
        apiFetch<{ citizen_name: string; vaccinations: Vaccination[]; qr_code: string }>(
            '/health/vaccination-card'
        ),
}

// ─── AI API ───────────────────────────────────────────────────────────────────

export const aiApi = {
    chat: (request: ChatRequest) =>
        apiFetch<ChatResponse>('/ai/chat', {
            method: 'POST',
            body: JSON.stringify(request),
        }),

    translate: (text: string, sourceLang: string, targetLang: string) =>
        apiFetch<{ original_text: string; translated_text: string }>('/ai/translate', {
            method: 'POST',
            body: JSON.stringify({
                text,
                source_language: sourceLang,
                target_language: targetLang,
            }),
        }),

    getServices: () =>
        apiFetch<{ services: object[] }>('/ai/services'),
}

// ─── Health Check ─────────────────────────────────────────────────────────────

export const checkHealth = () =>
    fetch(`${BASE_URL}/health`).then(r => r.json())
