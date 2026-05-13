'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ProvinceSelector } from '@/components/identity/ProvinceSelector'
import { saveUser, buildProfile } from '@/lib/auth-store'

type Lang = 'en' | 'ps' | 'fa'

// All 34 provinces of Afghanistan with trilingual names
const provinces = [
    { en: 'Kabul', ps: 'کابل', fa: 'کابل', region: 'Central' },
    { en: 'Kandahar', ps: 'کندهار', fa: 'کندهار', region: 'South' },
    { en: 'Herat', ps: 'هرات', fa: 'هرات', region: 'West' },
    { en: 'Balkh', ps: 'بلخ', fa: 'بلخ', region: 'North' },
    { en: 'Nangarhar', ps: 'ننګرهار', fa: 'ننگرهار', region: 'East' },
    { en: 'Kunduz', ps: 'کندز', fa: 'کندز', region: 'North' },
    { en: 'Ghazni', ps: 'غزني', fa: 'غزنی', region: 'South-East' },
    { en: 'Badakhshan', ps: 'بدخشان', fa: 'بدخشان', region: 'North-East' },
    { en: 'Takhar', ps: 'تخار', fa: 'تخار', region: 'North-East' },
    { en: 'Baghlan', ps: 'بغلان', fa: 'بغلان', region: 'North' },
    { en: 'Helmand', ps: 'هلمند', fa: 'هلمند', region: 'South' },
    { en: 'Logar', ps: 'لوګر', fa: 'لوگر', region: 'Central' },
    { en: 'Wardak', ps: 'وردک', fa: 'وردک', region: 'Central' },
    { en: 'Parwan', ps: 'پروان', fa: 'پروان', region: 'Central' },
    { en: 'Kapisa', ps: 'کاپیسا', fa: 'کاپیسا', region: 'Central' },
    { en: 'Laghman', ps: 'لغمان', fa: 'لغمان', region: 'East' },
    { en: 'Kunar', ps: 'کونړ', fa: 'کنر', region: 'East' },
    { en: 'Nuristan', ps: 'نورستان', fa: 'نورستان', region: 'East' },
    { en: 'Paktia', ps: 'پکتیا', fa: 'پکتیا', region: 'South-East' },
    { en: 'Khost', ps: 'خوست', fa: 'خوست', region: 'South-East' },
    { en: 'Paktika', ps: 'پکتیکا', fa: 'پکتیکا', region: 'South-East' },
    { en: 'Zabul', ps: 'زابل', fa: 'زابل', region: 'South' },
    { en: 'Uruzgan', ps: 'ارزګان', fa: 'ارزگان', region: 'South' },
    { en: 'Daykundi', ps: 'دایکندي', fa: 'دایکندی', region: 'Central' },
    { en: 'Ghor', ps: 'غور', fa: 'غور', region: 'Central-West' },
    { en: 'Bamyan', ps: 'بامیان', fa: 'بامیان', region: 'Central' },
    { en: 'Samangan', ps: 'سمنګان', fa: 'سمنگان', region: 'North' },
    { en: 'Jawzjan', ps: 'جوزجان', fa: 'جوزجان', region: 'North' },
    { en: 'Faryab', ps: 'فاریاب', fa: 'فاریاب', region: 'North-West' },
    { en: 'Badghis', ps: 'بادغیس', fa: 'بادغیس', region: 'North-West' },
    { en: 'Nimroz', ps: 'نیمروز', fa: 'نیمروز', region: 'South-West' },
    { en: 'Farah', ps: 'فراه', fa: 'فراه', region: 'West' },
    { en: 'Sari Pul', ps: 'سرپل', fa: 'سرپل', region: 'North' },
    { en: 'Maidan Wardak', ps: 'میدان وردک', fa: 'میدان وردک', region: 'Central' },
]

