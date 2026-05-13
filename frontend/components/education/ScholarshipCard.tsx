'use client'

import type { Lang } from '@/types'

interface Scholarship {
    id: number
    name: string
    namePs?: string
    nameFa?: string
    amount: string
    deadline: string
    field: string
    fieldPs?: string
    fieldFa?: string
    icon: string
    color: string
}

interface ScholarshipCardProps {
    scholarship: Scholarship
    lang?: Lang
    isApplied?: boolean
    onApply?: (id: number) => void
}

export function ScholarshipCard({ scholarship: s, lang = 'en', isApplied, onApply }: ScholarshipCardProps) {
    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    const name = lang === 'ps' && s.namePs ? s.namePs : lang === 'fa' && s.nameFa ? s.nameFa : s.name
    const field = lang === 'ps' && s.fieldPs ? s.fieldPs : lang === 'fa' && s.fieldFa ? s.fieldFa : s.field

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6">
            <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}>
                    {s.icon}
                </div>
                <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                            <h3 className={`font-black text-gray-900 text-base ${lang !== 'en' ? 'font-pashto' : ''}`}>{name}</h3>
                            <p className="text-gray-500 text-sm mt-0.5">
                                {tr('Field', 'برخه', 'رشته')}: {field}
                            </p>
                        </div>
                        <span className="text-green-600 font-black text-lg">{s.amount}</span>
                    </div>
                    <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                        <span className="flex items-center gap-1.5 text-red-500 text-sm font-medium">
                            ⏰ {tr('Deadline', 'وروستۍ نیټه', 'مهلت')}: {s.deadline}
                        </span>
                        <button
                            onClick={() => !isApplied && onApply?.(s.id)}
                            disabled={isApplied}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${isApplied
                                    ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
                                    : 'text-white hover:opacity-90 hover:shadow-md'
                                }`}
                            style={isApplied ? {} : { background: 'linear-gradient(135deg,#EA580C,#C2410C)' }}>
                            {isApplied
                                ? tr('✓ Applied', '✓ غوښتنلیک شو', '✓ درخواست داده شد')
                                : tr('Apply Now', 'اوس غوښتنلیک کړئ', 'همین الان درخواست دهید')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
