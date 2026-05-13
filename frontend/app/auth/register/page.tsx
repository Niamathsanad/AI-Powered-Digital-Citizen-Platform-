'use client'

import { useState } from 'react'
import Link from 'next/link'

const steps = ['Account', 'Identity', 'Verify']

export default function RegisterPage() {
    const [step, setStep] = useState(0)
    const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '', tazkira: '', province: '' })
    const [loading, setLoading] = useState(false)
    const [done, setDone] = useState(false)
    const [error, setError] = useState('')

    const provinces = [
        'Kabul', 'Kandahar', 'Herat', 'Balkh', 'Nangarhar',
        'Kunduz', 'Ghazni', 'Badakhshan', 'Takhar', 'Baghlan',
        'Helmand', 'Logar', 'Wardak', 'Parwan', 'Kapisa',
        'Laghman', 'Kunar', 'Nuristan', 'Paktia', 'Khost',
        'Paktika', 'Zabul', 'Uruzgan', 'Daykundi', 'Ghor',
        'Bamyan', 'Samangan', 'Jawzjan', 'Faryab', 'Badghis',
        'Nimroz', 'Farah', 'Sari Pul', 'Maidan Wardak',
    ]

    const handleNext = () => {
        setError('')
        if (step === 0) {
            if (!form.fullName || !form.email || !form.password) { setError('Please fill all fields'); return }
            if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return }
        }
        if (step === 1) {
            if (!form.tazkira || !form.province) { setError('Please fill all fields'); return }
        }
        if (step === 2) {
            setLoading(true)
            setTimeout(() => { setLoading(false); setDone(true) }, 1500)
            return
        }
        setStep(s => s + 1)
    }

    if (done) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-8">
                <div className="text-center max-w-md">
                    <div className="w-20 h-20 rounded-2xl bg-green-50 flex items-center justify-center text-4xl mx-auto mb-6">🎉</div>
                    <h2 className="text-3xl font-black text-gray-900 mb-3">Registration Complete!</h2>
                    <p className="text-gray-500 mb-8">Welcome to Afghan Stack. Your digital identity has been created.</p>
                    <Link href="/dashboard"
                        className="block w-full py-4 rounded-xl font-bold text-[15px] text-white text-center transition-all"
                        style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                        Go to Dashboard →
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex">
            {/* Left */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12"
                style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 100%)' }}>
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <Link href="/" className="relative flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-af-green flex items-center justify-center text-white font-bold text-sm">AF</div>
                    <span className="font-bold text-white text-[15px]">Afghan Stack</span>
                </Link>
                <div className="relative">
                    <h2 className="text-4xl font-black text-white mb-4">Create Your<br />Digital Identity</h2>
                    <p className="text-white/50 text-[15px] mb-8">Join millions of Afghan citizens on the national digital platform.</p>
                    <div className="space-y-4">
                        {steps.map((s, i) => (
                            <div key={i} className={`flex items-center gap-4 transition-all ${i <= step ? 'opacity-100' : 'opacity-30'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold transition-all ${i < step ? 'bg-af-green text-white' : i === step ? 'bg-white text-gray-900' : 'bg-white/10 text-white/50'}`}>
                                    {i < step ? '✓' : i + 1}
                                </div>
                                <span className={`text-[14px] font-medium ${i === step ? 'text-white' : 'text-white/50'}`}>{s}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="relative text-white/30 text-[12px]">Inspired by India Stack • Built for Afghanistan 🇦🇫</p>
            </div>

            {/* Right */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white">
                <div className="w-full max-w-md">
                    {/* Mobile header */}
                    <div className="lg:hidden flex items-center gap-3 mb-8">
                        <div className="w-9 h-9 rounded-lg bg-af-green flex items-center justify-center text-white font-bold text-sm">AF</div>
                        <span className="font-bold text-gray-900 text-[15px]">Afghan Stack</span>
                    </div>

                    {/* Progress */}
                    <div className="flex gap-2 mb-8">
                        {steps.map((s, i) => (
                            <div key={i} className="flex-1">
                                <div className={`h-1.5 rounded-full transition-all ${i <= step ? 'bg-af-green' : 'bg-gray-200'}`} />
                                <p className={`text-[11px] mt-1.5 font-medium ${i === step ? 'text-af-green' : 'text-gray-400'}`}>{s}</p>
                            </div>
                        ))}
                    </div>

                    <h1 className="text-2xl font-black text-gray-900 mb-1">
                        {step === 0 ? 'Create Account' : step === 1 ? 'Your Identity' : 'Verify & Submit'}
                    </h1>
                    <p className="text-gray-500 text-[14px] mb-6">
                        {step === 0 ? 'Set up your login credentials' : step === 1 ? 'Enter your national identity details' : 'Review and confirm your registration'}
                    </p>

                    {error && (
                        <div className="mb-5 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-[14px]">⚠️ {error}</div>
                    )}

                    <div className="space-y-4">
                        {step === 0 && <>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Full Name</label>
                                <input type="text" placeholder="Ahmad Ahmadi" value={form.fullName}
                                    onChange={e => setForm({ ...form, fullName: e.target.value })} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Email Address</label>
                                <input type="email" placeholder="ahmad@example.com" value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Phone Number</label>
                                <input type="tel" placeholder="+93 700 000 000" value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Password</label>
                                <input type="password" placeholder="••••••••" value={form.password}
                                    onChange={e => setForm({ ...form, password: e.target.value })} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Confirm Password</label>
                                <input type="password" placeholder="••••••••" value={form.confirmPassword}
                                    onChange={e => setForm({ ...form, confirmPassword: e.target.value })} className="input-field" />
                            </div>
                        </>}

                        {step === 1 && <>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Tazkira Number</label>
                                <input type="text" placeholder="1234567890" value={form.tazkira}
                                    onChange={e => setForm({ ...form, tazkira: e.target.value })} className="input-field" />
                            </div>
                            <div>
                                <label className="block text-[13px] font-semibold text-gray-700 mb-2">Province</label>
                                <select value={form.province} onChange={e => setForm({ ...form, province: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 focus:bg-white transition-all">
                                    <option value="">Select Province (34 total)</option>
                                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                                </select>
                            </div>
                            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                <p className="text-[12px] text-blue-700 font-semibold mb-1">🔒 Your data is secure</p>
                                <p className="text-[12px] text-blue-600">Your Tazkira number is encrypted and never shared without your consent.</p>
                            </div>
                        </>}

                        {step === 2 && (
                            <div className="space-y-3">
                                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-gray-900 text-[14px] mb-3">Review Your Information</h4>
                                    {[
                                        { label: 'Full Name', value: form.fullName },
                                        { label: 'Email', value: form.email },
                                        { label: 'Phone', value: form.phone || 'Not provided' },
                                        { label: 'Tazkira', value: form.tazkira },
                                        { label: 'Province', value: form.province },
                                    ].map((item, i) => (
                                        <div key={i} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                                            <span className="text-[13px] text-gray-500">{item.label}</span>
                                            <span className="text-[13px] font-semibold text-gray-900">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                                    <p className="text-[12px] text-green-700">✅ By registering, you agree to Afghan Stack's Terms of Service and Privacy Policy.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-3 mt-6">
                        {step > 0 && (
                            <button onClick={() => setStep(s => s - 1)}
                                className="flex-1 py-3.5 rounded-xl font-bold text-[14px] text-gray-700 border-2 border-gray-200 hover:bg-gray-50 transition-all">
                                ← Back
                            </button>
                        )}
                        <button onClick={handleNext} disabled={loading}
                            className="flex-1 py-3.5 rounded-xl font-bold text-[15px] text-white transition-all disabled:opacity-50"
                            style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                            {loading ? 'Creating...' : step === 2 ? 'Create Account →' : 'Continue →'}
                        </button>
                    </div>

                    <p className="text-center text-[14px] text-gray-500 mt-5">
                        Already have an account?{' '}
                        <Link href="/auth/login" className="text-af-green font-semibold hover:underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
