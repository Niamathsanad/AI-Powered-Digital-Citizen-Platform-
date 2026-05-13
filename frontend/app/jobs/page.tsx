'use client'

import { useState } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'ps' | 'fa'

const allJobs = [
    { id: 1, title: 'Software Engineer', titlePs: 'سافټویر انجینر', titleFa: 'مهندس نرم‌افزار', company: 'Ministry of IT', type: 'Government', location: 'Kabul', salary: '$800–1200/mo', match: 95, icon: '💻', desc: 'Build digital government services using React and Python.' },
    { id: 2, title: 'Data Analyst', titlePs: 'د معلوماتو تحلیلګر', titleFa: 'تحلیلگر داده', company: 'UNDP Afghanistan', type: 'NGO', location: 'Kabul', salary: '$1000–1500/mo', match: 88, icon: '📊', desc: 'Analyze development data to support policy decisions.' },
    { id: 3, title: 'Frontend Developer', titlePs: 'فرنټ اینډ ډیولپر', titleFa: 'توسعه‌دهنده فرانت‌اند', company: 'Afghan Tech Co.', type: 'Private', location: 'Remote', salary: '$600–900/mo', match: 92, icon: '🌐', desc: 'Build modern web applications with Next.js and Tailwind.' },
    { id: 4, title: 'Project Manager', titlePs: 'د پروژې مدیر', titleFa: 'مدیر پروژه', company: 'World Bank', type: 'International', location: 'Kabul', salary: '$1500–2000/mo', match: 75, icon: '📋', desc: 'Lead digital transformation projects across Afghanistan.' },
    { id: 5, title: 'AI Engineer Intern', titlePs: 'د AI انجینر انټرن', titleFa: 'کارآموز مهندس هوش مصنوعی', company: 'Kabul University', type: 'Internship', location: 'Kabul', salary: '$300/mo', match: 98, icon: '🤖', desc: 'Work on NLP models for Pashto and Dari languages.' },
    { id: 6, title: 'Cybersecurity Analyst', titlePs: 'سایبر امنیت تحلیلګر', titleFa: 'تحلیلگر امنیت سایبری', company: 'Ministry of Interior', type: 'Government', location: 'Kabul', salary: '$900–1300/mo', match: 82, icon: '🔐', desc: 'Protect national digital infrastructure from cyber threats.' },
]

const typeColors: Record<string, string> = {
    Government: 'bg-blue-100 text-blue-700',
    NGO: 'bg-green-100 text-green-700',
    Private: 'bg-purple-100 text-purple-700',
    International: 'bg-orange-100 text-orange-700',
    Internship: 'bg-yellow-100 text-yellow-700',
}

