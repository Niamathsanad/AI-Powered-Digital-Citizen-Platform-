'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'ps' | 'fa'

const vaccinations = [
    { id: 1, name: 'COVID-19 (Dose 1)', namePs: 'کووید-۱۹ (لومړۍ ډوز)', nameFa: 'کووید-۱۹ (دوز اول)', date: '2023-01-15', provider: 'Kabul Health Center', status: 'done', lot: 'LOT-2023-001' },
    { id: 2, name: 'COVID-19 (Dose 2)', namePs: 'کووید-۱۹ (دویمه ډوز)', nameFa: 'کووید-۱۹ (دوز دوم)', date: '2023-02-15', provider: 'Kabul Health Center', status: 'done', lot: 'LOT-2023-002' },
    { id: 3, name: 'Influenza', namePs: 'انفلوانزا', nameFa: 'آنفلوانزا', date: '2025-10-01', provider: 'City Hospital', status: 'done', lot: 'LOT-2025-045' },
    { id: 4, name: 'Hepatitis B', namePs: 'هیپاتیتس B', nameFa: 'هپاتیت B', date: '2026-06-01', provider: 'Scheduled', status: 'upcoming', lot: '' },
]

const records = [
    { id: 1, title: 'Annual Checkup', titlePs: 'کلنی معاینه', titleFa: 'معاینه سالانه', date: '2026-03-10', doctor: 'Dr. Ahmad Karimi', type: 'General', icon: '🩺', notes: 'All vitals normal. Blood pressure 120/80. Weight 72kg.' },
    { id: 2, title: 'Blood Test', titlePs: 'د وینې ازموینه', titleFa: 'آزمایش خون', date: '2026-03-10', doctor: 'Lab Report', type: 'Lab', icon: '🧪', notes: 'Hemoglobin: 14.2 g/dL. Blood sugar: 95 mg/dL. All normal.' },
    { id: 3, title: 'Eye Examination', titlePs: 'د سترګو معاینه', titleFa: 'معاینه چشم', date: '2025-11-20', doctor: 'Dr. Sara Noori', type: 'Specialist', icon: '👁️', notes: 'Vision: 20/20. No issues detected.' },
]

