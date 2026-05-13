'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { getUser, logout, type UserProfile } from '@/lib/auth-store'
import { useRouter } from 'next/navigation'

type Lang = 'en' | 'ps' | 'fa'

const modules = [
    { titleEn: 'Digital Identity', titlePs: 'ډیجیټل هویت', titleFa: 'هویت دیجیتال', descEn: 'QR-based national ID card', descPs: 'د QR پر بنسټ ملي پیژندپاڼه', descFa: 'کارت شناسایی ملی مبتنی بر QR', statEn: 'Verified ✓', statPs: 'تصدیق شوی ✓', statFa: 'تأیید شد ✓', icon: '🆔', href: '/identity', color: '#2563EB', statColor: 'text-emerald-600' },
    { titleEn: 'AI Assistant', titlePs: 'د AI مرستیال', titleFa: 'دستیار هوش مصنوعی', descEn: 'Help in Pashto, Dari & English', descPs: 'پښتو، دری او انګلیسي کې مرسته', descFa: 'کمک به پشتو، دری و انگلیسی', statEn: 'Online 24/7', statPs: '۲۴/۷ آنلاین', statFa: '۲۴/۷ آنلاین', icon: '🤖', href: '/ai-assistant', color: '#7C3AED', statColor: 'text-purple-600' },
    { titleEn: 'Document Vault', titlePs: 'د اسنادو خزانه', titleFa: 'خزانه اسناد', descEn: 'Secure encrypted documents', descPs: 'خوندي کوډ شوي اسناد', descFa: 'اسناد رمزگذاری شده امن', statEn: '0 Documents', statPs: '۰ اسناد', statFa: '۰ سند', icon: '📄', href: '/documents', color: '#D97706', statColor: 'text-amber-600' },
    { titleEn: 'Job Portal', titlePs: 'د کار پورټل', titleFa: 'پورتال کار', descEn: 'AI-powered job matching', descPs: 'د AI لخوا د کار سره سمون', descFa: 'تطابق شغلی با هوش مصنوعی', statEn: '24 Matches', statPs: '۲۴ سمون', statFa: '۲۴ تطابق', icon: '💼', href: '/jobs', color: '#007A3D', statColor: 'text-green-600' },
    { titleEn: 'Education', titlePs: 'زده کړه', titleFa: 'آموزش', descEn: 'Scholarships & certificates', descPs: 'بورسیې او سندونه', descFa: 'بورسیه‌ها و گواهینامه‌ها', statEn: '5 Available', statPs: '۵ شتون لري', statFa: '۵ موجود', icon: '🎓', href: '/education', color: '#DC2626', statColor: 'text-red-600' },
    { titleEn: 'Health Records', titlePs: 'روغتیایي ریکارډونه', titleFa: 'سوابق بهداشتی', descEn: 'Vaccinations & medical reports', descPs: 'واکسیناسیون او طبي راپورونه', descFa: 'واکسیناسیون و گزارش‌های پزشکی', statEn: 'Up to date ✓', statPs: 'تازه ✓', statFa: 'به‌روز ✓', icon: '🏥', href: '/health', color: '#0891B2', statColor: 'text-cyan-600' },
]

const quickActions = [
    { icon: '📤', en: 'Upload Document', ps: 'سند پورته کړئ', fa: 'آپلود سند', href: '/documents' },
    { icon: '🤖', en: 'Chat with AI', ps: 'د AI سره خبرې', fa: 'چت با هوش مصنوعی', href: '/ai-assistant' },
    { icon: '🔍', en: 'Find Jobs', ps: 'کار ومومئ', fa: 'جستجوی کار', href: '/jobs' },
    { icon: '💉', en: 'Vaccination Card', ps: 'د واکسین کارت', fa: 'کارت واکسیناسیون', href: '/health' },
]

