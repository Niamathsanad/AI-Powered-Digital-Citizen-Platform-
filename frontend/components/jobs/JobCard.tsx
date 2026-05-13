'use client'

import type { Lang } from '@/types'

interface Job {
    id: number
    title: string
    titlePs?: string
    titleFa?: string
    company: string
    type: string
    location: string
    salary: string
    match: number
    icon: string
}

interface JobCardProps {
    job: Job
    lang?: Lang
    isApplied?: boolean
    isSaved?: boolean
    onApply?: (id: number) => void
    onSave?: (id: number) => void
    onExpand?: (id: number) => void
}

const typeColors: Record<string, string> = {
    Government: 'bg-blue-100 text-blue-700',
    NGO: 'bg-green-100 text-green-700',
    Private: 'bg-purple-100 text-purple-700',
    International: 'bg-orange-100 text-orange-700',
    Internship: 'bg-yellow-100 text-yellow-700',
}

export function JobCard({
    job, lang = 'en', isApplied, isSaved, onApply, onSave, onExpand
}: JobCardProps) {
    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const title = lang === 'ps' && job.titlePs ? job.titlePs
        : lang === 'fa' && job.titleFa ? job.titleFa
            : job.title

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6">
            <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-3xl flex-shrink-0">
                    {job.icon}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                            <h3 className={`font-black text-gray-900 text-base ${lang !== 'en' ? 'font-pashto' : ''}`}>{title}</h3>
                            <p className="text-gray-600 text-sm mt-0.5">{job.company}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                            <div className="text-green-600 font-black text-lg">{job.match}%</div>
                            <div className="w-20 bg-gray-100 rounded-full h-1.5 mt-1">
                                <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-1.5 rounded-full"
                                    style={{ width: `${job.match}%` }} />
                            </div>
                            <p className="text-gray-400 text-[10px] mt-0.5">
                                {tr('AI Match', 'AI سمون', 'تطابق AI')}
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${typeColors[job.type] ?? 'bg-gray-100 text-gray-600'}`}>
                            {job.type}
                        </span>
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[11px]">📍 {job.location}</span>
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-[11px]">💰 {job.salary}</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-2 mt-4">
                <button onClick={() => !isApplied && onApply?.(job.id)} disabled={isApplied}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${isApplied
                            ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
                            : 'text-white hover:opacity-90 hover:shadow-md'
                        }`}
                    style={isApplied ? {} : { background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                    {isApplied
                        ? tr('✓ Applied', '✓ غوښتنلیک شو', '✓ درخواست داده شد')
                        : tr('Apply Now', 'اوس غوښتنلیک کړئ', 'همین الان درخواست دهید')}
                </button>
                <button onClick={() => onSave?.(job.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${isSaved ? 'bg-amber-50 border-amber-300 text-amber-700' : 'border-gray-200 text-gray-600 hover:border-amber-300'
                        }`}>
                    {isSaved ? '★' : '☆'}
                </button>
                <button onClick={() => onExpand?.(job.id)}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all">
                    {tr('Details', 'تفصیلات', 'جزئیات')}
                </button>
            </div>
        </div>
    )
}