export default function SignupPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [step, setStep] = useState(0)
    const [loading, setLoading] = useState(false)
    const [done, setDone] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [form, setForm] = useState({
        fullName: '', email: '', phone: '', password: '', confirmPassword: '',
        tazkira: '', province: '', dob: '', gender: '',
        agreeTerms: false,
    })

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const set = (key: string, value: string | boolean) =>
        setForm(prev => ({ ...prev, [key]: value }))

    const validate = () => {
        const e: Record<string, string> = {}
        if (step === 0) {
            if (!form.fullName.trim()) e.fullName = tr('Full name is required', 'بشپړ نوم اړین دی', 'نام کامل الزامی است')
            if (!form.email.includes('@')) e.email = tr('Valid email required', 'معتبر بریښنالیک اړین دی', 'ایمیل معتبر الزامی است')
            if (form.password.length < 8) e.password = tr('Min 8 characters', 'لږترلږه ۸ توري', 'حداقل ۸ کاراکتر')
            if (form.password !== form.confirmPassword) e.confirmPassword = tr('Passwords do not match', 'پټنومونه سره نه سمیږي', 'رمزها مطابقت ندارند')
        }
        if (step === 1) {
            if (!form.tazkira.trim()) e.tazkira = tr('Tazkira number required', 'د تذکرې شمیره اړینه ده', 'شماره تذکره الزامی است')
            if (!form.province) e.province = tr('Province required', 'ولایت اړین دی', 'ولایت الزامی است')
            if (!form.dob) e.dob = tr('Date of birth required', 'د زیږون نیټه اړینه ده', 'تاریخ تولد الزامی است')
        }
        if (step === 2) {
            if (!form.agreeTerms) e.agreeTerms = tr('You must agree to terms', 'تاسو باید شرایطو سره موافق وئ', 'باید با شرایط موافقت کنید')
        }
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const next = () => {
        if (!validate()) return
        if (step < 2) { setStep(s => s + 1); return }
        setLoading(true)
        setTimeout(() => {
            // Save real user profile to localStorage
            const profile = buildProfile({
                fullName: form.fullName,
                email: form.email,
                phone: form.phone,
                tazkira: form.tazkira,
                province: form.province,
                dob: form.dob,
                gender: form.gender,
            })
            saveUser(profile)
            setLoading(false)
            setDone(true)
        }, 2000)
    }

    const steps = [
        { en: 'Account', ps: 'حساب', fa: 'حساب' },
        { en: 'Identity', ps: 'هویت', fa: 'هویت' },
        { en: 'Confirm', ps: 'تایید', fa: 'تأیید' },
    ]

    if (done) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-6">🎉</div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">
                        {tr('Welcome to Afghan Stack!', 'افغان سټیک ته ښه راغلاست!', 'به افغان استک خوش آمدید!')}
                    </h2>
                    <p className="text-gray-500 mb-2">{form.fullName}</p>
                    <p className="text-gray-400 text-sm mb-8">
                        {tr('Your digital identity has been created successfully.', 'ستاسو ډیجیټل هویت بریالیتوب سره جوړ شو.', 'هویت دیجیتال شما با موفقیت ایجاد شد.')}
                    </p>
                    <div className="space-y-3">
                        <Link href="/dashboard"
                            className="block w-full py-4 rounded-2xl font-black text-base text-white text-center transition-all hover:opacity-90"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                            {tr('Go to Dashboard →', 'ډشبورډ ته لاړ شئ →', 'رفتن به داشبورد →')}
                        </Link>
                        <Link href="/identity"
                            className="block w-full py-3.5 rounded-2xl font-bold text-sm text-gray-700 border-2 border-gray-200 hover:bg-gray-50 transition-all text-center">
                            {tr('View My Digital ID', 'زما ډیجیټل ID وګورئ', 'مشاهده شناسه دیجیتال')}
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex">
            {/* Left panel */}
            <div className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg,#050D1A 0%,#0A1628 50%,#0D2137 100%)' }}>
                <div className="absolute inset-0 grid-pattern" />
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle,#007A3D,transparent)' }} />

                <div className="relative">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>AF</div>
                        <div>
                            <p className="font-black text-white text-sm leading-tight">Afghan Stack</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Digital Public Infrastructure</p>
                        </div>
                    </Link>
                </div>

                <div className="relative">
                    <div className="text-5xl mb-5">🇦🇫</div>
                    <h2 className="text-4xl font-black text-white mb-4 leading-tight">
                        {tr('Join Afghanistan\'s Digital Future', 'د افغانستان ډیجیټل راتلونکي سره یوځای شئ', 'به آینده دیجیتال افغانستان بپیوندید')}
                    </h2>
                    <p className="text-white/50 text-sm leading-relaxed mb-8">
                        {tr('Create your digital identity and access all government services in one place.', 'خپل ډیجیټل هویت جوړ کړئ او ټول حکومتي خدمتونه یو ځای ته لاسرسی ومومئ.', 'هویت دیجیتال خود را ایجاد کنید و به همه خدمات دولتی در یک مکان دسترسی داشته باشید.')}
                    </p>
                    <div className="space-y-3">
                        {[
                            tr('🆔 Secure Digital Identity', '🆔 خوندي ډیجیټل هویت', '🆔 هویت دیجیتال امن'),
                            tr('📄 Document Vault', '📄 د اسنادو خزانه', '📄 خزانه اسناد'),
                            tr('🤖 AI Assistant (Pashto/Dari/English)', '🤖 AI مرستیال (پښتو/دری/انګلیسي)', '🤖 دستیار هوش مصنوعی'),
                            tr('💼 Smart Job Portal', '💼 هوښیار د کار پورټل', '💼 پورتال هوشمند کار'),
                            tr('🏥 Digital Health Records', '🏥 ډیجیټل روغتیایي ریکارډونه', '🏥 سوابق بهداشتی دیجیتال'),
                        ].map((f, i) => (
                            <div key={i} className="flex items-center gap-3 text-white/60 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                                {f}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative text-white/30 text-xs">
                    {tr('Inspired by India Stack • Built for Afghanistan 🇦🇫', 'د هند سټیک لخوا الهام اخیستل شوی • د افغانستان لپاره جوړ شوی 🇦🇫', 'الهام گرفته از India Stack • ساخته شده برای افغانستان 🇦🇫')}
                </div>
            </div>

            {/* Right panel */}
            <div className="flex-1 flex items-center justify-center p-6 bg-white overflow-y-auto">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-8">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>AF</div>
                        <span className="font-black text-gray-900 text-sm">Afghan Stack</span>
                    </div>

                    {/* Lang switcher */}
                    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 mb-6 w-fit">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                {l === 'en' ? 'English' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>

                    {/* Progress steps */}
                    <div className="flex gap-2 mb-8">
                        {steps.map((s, i) => (
                            <div key={i} className="flex-1">
                                <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= step ? 'bg-green-600' : 'bg-gray-200'}`} />
                                <p className={`text-[11px] mt-1.5 font-bold transition-colors ${i === step ? 'text-green-600' : i < step ? 'text-gray-400' : 'text-gray-300'}`}>
                                    {i < step ? '✓ ' : ''}{lang === 'ps' ? s.ps : lang === 'fa' ? s.fa : s.en}
                                </p>
                            </div>
                        ))}
                    </div>

                    <h1 className="text-2xl font-black text-gray-900 mb-1">
                        {step === 0 ? tr('Create Account', 'حساب جوړ کړئ', 'ایجاد حساب')
                            : step === 1 ? tr('Your Identity', 'ستاسو هویت', 'هویت شما')
                                : tr('Review & Confirm', 'بیاکتنه او تایید', 'بررسی و تأیید')}
                    </h1>
                    <p className="text-gray-500 text-sm mb-6">
                        {step === 0 ? tr('Set up your login credentials', 'خپل د ننوتلو اعتبارنامې تنظیم کړئ', 'اطلاعات ورود خود را تنظیم کنید')
                            : step === 1 ? tr('Enter your national identity details', 'خپل ملي هویت تفصیلات دننه کړئ', 'جزئیات هویت ملی خود را وارد کنید')
                                : tr('Review your information and submit', 'خپل معلومات وګورئ او وسپارئ', 'اطلاعات خود را بررسی و ارسال کنید')}
                    </p>

                    {/* STEP 0: Account */}
                    {step === 0 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Full Name', 'بشپړ نوم', 'نام کامل')} *
                                </label>
                                <input value={form.fullName} onChange={e => set('fullName', e.target.value)}
                                    placeholder={tr('Ahmad Ahmadi', 'احمد احمدي', 'احمد احمدی')}
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.fullName ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Email Address', 'بریښنالیک پته', 'آدرس ایمیل')} *
                                </label>
                                <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                                    placeholder="ahmad@example.com"
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Phone Number', 'د تلیفون شمیره', 'شماره تلفن')}
                                </label>
                                <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)}
                                    placeholder="+93 700 000 000"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 focus:bg-white transition-all" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Password', 'پټنوم', 'رمز عبور')} *
                                </label>
                                <input type="password" value={form.password} onChange={e => set('password', e.target.value)}
                                    placeholder="••••••••"
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.password ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                                {form.password && (
                                    <div className="mt-2 flex gap-1">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${form.password.length >= i * 2 ? i <= 1 ? 'bg-red-400' : i <= 2 ? 'bg-amber-400' : i <= 3 ? 'bg-blue-400' : 'bg-green-500' : 'bg-gray-200'}`} />
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Confirm Password', 'پټنوم تایید کړئ', 'تأیید رمز عبور')} *
                                </label>
                                <input type="password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                                    placeholder="••••••••"
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                            </div>
                        </div>
                    )}

                    {/* STEP 1: Identity */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Tazkira Number', 'د تذکرې شمیره', 'شماره تذکره')} *
                                </label>
                                <input value={form.tazkira} onChange={e => set('tazkira', e.target.value)}
                                    placeholder="1234567890"
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 font-mono transition-all ${errors.tazkira ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.tazkira && <p className="text-red-500 text-xs mt-1">{errors.tazkira}</p>}
                            </div>
                            <ProvinceSelector
                                value={form.province}
                                onChange={(val) => set('province', val)}
                                lang={lang}
                                error={errors.province}
                                required
                            />
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Date of Birth', 'د زیږون نیټه', 'تاریخ تولد')} *
                                </label>
                                <input type="date" value={form.dob} onChange={e => set('dob', e.target.value)}
                                    className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${errors.dob ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'}`} />
                                {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Gender', 'جنس', 'جنسیت')}
                                </label>
                                <div className="flex gap-3">
                                    {[
                                        { value: 'male', en: '👨 Male', ps: '👨 نارینه', fa: '👨 مرد' },
                                        { value: 'female', en: '👩 Female', ps: '👩 ښځینه', fa: '👩 زن' },
                                        { value: 'other', en: 'Other', ps: 'نور', fa: 'سایر' },
                                    ].map(g => (
                                        <button key={g.value} onClick={() => set('gender', g.value)}
                                            className={`flex-1 py-3 rounded-xl text-sm font-bold border-2 transition-all ${form.gender === g.value ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                                            {lang === 'ps' ? g.ps : lang === 'fa' ? g.fa : g.en}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                <p className="text-blue-700 text-xs font-semibold mb-1">🔒 {tr('Your data is secure', 'ستاسو معلومات خوندي دي', 'داده‌های شما امن است')}</p>
                                <p className="text-blue-600 text-xs">
                                    {tr('Your Tazkira number is encrypted with AES-256 and never shared without your consent.', 'ستاسو د تذکرې شمیره د AES-256 سره کوډ شوې او پرته له ستاسو رضایت هیڅکله شریکه نه کیږي.', 'شماره تذکره شما با AES-256 رمزگذاری شده و بدون رضایت شما هرگز به اشتراک گذاشته نمی‌شود.')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Confirm */}
                    {step === 2 && (
                        <div className="space-y-4">
                            <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5">
                                <h4 className="font-bold text-gray-900 text-sm mb-4">
                                    {tr('Review Your Information', 'خپل معلومات وګورئ', 'اطلاعات خود را بررسی کنید')}
                                </h4>
                                <div className="space-y-2.5">
                                    {[
                                        { label: tr('Full Name', 'بشپړ نوم', 'نام کامل'), value: form.fullName },
                                        { label: tr('Email', 'بریښنالیک', 'ایمیل'), value: form.email },
                                        { label: tr('Phone', 'تلیفون', 'تلفن'), value: form.phone || '—' },
                                        { label: tr('Tazkira', 'تذکره', 'تذکره'), value: form.tazkira },
                                        { label: tr('Province', 'ولایت', 'ولایت'), value: form.province },
                                        { label: tr('Date of Birth', 'د زیږون نیټه', 'تاریخ تولد'), value: form.dob },
                                        { label: tr('Gender', 'جنس', 'جنسیت'), value: form.gender || '—' },
                                    ].map((item, i) => (
                                        <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                                            <span className="text-xs text-gray-500 font-medium">{item.label}</span>
                                            <span className="text-sm font-bold text-gray-900">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <label className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.agreeTerms ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <input type="checkbox" checked={form.agreeTerms} onChange={e => set('agreeTerms', e.target.checked)}
                                    className="mt-0.5 w-4 h-4 accent-green-600 flex-shrink-0" />
                                <span className="text-sm text-gray-700">
                                    {tr('I agree to the', 'زه موافق یم', 'موافقم با')}{' '}
                                    <span className="text-green-600 font-semibold hover:underline cursor-pointer">
                                        {tr('Terms of Service', 'د خدمت شرایط', 'شرایط خدمات')}
                                    </span>{' '}
                                    {tr('and', 'او', 'و')}{' '}
                                    <span className="text-green-600 font-semibold hover:underline cursor-pointer">
                                        {tr('Privacy Policy', 'د محرمیت تګلاره', 'سیاست حریم خصوصی')}
                                    </span>
                                </span>
                            </label>
                            {errors.agreeTerms && <p className="text-red-500 text-xs">{errors.agreeTerms}</p>}

                            <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                                <p className="text-green-700 text-xs font-semibold">
                                    ✅ {tr('By registering, you get a free digital identity on Afghan Stack.', 'د ثبت نام سره، تاسو د افغان سټیک کې وړیا ډیجیټل هویت ترلاسه کوئ.', 'با ثبت‌نام، یک هویت دیجیتال رایگان در افغان استک دریافت می‌کنید.')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Navigation buttons */}
                    <div className="flex gap-3 mt-7">
                        {step > 0 && (
                            <button onClick={() => setStep(s => s - 1)}
                                className="flex-1 py-3.5 rounded-xl font-bold text-sm text-gray-700 border-2 border-gray-200 hover:bg-gray-50 transition-all">
                                ← {tr('Back', 'شاته', 'برگشت')}
                            </button>
                        )}
                        <button onClick={next} disabled={loading}
                            className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    {tr('Creating...', 'جوړیږي...', 'در حال ایجاد...')}
                                </span>
                            ) : step === 2
                                ? tr('Create Account →', 'حساب جوړ کړئ →', 'ایجاد حساب →')
                                : tr('Continue →', 'دوام →', 'ادامه →')}
                        </button>
                    </div>

                    <p className="text-center text-sm text-gray-500 mt-5">
                        {tr('Already have an account?', 'حساب لرئ؟', 'قبلاً حساب دارید؟')}{' '}
                        <Link href="/auth/login" className="text-green-600 font-bold hover:underline">
                            {tr('Sign in', 'ننوتل', 'ورود')}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