export default function DashboardPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [user, setUser] = useState<UserProfile | null>(null)
    const [mounted, setMounted] = useState(false)
    const router = useRouter()

    useEffect(() => {
        setMounted(true)
        const profile = getUser()
        if (!profile) {
            router.push('/auth/login')
            return
        }
        setUser(profile)
    }, [router])

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const handleLogout = () => {
        logout()
        router.push('/')
    }

    // Get first name only
    const firstName = user?.fullName?.split(' ')[0] ?? '...'
    const avatarLetter = user?.avatar ?? '?'

    if (!mounted || !user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-500 text-sm">Loading your dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* ── TOP NAV ── */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                            AF
                        </div>
                        <div className="hidden sm:block">
                            <p className="font-black text-gray-900 text-sm leading-tight">Afghan Stack</p>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-tight">
                                {tr('Digital Platform', 'ډیجیټل پلیټفارم', 'پلتفرم دیجیتال')}
                            </p>
                        </div>
                    </Link>

                    {/* Center nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {[
                            { en: 'Dashboard', ps: 'ډشبورډ', fa: 'داشبورد', href: '/dashboard', active: true },
                            { en: 'Identity', ps: 'هویت', fa: 'هویت', href: '/identity' },
                            { en: 'Documents', ps: 'اسناد', fa: 'اسناد', href: '/documents' },
                            { en: 'Jobs', ps: 'کار', fa: 'کار', href: '/jobs' },
                        ].map((item, i) => (
                            <Link key={i} href={item.href}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${item.active ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                    } ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                {tr(item.en, item.ps, item.fa)}
                            </Link>
                        ))}
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-3">
                        {/* Language switcher */}
                        <div className="hidden sm:flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                            {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                                <button key={l} onClick={() => setLang(l)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-green-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                        }`}>
                                    {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                                </button>
                            ))}
                        </div>

                        {/* Notification */}
                        <button className="relative w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
                            <span className="text-base">🔔</span>
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
                        </button>

                        {/* User avatar — shows REAL user name */}
                        <div className="flex items-center gap-2.5 pl-2 border-l border-gray-200">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                {avatarLetter}
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-bold text-gray-900 leading-tight">{user.fullName}</p>
                                <p className="text-[10px] text-gray-400 leading-tight font-mono">{user.id}</p>
                            </div>
                        </div>

                        <button onClick={handleLogout}
                            className="hidden sm:block text-xs text-gray-400 hover:text-red-500 transition-colors font-medium ml-1">
                            {tr('Sign Out', 'وتل', 'خروج')}
                        </button>
                    </div>
                </div>
            </nav>

            {/* ── MAIN ── */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

                {/* ── HERO BANNER ── */}
                <div className="relative rounded-3xl overflow-hidden mb-8 shadow-xl"
                    style={{ background: 'linear-gradient(135deg,#050D1A 0%,#0A1628 50%,#0D2137 100%)' }}>
                    <div className="absolute inset-0 grid-pattern opacity-100" />
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
                        style={{ background: 'radial-gradient(circle,#007A3D,transparent)' }} />

                    <div className="relative p-8 md:p-10">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

                            {/* Welcome text — REAL user name */}
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                                        {tr('Identity Verified', 'هویت تصدیق شوی', 'هویت تأیید شد')}
                                    </span>
                                </div>
                                <h1 className={`text-3xl md:text-4xl font-black text-white mb-2 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                    {tr('Welcome back', 'بیرته ښه راغلاست', 'خوش آمدید')}, {firstName} 👋
                                </h1>
                                <p className="text-white/50 text-sm">
                                    {tr('Your digital identity is active and verified',
                                        'ستاسو ډیجیټل هویت فعال او تصدیق شوی دی',
                                        'هویت دیجیتال شما فعال و تأیید شده است')}
                                </p>

                                {/* ID badge — REAL user data */}
                                <div className="mt-5 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl glass">
                                    <span className="text-xl">🇦🇫</span>
                                    <div>
                                        <p className="text-white/40 text-[10px] uppercase tracking-widest">
                                            {tr('Afghan Stack ID', 'افغان سټیک ID', 'شناسه افغان استک')}
                                        </p>
                                        <p className="text-white font-bold text-sm font-mono">{user.id}</p>
                                    </div>
                                    {user.province && (
                                        <>
                                            <div className="w-px h-8 bg-white/10" />
                                            <div>
                                                <p className="text-white/40 text-[10px]">
                                                    {tr('Province', 'ولایت', 'ولایت')}
                                                </p>
                                                <p className="text-white text-sm font-semibold">{user.province}</p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3 w-full lg:w-auto">
                                {[
                                    { num: '0', label: tr('Documents', 'اسناد', 'اسناد'), icon: '📄', color: 'from-amber-500/20 to-amber-600/10' },
                                    { num: '24', label: tr('Job Matches', 'د کار سمون', 'تطابق'), icon: '💼', color: 'from-green-500/20 to-green-600/10' },
                                    { num: '5', label: tr('Scholarships', 'بورسیې', 'بورسیه'), icon: '🎓', color: 'from-blue-500/20 to-blue-600/10' },
                                ].map((s, i) => (
                                    <div key={i} className={`text-center p-4 rounded-2xl bg-gradient-to-br ${s.color} border border-white/10`}>
                                        <div className="text-2xl mb-1">{s.icon}</div>
                                        <p className="text-2xl font-black text-white">{s.num}</p>
                                        <p className={`text-white/50 text-[11px] mt-0.5 ${lang !== 'en' ? 'font-pashto' : ''}`}>{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── MAIN GRID ── */}
                <div className="grid xl:grid-cols-3 gap-6">

                    {/* Services */}
                    <div className="xl:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className={`text-lg font-black text-gray-900 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                {tr('Your Services', 'ستاسو خدمتونه', 'خدمات شما')}
                            </h2>
                            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full font-medium">6 modules</span>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {modules.map((mod, i) => (
                                <Link key={i} href={mod.href}
                                    className="group bg-white rounded-2xl border border-gray-100 p-6 hover:border-gray-200 hover:shadow-lg transition-all duration-300 block">
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                                            style={{ background: `${mod.color}18` }}>
                                            {mod.icon}
                                        </div>
                                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gray-50 ${mod.statColor}`}>
                                            {tr(mod.statEn, mod.statPs, mod.statFa)}
                                        </span>
                                    </div>
                                    <h3 className={`font-bold text-gray-900 text-base mb-1 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                        {tr(mod.titleEn, mod.titlePs, mod.titleFa)}
                                    </h3>
                                    <p className={`text-gray-500 text-sm mb-4 leading-relaxed ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                        {tr(mod.descEn, mod.descPs, mod.descFa)}
                                    </p>
                                    <div className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                                        style={{ color: mod.color }}>
                                        <span>{tr('Open', 'خلاص کړئ', 'باز کردن')}</span>
                                        <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-5">

                        {/* Digital ID Card — REAL user data */}
                        <div className="relative rounded-2xl overflow-hidden shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#007A3D 0%,#005C2E 100%)' }}>
                            <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
                                style={{ background: 'radial-gradient(circle,white,transparent)', transform: 'translate(30%,-30%)' }} />
                            <div className="relative p-6">
                                <div className="flex justify-between items-start mb-5">
                                    <div>
                                        <p className="text-green-300 text-[9px] uppercase tracking-[0.2em] font-bold">
                                            {tr('Digital ID Card', 'ډیجیټل پیژندپاڼه', 'کارت شناسایی دیجیتال')}
                                        </p>
                                        {/* REAL user full name */}
                                        <p className="text-white font-black text-lg mt-1 leading-tight">{user.fullName}</p>
                                    </div>
                                    <span className="text-2xl">🇦🇫</span>
                                </div>

                                <div className="space-y-1.5 mb-5">
                                    {[
                                        { label: tr('ID', 'ID', 'شناسه'), value: user.id },
                                        { label: tr('Province', 'ولایت', 'ولایت'), value: user.province || tr('Not set', 'ندی ټاکل شوی', 'تنظیم نشده') },
                                        { label: tr('Status', 'حالت', 'وضعیت'), value: '✅ ' + tr('Verified', 'تصدیق شوی', 'تأیید شده') },
                                        { label: tr('Joined', 'یوځای شو', 'پیوستن'), value: user.joinedDate },
                                    ].map((item, i) => (
                                        <div key={i} className="flex justify-between items-center">
                                            <span className="text-green-300/70 text-[11px]">{item.label}</span>
                                            <span className="text-white text-[12px] font-semibold">{item.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link href="/identity"
                                    className="block text-center py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold transition-all border border-white/20">
                                    {tr('View Full Identity →', 'بشپړ هویت وګورئ →', 'مشاهده هویت کامل →')}
                                </Link>
                            </div>
                        </div>

                        {/* Profile Info */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <h3 className={`font-bold text-gray-900 text-sm mb-4 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                {tr('Your Profile', 'ستاسو پروفایل', 'پروفایل شما')}
                            </h3>
                            <div className="space-y-2.5">
                                {[
                                    { label: tr('Name', 'نوم', 'نام'), value: user.fullName, icon: '👤' },
                                    { label: tr('Email', 'بریښنالیک', 'ایمیل'), value: user.email, icon: '📧' },
                                    { label: tr('Phone', 'تلیفون', 'تلفن'), value: user.phone || '—', icon: '📱' },
                                    { label: tr('Province', 'ولایت', 'ولایت'), value: user.province || '—', icon: '📍' },
                                    { label: tr('Tazkira', 'تذکره', 'تذکره'), value: user.tazkira || '—', icon: '🪪' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                                        <span className="text-base w-6 flex-shrink-0">{item.icon}</span>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[10px] text-gray-400 uppercase tracking-wide">{item.label}</p>
                                            <p className="text-sm font-semibold text-gray-900 truncate">{item.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-gray-50">
                                <h3 className={`font-bold text-gray-900 text-sm ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                    {tr('Quick Actions', 'چټک اقدامات', 'اقدامات سریع')}
                                </h3>
                            </div>
                            <div className="p-3 grid grid-cols-2 gap-2">
                                {quickActions.map((a, i) => (
                                    <Link key={i} href={a.href}
                                        className="flex flex-col items-center gap-2 p-3.5 rounded-xl hover:bg-green-50 hover:border-green-200 border border-transparent transition-all group text-center">
                                        <span className="text-2xl group-hover:scale-110 transition-transform">{a.icon}</span>
                                        <span className={`text-xs font-semibold text-gray-600 group-hover:text-green-700 transition-colors leading-tight ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                            {tr(a.en, a.ps, a.fa)}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* AI CTA */}
                        <div className="relative rounded-2xl overflow-hidden p-5"
                            style={{ background: 'linear-gradient(135deg,#4C1D95,#6D28D9)' }}>
                            <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-20"
                                style={{ background: 'radial-gradient(circle,white,transparent)', transform: 'translate(30%,-30%)' }} />
                            <div className="relative">
                                <div className="text-3xl mb-3">🤖</div>
                                <h4 className={`font-black text-white text-sm mb-1 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                    {tr('Chat with AI Assistant', 'د AI مرستیال سره خبرې وکړئ', 'با دستیار هوش مصنوعی چت کنید')}
                                </h4>
                                <p className={`text-purple-200 text-xs mb-4 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                    {tr('Pashto • Dari • English', 'پښتو • دری • انګلیسي', 'پشتو • دری • انگلیسی')}
                                </p>
                                <Link href="/ai-assistant"
                                    className="block text-center py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-bold transition-all border border-white/20">
                                    {tr('Start Now →', 'اوس پیل کړئ →', 'شروع کنید →')}
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
