'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Lang } from '@/types'

interface LoginFormProps {
    lang?: Lang
    onSuccess?: () => void
}

export function LoginForm({ lang = 'en', onSuccess }: LoginFormProps) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            if (email && password) {
                onSuccess?.()
                window.location.href = '/dashboard'
            } else {
                setError(tr('Invalid credentials', 'غلط اعتبارنامه', 'اطلاعات نادرست'))
            }
        }, 1200)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
                    ⚠️ {error}
                </div>
            )}
            <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                    {tr('Email', 'بریښنالیک', 'ایمیل')}
                </label>
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="ahmad@example.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 focus:bg-white transition-all" />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                    {tr('Password', 'پټنوم', 'رمز عبور')}
                </label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 focus:bg-white transition-all" />
            </div>
            <button type="submit" disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                {loading ? tr('Signing in...', 'ننوتل...', 'در حال ورود...') : tr('Sign In →', 'ننوتل →', 'ورود →')}
            </button>
            <p className="text-center text-sm text-gray-500">
                {tr("Don't have an account?", 'حساب نلرئ؟', 'حساب ندارید؟')}{' '}
                <Link href="/auth/signup" className="text-green-600 font-bold hover:underline">
                    {tr('Sign up', 'ثبت نام', 'ثبت‌نام')}
                </Link>
            </p>
        </form>
    )
}
