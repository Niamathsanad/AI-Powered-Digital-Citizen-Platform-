/**
 * useLanguage Hook
 * Manages language state (English, Pashto, Dari)
 */

import { useState, useCallback, useEffect } from 'react'
import type { Lang } from '@/types'

const STORAGE_KEY = 'af_language'

export function useLanguage(defaultLang: Lang = 'en') {
    const [lang, setLangState] = useState<Lang>(defaultLang)

    // Load saved language on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
            if (saved && ['en', 'ps', 'fa'].includes(saved)) {
                setLangState(saved)
            }
        }
    }, [])

    const setLang = useCallback((newLang: Lang) => {
        setLangState(newLang)
        if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, newLang)
            // Set document direction for RTL languages
            document.documentElement.dir = newLang !== 'en' ? 'rtl' : 'ltr'
            document.documentElement.lang = newLang === 'ps' ? 'ps' : newLang === 'fa' ? 'fa' : 'en'
        }
    }, [])

    // Helper to translate a key
    const tr = useCallback((en: string, ps: string, fa: string): string => {
        return lang === 'ps' ? ps : lang === 'fa' ? fa : en
    }, [lang])

    const isRTL = lang !== 'en'

    return { lang, setLang, tr, isRTL }
}