export default function JobsPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')
    const [applied, setApplied] = useState<number[]>([])
    const [saved, setSaved] = useState<number[]>([])
    const [expanded, setExpanded] = useState<number | null>(null)
    const [cvText, setCvText] = useState('')
    const [showCVModal, setShowCVModal] = useState(false)
    const [matching, setMatching] = useState(false)
    const [matchDone, setMatchDone] = useState(false)
    const [applyModal, setApplyModal] = useState<number | null>(null)
    const [coverLetter, setCoverLetter] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const filters = ['All', 'Government', 'Private', 'NGO', 'International', 'Internship']

    const filtered = allJobs.filter(j => {
        const matchFilter = filter === 'All' || j.type === filter
        const matchSearch = search === '' ||
            j.title.toLowerCase().includes(search.toLowerCase()) ||
            j.company.toLowerCase().includes(search.toLowerCase())
        return matchFilter && matchSearch
    })

    const handleApply = (jobId: number) => {
        setSubmitting(true)
        setTimeout(() => {
            setApplied(prev => [...prev, jobId])
            setSubmitting(false)
            setApplyModal(null)
            setCoverLetter('')
        }, 1500)
    }

    const runCVMatch = () => {
        setMatching(true)
        setTimeout(() => { setMatching(false); setMatchDone(true) }, 2000)
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* NAV */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">
                            ← {tr('Dashboard', 'ډشبورډ', 'داشبورد')}
                        </Link>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center gap-2">
                            <span className="text-xl">💼</span>
                            <span className="font-bold text-gray-900 text-sm">
                                {tr('Smart Job Portal', 'د کار هوښیار پورټل', 'پورتال هوشمند کار')}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">

                {/* AI CV Match Banner */}
                <div className="relative rounded-3xl overflow-hidden p-7 shadow-lg"
                    style={{ background: 'linear-gradient(135deg,#064E3B,#065F46)' }}>
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="relative flex flex-col md:flex-row items-start md:items-center gap-5">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">🤖</span>
                                <h2 className="text-white font-black text-lg">
                                    {tr('AI Job Matching Active', 'د AI د کار سره سمون فعال', 'تطابق شغلی هوش مصنوعی فعال')}
                                </h2>
                            </div>
                            <p className="text-green-200 text-sm">
                                {tr('Upload your CV and let AI find the best matching jobs for your skills', 'خپل CV پورته کړئ او AI ته اجازه ورکړئ چې ستاسو مهارتونو لپاره غوره کارونه ومومي', 'رزومه خود را آپلود کنید و بگذارید هوش مصنوعی بهترین مشاغل را پیدا کند')}
                            </p>
                        </div>
                        <button onClick={() => setShowCVModal(true)}
                            className="px-6 py-3 bg-white text-green-800 rounded-xl font-bold text-sm hover:bg-green-50 transition-all shadow-md whitespace-nowrap">
                            {tr('Upload CV →', 'CV پورته کړئ →', 'آپلود رزومه →')}
                        </button>
                    </div>
                </div>

                {/* Search + Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                        <input value={search} onChange={e => setSearch(e.target.value)}
                            placeholder={tr('Search jobs, companies...', 'کارونه، شرکتونه وپلټئ...', 'جستجوی مشاغل، شرکت‌ها...')}
                            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm" />
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                        {filters.map(f => (
                            <button key={f} onClick={() => setFilter(f)}
                                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${filter === f ? 'bg-green-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700'
                                    }`}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results count */}
                <p className="text-sm text-gray-500">
                    {filtered.length} {tr('jobs found', 'کارونه وموندل شول', 'شغل یافت شد')}
                    {applied.length > 0 && <span className="ml-2 text-green-600 font-semibold">· {applied.length} {tr('applied', 'غوښتنلیک', 'درخواست')}</span>}
                </p>

                {/* Job cards */}
                <div className="space-y-4">
                    {filtered.map(job => (
                        <div key={job.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
                            <div className="p-6">
                                <div className="flex items-start gap-4">
                                    {/* Icon */}
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-3xl flex-shrink-0">
                                        {job.icon}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-3 flex-wrap">
                                            <div>
                                                <h3 className="font-black text-gray-900 text-base">
                                                    {lang === 'ps' ? job.titlePs : lang === 'fa' ? job.titleFa : job.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm mt-0.5">{job.company}</p>
                                            </div>
                                            {/* AI Match score */}
                                            <div className="text-right flex-shrink-0">
                                                <div className="text-green-600 font-black text-lg">{job.match}%</div>
                                                <div className="w-20 bg-gray-100 rounded-full h-1.5 mt-1">
                                                    <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-1.5 rounded-full transition-all"
                                                        style={{ width: `${job.match}%` }} />
                                                </div>
                                                <p className="text-gray-400 text-[10px] mt-0.5">
                                                    {tr('AI Match', 'AI سمون', 'تطابق AI')}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${typeColors[job.type]}`}>{job.type}</span>
                                            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[11px] font-medium">📍 {job.location}</span>
                                            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[11px] font-medium">💰 {job.salary}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Expanded description */}
                                {expanded === job.id && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <p className="text-sm text-gray-700 leading-relaxed">{job.desc}</p>
                                    </div>
                                )}

                                {/* Action buttons */}
                                <div className="flex gap-2 mt-4 flex-wrap">
                                    {/* Apply */}
                                    <button
                                        onClick={() => applied.includes(job.id) ? null : setApplyModal(job.id)}
                                        disabled={applied.includes(job.id)}
                                        className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${applied.includes(job.id)
                                                ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
                                                : 'text-white hover:opacity-90 hover:shadow-md active:scale-[0.98]'
                                            }`}
                                        style={applied.includes(job.id) ? {} : { background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                        {applied.includes(job.id)
                                            ? tr('✓ Applied', '✓ غوښتنلیک شو', '✓ درخواست داده شد')
                                            : tr('Apply Now', 'اوس غوښتنلیک کړئ', 'همین الان درخواست دهید')}
                                    </button>

                                    {/* Save */}
                                    <button onClick={() => setSaved(prev => prev.includes(job.id) ? prev.filter(id => id !== job.id) : [...prev, job.id])}
                                        className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${saved.includes(job.id) ? 'bg-amber-50 border-amber-300 text-amber-700' : 'border-gray-200 text-gray-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700'
                                            }`}>
                                        {saved.includes(job.id) ? '★' : '☆'}
                                    </button>

                                    {/* Details */}
                                    <button onClick={() => setExpanded(expanded === job.id ? null : job.id)}
                                        className="px-4 py-2.5 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">
                                        {expanded === job.id ? tr('Less', 'لږ', 'کمتر') : tr('Details', 'تفصیلات', 'جزئیات')}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── APPLY MODAL ── */}
            {applyModal !== null && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="text-3xl">{allJobs.find(j => j.id === applyModal)?.icon}</span>
                            <div>
                                <h3 className="font-black text-gray-900 text-lg">
                                    {tr('Apply for Job', 'د کار لپاره غوښتنلیک', 'درخواست شغل')}
                                </h3>
                                <p className="text-gray-500 text-sm">{allJobs.find(j => j.id === applyModal)?.title}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                                <p className="text-green-700 text-sm font-semibold mb-1">✅ {tr('Profile Auto-filled', 'پروفایل اتوماتیک ډک شو', 'پروفایل به صورت خودکار پر شد')}</p>
                                <p className="text-green-600 text-xs">Ahmad Ahmadi · AF-2026-001234 · Kabul</p>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                                    {tr('Cover Letter (Optional)', 'د پوښښ لیک (اختیاري)', 'نامه پوششی (اختیاری)')}
                                </label>
                                <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                                    rows={4}
                                    placeholder={tr('Write a brief cover letter...', 'لنډ پوښښ لیک ولیکئ...', 'یک نامه پوششی کوتاه بنویسید...')}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none" />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button onClick={() => handleApply(applyModal)} disabled={submitting}
                                className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-60"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                {submitting ? tr('Submitting...', 'سپارل کیږي...', 'در حال ارسال...') : tr('Submit Application →', 'غوښتنلیک وسپارئ →', 'ارسال درخواست →')}
                            </button>
                            <button onClick={() => setApplyModal(null)}
                                className="px-5 py-3.5 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all">
                                {tr('Cancel', 'لغوه', 'لغو')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── CV MODAL ── */}
            {showCVModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7">
                        <h3 className="font-black text-gray-900 text-lg mb-5">
                            🤖 {tr('AI CV Matching', 'د AI CV سمون', 'تطابق رزومه با هوش مصنوعی')}
                        </h3>
                        <textarea value={cvText} onChange={e => setCvText(e.target.value)}
                            rows={6}
                            placeholder={tr('Paste your CV text here...', 'دلته خپل CV متن پیسټ کړئ...', 'متن رزومه خود را اینجا جای‌گذاری کنید...')}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none mb-4" />

                        {matchDone && (
                            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                                <p className="text-green-700 font-bold text-sm mb-2">✅ {tr('AI Analysis Complete!', 'د AI تحلیل بشپړ شو!', 'تحلیل هوش مصنوعی کامل شد!')}</p>
                                <p className="text-green-600 text-xs">
                                    {tr('Found 6 matching jobs. Top match: AI Engineer Intern (98%)', '۶ سمون لرونکي کارونه وموندل شول. غوره سمون: AI انجینر انټرن (۹۸٪)', '۶ شغل تطابق یافت شد. بهترین تطابق: کارآموز مهندس هوش مصنوعی (۹۸٪)')}
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button onClick={runCVMatch} disabled={!cvText || matching}
                                className="flex-1 py-3.5 rounded-xl font-bold text-sm text-white transition-all disabled:opacity-50"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                {matching ? tr('Analyzing...', 'تحلیل کیږي...', 'در حال تحلیل...') : tr('Find Matching Jobs →', 'سمون لرونکي کارونه ومومئ →', 'یافتن مشاغل تطابق →')}
                            </button>
                            <button onClick={() => { setShowCVModal(false); setMatchDone(false) }}
                                className="px-5 py-3.5 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all">
                                {tr('Close', 'بند کړئ', 'بستن')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
