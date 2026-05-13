'use client'

import { useState } from 'react'
import Link from 'next/link'
import { saveUser, getUser, buildProfile } from '@/lib/auth-store'

export default function LoginPage() {
    const [form, setForm] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            if (form.email && form.password) {
                // Check if user already has a saved profile
                const existing = getUser()
                if (!existing) {
                    // Create profile from email (extract name from email)
                    const namePart = form.email.split('@')[0]
                    const fullName = namePart
                        .replace(/[._-]/g, ' ')
                        .replace(/\b\w/g, c => c.toUpperCase())
                    const profile = buildProfile({
                        fullName,
                        email: form.email,
                        phone: '',
                        tazkira: '',
                        province: '',
                        dob: '',
                        gender: '',
                    })
                    saveUser(profile)
                }
                window.location.href = '/dashboard'
            } else {
                setError('Invalid email or password')
            }
        }, 1200)
    }

    return (
        <div className="min-h-screen flex">
            {/* Left Panel */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12"
                style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 100%)' }}>
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #007A3D, transparent)' }} />

                <div className="relative">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-af-green flex items-center justify-center text-white font-bold text-sm">AF</div>
                        <span className="font-bold text-white text-[15px]">Afghan Stack</span>
                    </Link>
                </div>

                <div className="relative">
                    <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                        Afghanistan's<br />Digital Identity<br />Platform
                    </h2>
                    <p className="text-white/50 text-[15px] leading-relaxed mb-8">
                        Access all government services, your documents, health records, and more — through a single secure digital identity.
                    </p>
                    <div className="space-y-3">
                        {['🆔 Digital Identity & QR ID', '📄 Secure Document Vault', '🤖 AI Assistant (Pashto/Dari/English)', '💼 Smart Job Portal'].map((f, i) => (
                            <div key={i} className="flex items-center gap-3 text-white/60 text-[14px]">
                                <div className="w-1.5 h-1.5 rounded-full bg-af-green" />
                                {f}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    <p className="text-white/30 text-[12px]">Inspired by India Stack • Built for Afghanistan 🇦🇫</p>
                </div>
            </div>

            {/* Right Panel */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white">
                <div className="w-full max-w-md">
                    <div className="lg:hidden flex items-center gap-3 mb-10">
                        <div className="w-9 h-9 rounded-lg bg-af-green flex items-center justify-center text-white font-bold text-sm">AF</div>
                        <span className="font-bold text-gray-900 text-[15px]">Afghan Stack</span>
                    </div>

                    <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome back</h1>
                    <p className="text-gray-500 text-[15px] mb-8">Sign in to your Afghan Stack account</p>

                    {error && (
                        <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-[14px] flex items-center gap-2">
                            <span>⚠️</span> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-[13px] font-semibold text-gray-700 mb-2">Email Address</label>
                            <input type="email" required placeholder="ahmad@example.com"
                                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                className="input-field" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="text-[13px] font-semibold text-gray-700">Password</label>
                                <Link href="#" className="text-[12px] text-af-green hover:underline font-medium">Forgot password?</Link>
                            </div>
                            <input type="password" required placeholder="••••••••"
                                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                className="input-field" />
                        </div>

                        <button type="submit" disabled={loading}
                            className="w-full py-3.5 rounded-xl font-bold text-[15px] text-white transition-all disabled:opacity-50"
                            style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                            {loading ? 'Signing in...' : 'Sign In →'}
                        </button>
                    </form>

                    {/* Demo */}
                    <div className="mt-5 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                        <p className="text-[12px] font-bold text-blue-700 mb-1">Demo Credentials</p>
                        <p className="text-[12px] text-blue-600">Email: demo@afghan.gov.af</p>
                        <p className="text-[12px] text-blue-600">Password: demo1234</p>
                    </div>

                    <p className="text-center text-[14px] text-gray-500 mt-6">
                        Don't have an account?{' '}
                        <Link href="/auth/register" className="text-af-green font-semibold hover:underline">Register now</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
