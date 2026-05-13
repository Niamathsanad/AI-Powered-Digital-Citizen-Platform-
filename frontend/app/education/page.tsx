'use client'

import { useState } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'ps' | 'fa'

const scholarships = [
    { id: 1, name: 'Kabul University Merit Scholarship', namePs: 'د کابل پوهنتون د لیاقت بورس', nameFa: 'بورسیه شایستگی دانشگاه کابل', amount: '$2,000/year', deadline: 'June 30, 2026', field: 'All Fields', fieldPs: 'ټول برخې', fieldFa: 'همه رشته‌ها', icon: '🏛️', color: 'from-blue-500 to-blue-700' },
    { id: 2, name: 'Government STEM Scholarship', namePs: 'د حکومت STEM بورس', nameFa: 'بورسیه STEM دولتی', amount: '$3,000/year', deadline: 'July 15, 2026', field: 'Science & Tech', fieldPs: 'ساینس او ټیکنالوژي', fieldFa: 'علوم و فناوری', icon: '🔬', color: 'from-green-500 to-green-700' },
    { id: 3, name: 'Women in Tech Grant', namePs: 'د ټیکنالوژۍ کې د ښځو ګرانټ', nameFa: 'کمک هزینه زنان در فناوری', amount: '$1,500/year', deadline: 'Aug 1, 2026', field: 'Technology', fieldPs: 'ټیکنالوژي', fieldFa: 'فناوری', icon: '👩‍💻', color: 'from-purple-500 to-purple-700' },
    { id: 4, name: 'International Exchange Program', namePs: 'نړیوال تبادله پروګرام', nameFa: 'برنامه تبادله بین‌المللی', amount: 'Full Scholarship', deadline: 'May 31, 2026', field: 'All Fields', fieldPs: 'ټول برخې', fieldFa: 'همه رشته‌ها', icon: '🌍', color: 'from-orange-500 to-orange-700' },
]

const courses = [
    { id: 1, name: 'Python Programming', namePs: 'پایتون پروګرامینګ', nameFa: 'برنامه‌نویسی پایتون', provider: 'Afghan Tech Academy', duration: '3 months', level: 'Beginner', icon: '🐍', enrolled: 1240 },
    { id: 2, name: 'Web Development', namePs: 'ویب پراختیا', nameFa: 'توسعه وب', provider: 'Online Academy', duration: '4 months', level: 'Intermediate', icon: '🌐', enrolled: 890 },
    { id: 3, name: 'Data Science', namePs: 'د معلوماتو ساینس', nameFa: 'علم داده', provider: 'Kabul University', duration: '6 months', level: 'Advanced', icon: '📊', enrolled: 560 },
    { id: 4, name: 'English Language', namePs: 'انګلیسي ژبه', nameFa: 'زبان انگلیسی', provider: 'Language Center', duration: '2 months', level: 'All Levels', icon: '🗣️', enrolled: 2100 },
    { id: 5, name: 'AI & Machine Learning', namePs: 'AI او ماشین زده کړه', nameFa: 'هوش مصنوعی و یادگیری ماشین', provider: 'Afghan AI Lab', duration: '5 months', level: 'Advanced', icon: '🤖', enrolled: 340 },
    { id: 6, name: 'Cybersecurity', namePs: 'سایبر امنیت', nameFa: 'امنیت سایبری', provider: 'Tech Institute', duration: '3 months', level: 'Intermediate', icon: '🔐', enrolled: 420 },
]

const myRecords = [
    { degree: 'Bachelor of Computer Science', degreePs: 'د کمپیوټر ساینس لیسانس', degreeFa: 'لیسانس علوم کامپیوتر', school: 'Kabul University', year: '2019', gpa: '3.8/4.0', verified: true },
    { degree: 'High School Diploma', degreePs: 'د لیسې ډیپلوم', degreeFa: 'دیپلم دبیرستان', school: 'Kabul High School', year: '2015', gpa: '92%', verified: true },
]

const levelColors: Record<string, string> = {
    Beginner: 'bg-green-100 text-green-700',
    Intermediate: 'bg-blue-100 text-blue-700',
    Advanced: 'bg-purple-100 text-purple-700',
    'All Levels': 'bg-gray-100 text-gray-700',
}

