'use client'

import { useState } from 'react'
import type { Lang } from '@/types'

interface Province {
    en: string
    ps: string
    fa: string
    region: string
}

const ALL_PROVINCES: Province[] = [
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

const REGION_COLORS: Record<string, string> = {
    'Central': 'bg-blue-100 text-blue-800 border-blue-200',
    'North': 'bg-green-100 text-green-800 border-green-200',
    'North-East': 'bg-teal-100 text-teal-800 border-teal-200',
    'North-West': 'bg-cyan-100 text-cyan-800 border-cyan-200',
    'South': 'bg-red-100 text-red-800 border-red-200',
    'South-East': 'bg-orange-100 text-orange-800 border-orange-200',
    'South-West': 'bg-amber-100 text-amber-800 border-amber-200',
    'East': 'bg-purple-100 text-purple-800 border-purple-200',
    'West': 'bg-pink-100 text-pink-800 border-pink-200',
    'Central-West': 'bg-indigo-100 text-indigo-800 border-indigo-200',
}

interface ProvinceSelectorProps {
    value: string
    onChange: (province: string) => void
    lang?: Lang
    error?: string
    required?: boolean
}

export function ProvinceSelector({
    value, onChange, lang = 'en', error, required
}: ProvinceSelectorProps) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const getLabel = (p: Province) =>
        lang === 'ps' ? `${p.ps} — ${p.en}` :
            lang === 'fa' ? `${p.fa} — ${p.en}` :
                `${p.en}`

    const filtered = ALL_PROVINCES.filter(p =>
        p.en.toLowerCase().includes(search.toLowerCase()) ||
        p.ps.includes(search) ||
        p.fa.includes(search) ||
        p.region.toLowerCase().includes(search.toLowerCase())
    )

    const selected = ALL_PROVINCES.find(p => p.en === value)

    return (
        <div className="relative">
            <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                {tr('Province', 'ولایت', 'ولایت')} {required && <span className="text-red-500">*</span>}
                <span className="ml-2 text-gray-400 font-normal normal-case">
                    ({tr('34 provinces', '۳۴ ولایتونه', '۳۴ ولایت')})
                </span>
            </label>

            {/* Trigger button */}
            <button type="button" onClick={() => setOpen(!open)}
                className={`w-full px-4 py-3 border rounded-xl text-sm text-left flex items-center justify-between transition-all focus:outline-none focus:ring-2 focus:ring-green-500 ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'
                    }`}>
                <span className={selected ? 'text-gray-900 font-medium' : 'text-gray-400'}>
                    {selected
                        ? (lang === 'ps' ? `${selected.ps} — ${selected.en}` : lang === 'fa' ? `${selected.fa} — ${selected.en}` : selected.en)
                        : tr('Select Province', 'ولایت غوره کړئ', 'ولایت را انتخاب کنید')}
                </span>
                <span className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}

            {/* Dropdown */}
            {open && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
                    {/* Search */}
                    <div className="p-3 border-b border-gray-100">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder={tr('Search province...', 'ولایت وپلټئ...', 'جستجوی ولایت...')}
                            className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                            autoFocus
                        />
                    </div>

                    {/* Province list */}
                    <div className="max-h-64 overflow-y-auto">
                        {filtered.length === 0 ? (
                            <div className="px-4 py-6 text-center text-gray-400 text-sm">
                                {tr('No province found', 'هیڅ ولایت ونه موندل شو', 'ولایتی یافت نشد')}
                            </div>
                        ) : (
                            filtered.map(p => (
                                <button key={p.en} type="button"
                                    onClick={() => { onChange(p.en); setOpen(false); setSearch('') }}
                                    className={`w-full flex items-center justify-between px-4 py-3 text-left hover:bg-green-50 transition-colors ${value === p.en ? 'bg-green-50' : ''
                                        }`}>
                                    <div>
                                        <span className="text-sm font-semibold text-gray-900">
                                            {lang === 'ps' ? p.ps : lang === 'fa' ? p.fa : p.en}
                                        </span>
                                        {lang !== 'en' && (
                                            <span className="text-xs text-gray-400 ml-2">{p.en}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${REGION_COLORS[p.region] ?? 'bg-gray-100 text-gray-600'}`}>
                                            {p.region}
                                        </span>
                                        {value === p.en && <span className="text-green-600 font-bold">✓</span>}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
                        <p className="text-[10px] text-gray-400 text-center">
                            {filtered.length} {tr('of 34 provinces', 'له ۳۴ ولایتونو', 'از ۳۴ ولایت')}
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}
