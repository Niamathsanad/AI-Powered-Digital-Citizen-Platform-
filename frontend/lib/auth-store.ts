/**
 * Auth Store — persists logged-in user data across pages
 * Uses localStorage so data survives page refreshes
 */

export interface UserProfile {
    fullName: string
    email: string
    phone: string
    tazkira: string
    province: string
    dob: string
    gender: string
    id: string          // e.g. AF-2026-XXXXXX
    avatar: string      // first letter of name
    role: string
    joinedDate: string
}

const KEY = 'af_user_profile'
const TOKEN_KEY = 'af_token'

// ── Save user after signup/login ──────────────────────────────────────────────
export function saveUser(profile: UserProfile): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(KEY, JSON.stringify(profile))
    localStorage.setItem(TOKEN_KEY, `mock_token_${Date.now()}`)
}

// ── Get current user ──────────────────────────────────────────────────────────
export function getUser(): UserProfile | null {
    if (typeof window === 'undefined') return null
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    try { return JSON.parse(raw) } catch { return null }
}

// ── Check if logged in ────────────────────────────────────────────────────────
export function isLoggedIn(): boolean {
    if (typeof window === 'undefined') return false
    return !!localStorage.getItem(TOKEN_KEY)
}

// ── Logout ────────────────────────────────────────────────────────────────────
export function logout(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(KEY)
    localStorage.removeItem(TOKEN_KEY)
}

// ── Generate citizen ID from name ─────────────────────────────────────────────
export function generateCitizenId(name: string): string {
    const year = new Date().getFullYear()
    const rand = Math.floor(100000 + Math.random() * 900000)
    return `AF-${year}-${rand}`
}

// ── Build profile from signup form ────────────────────────────────────────────
export function buildProfile(form: {
    fullName: string
    email: string
    phone: string
    tazkira: string
    province: string
    dob: string
    gender: string
}): UserProfile {
    return {
        ...form,
        id: generateCitizenId(form.fullName),
        avatar: form.fullName.trim().charAt(0).toUpperCase(),
        role: 'citizen',
        joinedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    }
}