export default function EducationPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [tab, setTab] = useState<'scholarships' | 'courses' | 'records'>('scholarships')
    const [applied, setApplied] = useState<number[]>([])
    const [enrolled, setEnrolled] = useState<number[]>([])
    const [applyModal, setApplyModal] = useState<number | null>(null)
    const [submitting, setSubmitting] = useState(false)
    const [addRecord, setAddRecord] = useState(false)
    const [newRecord, setNewRecord] = useState({ degree: '', school: '', year: '', gpa: '' })
    const [records, setRecords] = useState(myRecords)

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const handleApply = (id: number) => {
        setSubmitting(true)
        setTimeout(() => {
            setApplied(prev => [...prev, id])
            setSubmitting(false)
            setApplyModal(null)
        }, 1500)
    }

    const handleEnroll = (id: number) => {
        setEnrolled(prev => prev.includes(id) ? prev : [...prev, id])
    }

    const handleAddRecord = () => {
        if (!newRecord.degree || !newRecord.school) return
        setRecords(prev => [...prev, { ...newRecord, verified: false }])
        setNewRecord({ degree: '', school: '', year: '', gpa: '' })
        setAddRecord(false)
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* NAV */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">
                            ← {tr('Dashboard', 'ډشبورډ', 'داشبورد')}
                        </Link>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center gap-2">
                            <span className="text-xl">🎓</span>
                            <span className="font-bold text-gray-900 text-sm">
                                {tr('Education Portal', 'د زده کړې پورټل', 'پورتال آموزش')}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-orange-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

                {/* Hero Banner */}
                <div className="relative rounded-3xl overflow-hidden shadow-lg p-7"
                    style={{ background: 'linear-gradient(135deg,#431407,#7C2D12,#9A3412)' }}>
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                                <span className="text-orange-300 text-xs font-bold uppercase tracking-widest">
                                    {tr('Afghan Stack Education', 'افغان سټیک زده کړه', 'آموزش افغان استک')}
                                </span>
                            </div>
                            <h1 className="text-2xl font-black text-white mb-1">
                                {tr('Education & Scholarships', 'زده کړه او بورسیې', 'آموزش و بورسیه‌ها')}
                            </h1>
                            <p className="text-orange-200 text-sm">
                                {tr('Access scholarships, courses, and AI tutoring in Pashto, Dari & English',
                                    'پښتو، دری او انګلیسي کې بورسیو، کورسونو او AI ښوونې ته لاسرسی',
                                    'دسترسی به بورسیه‌ها، دوره‌ها و آموزش هوش مصنوعی به پشتو، دری و انگلیسی')}
                            </p>
                        </div>
                        <Link href="/ai-assistant"
                            className="flex items-center gap-2 px-5 py-3 bg-white text-orange-800 rounded-xl font-bold text-sm hover:bg-orange-50 transition-all shadow-md whitespace-nowrap">
                            🤖 {tr('AI Tutor →', 'AI ښوونکی →', 'معلم هوش مصنوعی →')}
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="relative grid grid-cols-3 gap-3 mt-6">
                        {[
                            { num: '4', label: tr('Scholarships', 'بورسیې', 'بورسیه‌ها'), icon: '🏆' },
                            { num: '6', label: tr('Courses', 'کورسونه', 'دوره‌ها'), icon: '📚' },
                            { num: '2', label: tr('My Records', 'زما ریکارډونه', 'سوابق من'), icon: '📋' },
                        ].map((s, i) => (
                            <div key={i} className="text-center p-3 rounded-2xl bg-white/10 border border-white/10">
                                <div className="text-xl mb-1">{s.icon}</div>
                                <p className="text-xl font-black text-white">{s.num}</p>
                                <p className="text-orange-200/70 text-[10px] mt-0.5">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1.5 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5">
                    {([
                        { key: 'scholarships', en: '🏆 Scholarships', ps: '🏆 بورسیې', fa: '🏆 بورسیه‌ها' },
                        { key: 'courses', en: '📚 Courses', ps: '📚 کورسونه', fa: '📚 دوره‌ها' },
                        { key: 'records', en: '📋 My Records', ps: '📋 زما ریکارډونه', fa: '📋 سوابق من' },
                    ] as const).map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === t.key ? 'bg-orange-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'
                                }`}>
                            {lang === 'ps' ? t.ps : lang === 'fa' ? t.fa : t.en}
                        </button>
                    ))}
                </div>

                {/* ── SCHOLARSHIPS ── */}
                {tab === 'scholarships' && (
                    <div className="space-y-4">
                        {scholarships.map(s => (
                            <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
                                <div className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}>
                                            {s.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between gap-3 flex-wrap">
                                                <div>
                                                    <h3 className="font-black text-gray-900 text-base">
                                                        {lang === 'ps' ? s.namePs : lang === 'fa' ? s.nameFa : s.name}
                                                    </h3>
                                                    <p className="text-gray-500 text-sm mt-0.5">
                                                        {tr('Field', 'برخه', 'رشته')}: {lang === 'ps' ? s.fieldPs : lang === 'fa' ? s.fieldFa : s.field}
                                                    </p>
                                                </div>
                                                <span className="text-green-600 font-black text-lg">{s.amount}</span>
                                            </div>
                                            <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                                                <span className="flex items-center gap-1.5 text-red-500 text-sm font-medium">
                                                    ⏰ {tr('Deadline', 'وروستۍ نیټه', 'مهلت')}: {s.deadline}
                                                </span>
                                                <button
                                                    onClick={() => applied.includes(s.id) ? null : setApplyModal(s.id)}
                                                    disabled={applied.includes(s.id)}
                                                    className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${applied.includes(s.id)
                                                            ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
                                                            : 'text-white hover:opacity-90 hover:shadow-md active:scale-[0.98]'
                                                        }`}
                                                    style={applied.includes(s.id) ? {} : { background: 'linear-gradient(135deg,#EA580C,#C2410C)' }}>
                                                    {applied.includes(s.id)
                                                        ? tr('✓ Applied', '✓ غوښتنلیک شو', '✓ درخواست داده شد')
                                                        : tr('Apply Now', 'اوس غوښتنلیک کړئ', 'همین الان درخواست دهید')}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── COURSES ── */}
                {tab === 'courses' && (
                    <div className="grid sm:grid-cols-2 gap-4">
                        {courses.map(c => (
                            <div key={c.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6 group">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                        {c.icon}
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${levelColors[c.level]}`}>
                                        {c.level}
                                    </span>
                                </div>
                                <h3 className="font-black text-gray-900 text-base mb-1">
                                    {lang === 'ps' ? c.namePs : lang === 'fa' ? c.nameFa : c.name}
                                </h3>
                                <p className="text-gray-500 text-sm mb-1">🏫 {c.provider}</p>
                                <p className="text-gray-400 text-xs mb-4">⏱️ {c.duration} · 👥 {c.enrolled.toLocaleString()} {tr('enrolled', 'ثبت نام شوي', 'ثبت‌نام شده')}</p>
                                <button
                                    onClick={() => handleEnroll(c.id)}
                                    className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all ${enrolled.includes(c.id)
                                            ? 'bg-green-50 text-green-700 border border-green-200'
                                            : 'text-white hover:opacity-90 hover:shadow-md'
                                        }`}
                                    style={enrolled.includes(c.id) ? {} : { background: 'linear-gradient(135deg,#EA580C,#C2410C)' }}>
                                    {enrolled.includes(c.id)
                                        ? tr('✓ Enrolled', '✓ ثبت نام شو', '✓ ثبت‌نام شد')
                                        : tr('Enroll Free', 'وړیا ثبت نام کړئ', 'ثبت‌نام رایگان')}
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── MY RECORDS ── */}
                {tab === 'records' && (
                    <div className="space-y-4">
                        {records.map((r, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-4 hover:shadow-md transition-all">
                                <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-3xl flex-shrink-0">🎓</div>
                                <div className="flex-1">
                                    <h4 className="font-black text-gray-900 text-base">
                                        {lang === 'ps' ? (r as any).degreePs ?? r.degree : lang === 'fa' ? (r as any).degreeFa ?? r.degree : r.degree}
                                    </h4>
                                    <p className="text-gray-500 text-sm mt-0.5">{r.school} · {r.year}</p>
                                    {r.gpa && <p className="text-gray-400 text-xs mt-0.5">GPA: {r.gpa}</p>}
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${r.verified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {r.verified ? tr('✓ Verified', '✓ تصدیق شوی', '✓ تأیید شده') : tr('⏳ Pending', '⏳ پاتې', '⏳ در انتظار')}
                                    </span>
                                    <button
                                        onClick={() => {
                                            const content = `Afghan Stack — Education Record\n${'─'.repeat(40)}\nStudent: Ahmad Ahmadi\nDegree: ${r.degree}\nSchool: ${r.school}\nYear: ${r.year}\nGPA: ${r.gpa}\nStatus: ${r.verified ? 'Verified' : 'Pending'}`
                                            const blob = new Blob([content], { type: 'text/plain' })
                                            const url = URL.createObjectURL(blob)
                                            const a = document.createElement('a')
                                            a.href = url; a.download = `${r.degree.replace(/\s+/g, '-')}.txt`; a.click()
                                            URL.revokeObjectURL(url)
                                        }}
                                        className="text-xs text-blue-600 hover:underline font-medium">
                                        ⬇️ {tr('Download', 'ډاونلوډ', 'دانلود')}
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Add record form */}
                        {addRecord ? (
                            <div className="bg-white rounded-2xl border border-orange-200 shadow-sm p-6 space-y-3">
                                <h4 className="font-bold text-gray-900 text-sm">
                                    {tr('Add Education Record', 'د زده کړې ریکارډ اضافه کړئ', 'افزودن سابقه تحصیلی')}
                                </h4>
                                {[
                                    { key: 'degree', placeholder: tr('Degree / Certificate', 'سند / ډیپلوم', 'مدرک / گواهینامه') },
                                    { key: 'school', placeholder: tr('School / University', 'ښوونځی / پوهنتون', 'مدرسه / دانشگاه') },
                                    { key: 'year', placeholder: tr('Year', 'کال', 'سال') },
                                    { key: 'gpa', placeholder: tr('GPA / Grade', 'GPA / نمره', 'GPA / نمره') },
                                ].map(f => (
                                    <input key={f.key}
                                        value={(newRecord as any)[f.key]}
                                        onChange={e => setNewRecord(prev => ({ ...prev, [f.key]: e.target.value }))}
                                        placeholder={f.placeholder}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
                                ))}
                                <div className="flex gap-2">
                                    <button onClick={handleAddRecord}
                                        className="flex-1 py-3 rounded-xl font-bold text-sm text-white"
                                        style={{ background: 'linear-gradient(135deg,#EA580C,#C2410C)' }}>
                                        {tr('Save', 'خوندي کړئ', 'ذخیره')}
                                    </button>
                                    <button onClick={() => setAddRecord(false)}
                                        className="flex-1 py-3 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50">
                                        {tr('Cancel', 'لغوه', 'لغو')}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button onClick={() => setAddRecord(true)}
                                className="w-full py-4 rounded-2xl border-2 border-dashed border-orange-200 text-orange-600 font-bold text-sm hover:bg-orange-50 transition-all">
                                + {tr('Add Education Record', 'د زده کړې ریکارډ اضافه کړئ', 'افزودن سابقه تحصیلی')}
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Apply Modal */}
            {applyModal !== null && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7">
                        <div className="text-4xl mb-3">{scholarships.find(s => s.id === applyModal)?.icon}</div>
                        <h3 className="font-black text-gray-900 text-xl mb-1">
                            {tr('Apply for Scholarship', 'د بورس لپاره غوښتنلیک', 'درخواست بورسیه')}
                        </h3>
                        <p className="text-gray-500 text-sm mb-5">
                            {lang === 'ps' ? scholarships.find(s => s.id === applyModal)?.namePs : lang === 'fa' ? scholarships.find(s => s.id === applyModal)?.nameFa : scholarships.find(s => s.id === applyModal)?.name}
                        </p>
                        <div className="p-4 bg-green-50 border border-green-100 rounded-xl mb-5">
                            <p className="text-green-700 text-sm font-semibold">✅ {tr('Profile Auto-filled', 'پروفایل اتوماتیک ډک شو', 'پروفایل به صورت خودکار پر شد')}</p>
                            <p className="text-green-600 text-xs mt-1">Ahmad Ahmadi · Kabul University · GPA 3.8</p>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => handleApply(applyModal!)} disabled={submitting}
                                className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white disabled:opacity-60"
                                style={{ background: 'linear-gradient(135deg,#EA580C,#C2410C)' }}>
                                {submitting ? tr('Submitting...', 'سپارل کیږي...', 'در حال ارسال...') : tr('Submit Application →', 'غوښتنلیک وسپارئ →', 'ارسال درخواست →')}
                            </button>
                            <button onClick={() => setApplyModal(null)}
                                className="px-5 py-3.5 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50">
                                {tr('Cancel', 'لغوه', 'لغو')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