export default function HealthPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [tab, setTab] = useState<'vaccinations' | 'records' | 'card'>('vaccinations')
    const [downloading, setDownloading] = useState(false)
    const [addingVax, setAddingVax] = useState(false)
    const [newVax, setNewVax] = useState({ name: '', date: '', provider: '' })
    const [vaxList, setVaxList] = useState(vaccinations)
    const [expandedRecord, setExpandedRecord] = useState<number | null>(null)
    const cardRef = useRef<HTMLDivElement>(null)

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    /* ── Download vaccination card as PNG ── */
    const downloadCard = async () => {
        setDownloading(true)
        try {
            const html2canvas = (await import('html2canvas')).default
            if (!cardRef.current) return
            const canvas = await html2canvas(cardRef.current, { scale: 3, backgroundColor: null })
            const link = document.createElement('a')
            link.download = 'Afghan-Stack-Vaccination-Card.png'
            link.href = canvas.toDataURL('image/png')
            link.click()
        } catch {
            alert('Download failed. Please try again.')
        } finally {
            setDownloading(false)
        }
    }

    /* ── Download health record as text ── */
    const downloadRecord = (rec: typeof records[0]) => {
        const content = `Afghan Stack — Health Record\n${'─'.repeat(40)}\nPatient: Ahmad Ahmadi\nID: AF-2026-001234\n\nRecord: ${rec.title}\nDate: ${rec.date}\nDoctor: ${rec.doctor}\nType: ${rec.type}\n\nNotes:\n${rec.notes}\n\n${'─'.repeat(40)}\nAfghan Stack Digital Health Platform`
        const blob = new Blob([content], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `Health-Record-${rec.title.replace(/\s+/g, '-')}.txt`
        a.click()
        URL.revokeObjectURL(url)
    }

    /* ── Add vaccination ── */
    const addVaccination = () => {
        if (!newVax.name || !newVax.date) return
        setVaxList(prev => [...prev, {
            id: Date.now(), name: newVax.name, namePs: newVax.name, nameFa: newVax.name,
            date: newVax.date, provider: newVax.provider || 'Self-reported',
            status: 'done', lot: 'SELF-REPORTED',
        }])
        setNewVax({ name: '', date: '', provider: '' })
        setAddingVax(false)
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
                            <span className="text-xl">🏥</span>
                            <span className="font-bold text-gray-900 text-sm">
                                {tr('Health Records', 'روغتیایي ریکارډونه', 'سوابق بهداشتی')}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-red-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

                {/* Health summary banner */}
                <div className="relative rounded-3xl overflow-hidden shadow-lg p-7"
                    style={{ background: 'linear-gradient(135deg,#0F172A,#1E293B)' }}>
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">
                                    {tr('Health Status: Good', 'روغتیا حالت: ښه', 'وضعیت سلامت: خوب')}
                                </span>
                            </div>
                            <h1 className="text-2xl font-black text-white mb-1">Ahmad Ahmadi</h1>
                            <p className="text-white/50 text-sm">
                                {tr('All vaccinations up to date', 'ټول واکسیناسیونونه تازه دي', 'همه واکسیناسیون‌ها به‌روز است')}
                            </p>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { num: vaxList.filter(v => v.status === 'done').length, label: tr('Vaccines', 'واکسینونه', 'واکسن‌ها'), icon: '💉' },
                                { num: records.length, label: tr('Records', 'ریکارډونه', 'سوابق'), icon: '📋' },
                                { num: vaxList.filter(v => v.status === 'upcoming').length, label: tr('Upcoming', 'راتلونکي', 'آینده'), icon: '📅' },
                            ].map((s, i) => (
                                <div key={i} className="text-center p-3 rounded-2xl bg-white/10 border border-white/10">
                                    <div className="text-xl mb-1">{s.icon}</div>
                                    <p className="text-xl font-black text-white">{s.num}</p>
                                    <p className="text-white/50 text-[10px] mt-0.5">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1.5 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5">
                    {([
                        { key: 'vaccinations', en: '💉 Vaccinations', ps: '💉 واکسیناسیون', fa: '💉 واکسیناسیون' },
                        { key: 'records', en: '📋 Medical Records', ps: '📋 طبي ریکارډونه', fa: '📋 سوابق پزشکی' },
                        { key: 'card', en: '🪪 Digital Card', ps: '🪪 ډیجیټل کارت', fa: '🪪 کارت دیجیتال' },
                    ] as const).map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === t.key ? 'bg-red-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'
                                }`}>
                            {lang === 'ps' ? t.ps : lang === 'fa' ? t.fa : t.en}
                        </button>
                    ))}
                </div>

                {/* ── VACCINATIONS TAB ── */}
                {tab === 'vaccinations' && (
                    <div className="space-y-4">
                        {vaxList.map(v => (
                            <div key={v.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-all">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${v.status === 'done' ? 'bg-green-50' : 'bg-blue-50'}`}>
                                    💉
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900 text-sm">
                                        {lang === 'ps' ? v.namePs : lang === 'fa' ? v.nameFa : v.name}
                                    </h4>
                                    <p className="text-gray-500 text-xs mt-0.5">{v.provider} · {v.date}</p>
                                    {v.lot && <p className="text-gray-400 text-[10px] mt-0.5 font-mono">{v.lot}</p>}
                                </div>
                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${v.status === 'done' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                    {v.status === 'done'
                                        ? tr('✓ Done', '✓ بشپړ', '✓ انجام شد')
                                        : tr('📅 Upcoming', '📅 راتلونکی', '📅 آینده')}
                                </span>
                            </div>
                        ))}

                        {/* Add vaccination */}
                        {addingVax ? (
                            <div className="bg-white rounded-2xl border border-green-200 shadow-sm p-5 space-y-3">
                                <h4 className="font-bold text-gray-900 text-sm">
                                    {tr('Add Vaccination Record', 'د واکسین ریکارډ اضافه کړئ', 'افزودن سابقه واکسیناسیون')}
                                </h4>
                                <input value={newVax.name} onChange={e => setNewVax({ ...newVax, name: e.target.value })}
                                    placeholder={tr('Vaccine name', 'د واکسین نوم', 'نام واکسن')}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
                                <input type="date" value={newVax.date} onChange={e => setNewVax({ ...newVax, date: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
                                <input value={newVax.provider} onChange={e => setNewVax({ ...newVax, provider: e.target.value })}
                                    placeholder={tr('Healthcare provider', 'روغتیایي چمتو کوونکی', 'ارائه‌دهنده مراقبت بهداشتی')}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
                                <div className="flex gap-2">
                                    <button onClick={addVaccination}
                                        className="flex-1 py-3 rounded-xl font-bold text-sm text-white"
                                        style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                        {tr('Save', 'خوندي کړئ', 'ذخیره')}
                                    </button>
                                    <button onClick={() => setAddingVax(false)}
                                        className="flex-1 py-3 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50">
                                        {tr('Cancel', 'لغوه کړئ', 'لغو')}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <button onClick={() => setAddingVax(true)}
                                className="w-full py-4 rounded-2xl border-2 border-dashed border-red-200 text-red-600 font-bold text-sm hover:bg-red-50 transition-all">
                                + {tr('Add Vaccination Record', 'د واکسین ریکارډ اضافه کړئ', 'افزودن سابقه واکسیناسیون')}
                            </button>
                        )}
                    </div>
                )}

                {/* ── RECORDS TAB ── */}
                {tab === 'records' && (
                    <div className="space-y-4">
                        {records.map(rec => (
                            <div key={rec.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                                <div className="p-5 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl flex-shrink-0">
                                        {rec.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-gray-900 text-sm">
                                            {lang === 'ps' ? rec.titlePs : lang === 'fa' ? rec.titleFa : rec.title}
                                        </h4>
                                        <p className="text-gray-500 text-xs mt-0.5">{rec.doctor} · {rec.date}</p>
                                    </div>
                                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{rec.type}</span>
                                    <div className="flex gap-2">
                                        <button onClick={() => setExpandedRecord(expandedRecord === rec.id ? null : rec.id)}
                                            className="w-9 h-9 rounded-xl bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-600 transition-colors text-sm">
                                            👁️
                                        </button>
                                        <button onClick={() => downloadRecord(rec)}
                                            className="w-9 h-9 rounded-xl bg-green-50 hover:bg-green-100 flex items-center justify-center text-green-600 transition-colors text-sm">
                                            ⬇️
                                        </button>
                                    </div>
                                </div>
                                {expandedRecord === rec.id && (
                                    <div className="border-t border-gray-50 p-5 bg-gray-50/50">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                                            {tr('Doctor\'s Notes', 'د ډاکتر یادداشتونه', 'یادداشت‌های پزشک')}
                                        </p>
                                        <p className="text-sm text-gray-700 leading-relaxed bg-white p-4 rounded-xl border border-gray-100">
                                            {rec.notes}
                                        </p>
                                        <button onClick={() => downloadRecord(rec)}
                                            className="mt-3 w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                            ⬇️ {tr('Download Record', 'ریکارډ ډاونلوډ کړئ', 'دانلود سابقه')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* ── DIGITAL CARD TAB ── */}
                {tab === 'card' && (
                    <div className="space-y-5">
                        {/* The card (capturable) */}
                        <div ref={cardRef}
                            className="relative rounded-3xl overflow-hidden shadow-2xl"
                            style={{ background: 'linear-gradient(135deg,#B91C1C 0%,#7F1D1D 100%)' }}>
                            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10"
                                style={{ background: 'radial-gradient(circle,white,transparent)' }} />
                            <div className="px-7 pt-6 pb-4 border-b border-white/10">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-red-300 text-[9px] uppercase tracking-[0.25em] font-bold">
                                            {tr('Afghan Stack — Digital Vaccination Card', 'افغان سټیک — ډیجیټل واکسین کارت', 'افغان استک — کارت واکسیناسیون دیجیتال')}
                                        </p>
                                        <p className="text-white font-black text-xl mt-0.5">Ahmad Ahmadi</p>
                                    </div>
                                    <span className="text-4xl">🇦🇫</span>
                                </div>
                            </div>
                            <div className="px-7 py-5">
                                <div className="grid grid-cols-2 gap-2 mb-5">
                                    {[
                                        { label: tr('Date of Birth', 'د زیږون نیټه', 'تاریخ تولد'), value: '01/01/1990' },
                                        { label: tr('ID Number', 'د ID شمیره', 'شماره شناسه'), value: 'AF-2026-001234' },
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <p className="text-red-300/60 text-[9px] uppercase tracking-wider">{item.label}</p>
                                            <p className="text-white text-sm font-bold">{item.value}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-2">
                                    {vaxList.filter(v => v.status === 'done').map((v, i) => (
                                        <div key={i} className="flex justify-between items-center bg-white/10 rounded-xl px-4 py-2.5 border border-white/10">
                                            <div className="flex items-center gap-2">
                                                <span className="text-green-400 text-sm">✓</span>
                                                <span className="text-white text-sm font-medium">
                                                    {lang === 'ps' ? v.namePs : lang === 'fa' ? v.nameFa : v.name}
                                                </span>
                                            </div>
                                            <span className="text-red-200/70 text-xs">{v.date}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="px-7 py-4 bg-black/20 flex items-center justify-between">
                                <div>
                                    <p className="text-red-300/60 text-[9px] uppercase tracking-wider">
                                        {tr('Issued by', 'صادر کوونکی', 'صادر شده توسط')}
                                    </p>
                                    <p className="text-white text-sm font-bold">Afghan Stack Health Platform</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-red-300/60 text-[9px] uppercase tracking-wider">
                                        {tr('Issued', 'صادر شوی', 'صادر شده')}
                                    </p>
                                    <p className="text-white text-sm font-bold">May 9, 2026</p>
                                </div>
                            </div>
                        </div>

                        {/* Download button */}
                        <button onClick={downloadCard} disabled={downloading}
                            className="w-full py-4 rounded-2xl font-black text-base text-white transition-all hover:opacity-90 hover:shadow-xl active:scale-[0.98] disabled:opacity-60"
                            style={{ background: 'linear-gradient(135deg,#B91C1C,#991B1B)' }}>
                            {downloading
                                ? tr('⏳ Downloading...', '⏳ ډاونلوډ کیږي...', '⏳ در حال دانلود...')
                                : tr('📥 Download Vaccination Card', '📥 د واکسین کارت ډاونلوډ کړئ', '📥 دانلود کارت واکسیناسیون')}
                        </button>

                        <button onClick={() => {
                            const content = `Afghan Stack — Vaccination Card\n${'─'.repeat(40)}\nPatient: Ahmad Ahmadi\nID: AF-2026-001234\nDOB: 01/01/1990\n\nVaccinations:\n${vaxList.filter(v => v.status === 'done').map(v => `• ${v.name} — ${v.date} (${v.provider})`).join('\n')}\n\n${'─'.repeat(40)}\nIssued by Afghan Stack Health Platform\nMay 9, 2026`
                            const blob = new Blob([content], { type: 'text/plain' })
                            const url = URL.createObjectURL(blob)
                            const a = document.createElement('a')
                            a.href = url; a.download = 'Vaccination-Card.txt'; a.click()
                            URL.revokeObjectURL(url)
                        }}
                            className="w-full py-3.5 rounded-2xl font-bold text-sm text-gray-700 border-2 border-gray-200 hover:border-red-300 hover:bg-red-50 hover:text-red-700 transition-all">
                            📄 {tr('Download as Text', 'د متن په توګه ډاونلوډ کړئ', 'دانلود به صورت متن')}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
