import type { Lang } from '@/types'

interface Vaccination {
    name: string
    namePs?: string
    nameFa?: string
    date: string
    provider: string
}

interface VaccinationCardProps {
    citizenName: string
    citizenId: string
    dob: string
    vaccinations: Vaccination[]
    lang?: Lang
}

export function VaccinationCard({
    citizenName, citizenId, dob, vaccinations, lang = 'en'
}: VaccinationCardProps) {
    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    return (
        <div className="relative rounded-3xl overflow-hidden shadow-xl"
            style={{ background: 'linear-gradient(135deg,#B91C1C,#7F1D1D)' }}>
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle,white,transparent)' }} />

            <div className="px-7 pt-6 pb-4 border-b border-white/10">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-red-300 text-[9px] uppercase tracking-[0.25em] font-bold">
                            {tr('Afghan Stack — Digital Vaccination Card', 'افغان سټیک — ډیجیټل واکسین کارت', 'افغان استک — کارت واکسیناسیون دیجیتال')}
                        </p>
                        <p className="text-white font-black text-xl mt-0.5">{citizenName}</p>
                    </div>
                    <span className="text-4xl">🇦🇫</span>
                </div>
            </div>

            <div className="px-7 py-5">
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div>
                        <p className="text-red-300/60 text-[9px] uppercase tracking-wider">
                            {tr('Date of Birth', 'د زیږون نیټه', 'تاریخ تولد')}
                        </p>
                        <p className="text-white text-sm font-bold">{dob}</p>
                    </div>
                    <div>
                        <p className="text-red-300/60 text-[9px] uppercase tracking-wider">
                            {tr('ID Number', 'د ID شمیره', 'شماره شناسه')}
                        </p>
                        <p className="text-white text-sm font-bold font-mono">{citizenId}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    {vaccinations.map((v, i) => (
                        <div key={i} className="flex justify-between items-center bg-white/10 rounded-xl px-4 py-2.5 border border-white/10">
                            <div className="flex items-center gap-2">
                                <span className="text-green-400 text-sm">✓</span>
                                <span className="text-white text-sm font-medium">
                                    {lang === 'ps' && v.namePs ? v.namePs : lang === 'fa' && v.nameFa ? v.nameFa : v.name}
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
                    <p className="text-white text-sm font-bold">{new Date().toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    )
}
