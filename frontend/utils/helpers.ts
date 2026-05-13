/**
 * Afghan Stack Utility Helpers
 */

import type { Lang } from '@/types'

// ─── Translation ──────────────────────────────────────────────────────────────

export function tr(
    translations: { en: string; ps: string; fa: string },
    lang: Lang
): string {
    return translations[lang] ?? translations.en
}

// ─── Date Formatting ──────────────────────────────────────────────────────────

export function formatDate(dateStr: string, lang: Lang = 'en'): string {
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return dateStr

    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }

    const locale = lang === 'ps' ? 'ps-AF' : lang === 'fa' ? 'fa-AF' : 'en-US'

    try {
        return date.toLocaleDateString(locale, options)
    } catch {
        return date.toLocaleDateString('en-US', options)
    }
}

export function timeAgo(dateStr: string): string {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return formatDate(dateStr)
}

// ─── File Utilities ───────────────────────────────────────────────────────────

export function formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function getFileExtension(filename: string): string {
    return filename.split('.').pop()?.toLowerCase() ?? ''
}

export function isImageFile(filename: string): boolean {
    return ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(getFileExtension(filename))
}

export function isPDFFile(filename: string): boolean {
    return getFileExtension(filename) === 'pdf'
}

// ─── Validation ───────────────────────────────────────────────────────────────

export function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePhone(phone: string): boolean {
    return /^\+?[\d\s\-()]{10,15}$/.test(phone)
}

export function validateTazkira(tazkira: string): boolean {
    return /^\d{8,15}$/.test(tazkira.replace(/\s/g, ''))
}

export function validatePassword(password: string): {
    valid: boolean
    strength: 'weak' | 'fair' | 'good' | 'strong'
    errors: string[]
} {
    const errors: string[] = []
    if (password.length < 8) errors.push('At least 8 characters')
    if (!/[A-Z]/.test(password)) errors.push('One uppercase letter')
    if (!/[a-z]/.test(password)) errors.push('One lowercase letter')
    if (!/\d/.test(password)) errors.push('One number')

    const strength =
        errors.length === 0 ? 'strong' :
            errors.length === 1 ? 'good' :
                errors.length === 2 ? 'fair' : 'weak'

    return { valid: errors.length === 0, strength, errors }
}

// ─── String Utilities ─────────────────────────────────────────────────────────

export function truncate(str: string, maxLength: number): string {
    if (str.length <= maxLength) return str
    return str.slice(0, maxLength - 3) + '...'
}

export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function slugify(str: string): string {
    return str
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

// ─── Afghan Provinces ─────────────────────────────────────────────────────────

export const AFGHAN_PROVINCES = [
    'Kabul', 'Kandahar', 'Herat', 'Balkh', 'Nangarhar',
    'Kunduz', 'Ghazni', 'Badakhshan', 'Takhar', 'Baghlan',
    'Helmand', 'Logar', 'Wardak', 'Parwan', 'Kapisa',
    'Laghman', 'Kunar', 'Nuristan', 'Paktia', 'Khost',
    'Paktika', 'Zabul', 'Uruzgan', 'Daykundi', 'Ghor',
    'Bamyan', 'Samangan', 'Jawzjan', 'Faryab', 'Badghis',
    'Nimroz', 'Farah', 'Sari Pul',
]

// ─── Color Utilities ──────────────────────────────────────────────────────────

export function hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

// ─── Download Utilities ───────────────────────────────────────────────────────

export function downloadTextFile(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

export function downloadJSON(data: object, filename: string): void {
    const content = JSON.stringify(data, null, 2)
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

export function downloadBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

// ─── QR Code Utilities ────────────────────────────────────────────────────────

export function buildCitizenQRData(citizenId: string, name: string, tazkira: string): string {
    return JSON.stringify({
        platform: 'Afghan Stack',
        id: citizenId,
        name,
        tazkira,
        verify: `https://afghanstack.gov.af/verify/${citizenId}`,
        timestamp: new Date().toISOString(),
    })
}

// ─── Number Formatting ────────────────────────────────────────────────────────

export function formatNumber(num: number, lang: Lang = 'en'): string {
    if (lang === 'ps' || lang === 'fa') {
        // Convert to Eastern Arabic numerals
        return num.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)])
    }
    return num.toLocaleString('en-US')
}
