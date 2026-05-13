import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const stackLayers = [
    {
        id: '01',
        name: 'Identity Layer',
        subtitle: 'Afghan ID / Tazkira',
        desc: 'Biometric-backed digital identity for every Afghan citizen. QR-based verification, face recognition, and national ID integration.',
        color: 'from-blue-600 to-blue-800',
        icon: '🆔',
        tags: ['Aadhaar-equivalent', 'Biometric', 'QR Verified'],
    },
    {
        id: '02',
        name: 'Payments Layer',
        subtitle: 'Afghan Pay / UPI-equivalent',
        desc: 'Interoperable digital payment infrastructure enabling real-time, low-cost transactions for citizens and businesses.',
        color: 'from-emerald-600 to-emerald-800',
        icon: '💳',
        tags: ['Real-time', 'Interoperable', 'Open API'],
    },
    {
        id: '03',
        name: 'Documents Layer',
        subtitle: 'DigiLocker-equivalent',
        desc: 'Secure encrypted vault for Tazkira, passports, certificates, and medical records with AI-powered OCR verification.',
        color: 'from-violet-600 to-violet-800',
        icon: '📄',
        tags: ['Encrypted', 'OCR-powered', 'Verifiable'],
    },
    {
        id: '04',
        name: 'Consent Layer',
        subtitle: 'Data Sharing & Privacy',
        desc: 'Citizen-controlled data sharing with full consent management. Your data, your control — always.',
        color: 'from-orange-600 to-orange-800',
        icon: '🔐',
        tags: ['Consent-based', 'Privacy-first', 'GDPR-aligned'],
    },
]

const services = [
    { icon: '🆔', title: 'Digital Identity', desc: 'QR-based national ID with biometric verification', href: '/identity', color: '#2563EB' },
    { icon: '🤖', title: 'AI Assistant', desc: 'Multilingual AI in Pashto, Dari & English', href: '/ai-assistant', color: '#7C3AED' },
    { icon: '📄', title: 'Document Vault', desc: 'Secure encrypted document storage & OCR', href: '/documents', color: '#D97706' },
    { icon: '💼', title: 'Job Portal', desc: 'AI-powered job matching & career services', href: '/jobs', color: '#007A3D' },
    { icon: '🎓', title: 'Education', desc: 'Scholarships, certificates & AI tutoring', href: '/education', color: '#DC2626' },
    { icon: '🏥', title: 'Health Records', desc: 'Digital vaccinations & medical records', href: '/health', color: '#0891B2' },
]

const stats = [
    { number: '38M+', label: 'Afghan Citizens', sub: 'Target population' },
    { number: '6', label: 'Core Layers', sub: 'DPI modules' },
    { number: '3', label: 'Languages', sub: 'Pashto, Dari, English' },
    { number: '99.9%', label: 'Uptime SLA', sub: 'Enterprise grade' },
]

const principles = [
    { num: '01', title: "Citizen's Agency & Privacy", desc: 'Uphold citizens\' relationship with the state, free from adverse influences. Consent-based data sharing.' },
    { num: '02', title: 'Interoperability', desc: 'Prevent lock-in by ensuring all systems are open and interoperable across government and private sectors.' },
    { num: '03', title: 'Techno-Legal Framework', desc: 'Combines public technology and law to govern ethical tech use, ensuring innovation and societal rights.' },
    { num: '04', title: 'Open Source First', desc: 'All core infrastructure is open source, publicly auditable, and community-governed.' },
    { num: '05', title: 'Digital Sovereignty', desc: 'Afghanistan owns its digital infrastructure. No foreign dependency on critical citizen data systems.' },
]

const testimonials = [
    { quote: 'Digital Public Infrastructure is the foundation of inclusive growth. Afghanistan\'s Afghan Stack represents a bold step toward digital sovereignty.', name: 'DPI Global Expert', role: 'Digital Infrastructure Advisor' },
    { quote: 'The Afghan Stack model — inspired by India Stack — can leapfrog decades of bureaucratic inefficiency and bring services to every citizen.', name: 'Tech Policy Researcher', role: 'International Development' },
]

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* ─── HERO ─── */}
            <section className="relative pt-16 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 60%, #0A1628 100%)' }}>
                {/* Grid pattern */}
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                {/* Green glow */}
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #007A3D 0%, transparent 70%)' }} />

                <div className="relative max-w-7xl mx-auto px-6 py-28 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 text-[13px] font-medium mb-8">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        Afghanistan's Digital Public Infrastructure
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
                        Afghan Stack
                        <br />
                        <span style={{ background: 'linear-gradient(135deg, #00C853, #007A3D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Digital for All
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-10">
                        A unified, open, and interoperable Digital Public Infrastructure for Afghanistan —
                        inspired by India Stack, built for every Afghan citizen.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <Link href="/auth/register"
                            className="px-8 py-4 rounded-xl font-bold text-[15px] text-white transition-all hover:scale-105"
                            style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)', boxShadow: '0 8px 30px rgba(0,122,61,0.4)' }}>
                            Register as Citizen →
                        </Link>
                        <Link href="/stack"
                            className="px-8 py-4 rounded-xl font-bold text-[15px] text-white/80 border border-white/20 hover:bg-white/10 transition-all">
                            Explore the Stack
                        </Link>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {stats.map((s, i) => (
                            <div key={i} className="text-center p-5 rounded-2xl border border-white/10 bg-white/5">
                                <p className="text-3xl md:text-4xl font-black text-white mb-1">{s.number}</p>
                                <p className="text-[13px] font-semibold text-white/70">{s.label}</p>
                                <p className="text-[11px] text-white/40 mt-0.5">{s.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom fade */}
                <div className="h-24 bg-gradient-to-b from-transparent to-white" />
            </section>

            {/* ─── STACK LAYERS ─── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-af-green text-[12px] font-semibold uppercase tracking-widest mb-4">
                            The Architecture
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                            The Afghan Stack Layers
                        </h2>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                            Modeled after India Stack's layered DPI architecture — each layer is open, interoperable, and citizen-first.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {stackLayers.map((layer, i) => (
                            <div key={i} className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 card-hover cursor-pointer">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{layer.id}</span>
                                        <h3 className="text-xl font-bold text-gray-900 mt-1">{layer.name}</h3>
                                        <p className="text-[13px] text-af-green font-medium mt-0.5">{layer.subtitle}</p>
                                    </div>
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${layer.color} flex items-center justify-center text-2xl shadow-lg`}>
                                        {layer.icon}
                                    </div>
                                </div>
                                <p className="text-[14px] text-gray-600 leading-relaxed mb-5">{layer.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {layer.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-gray-50 border border-gray-200 text-gray-600 text-[11px] font-semibold rounded-full uppercase tracking-wide">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                {/* Hover gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${layer.color} opacity-0 group-hover:opacity-[0.03] transition-opacity rounded-2xl`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SERVICES ─── */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-af-green text-[12px] font-semibold uppercase tracking-widest mb-4">
                            Citizen Services
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                            All Services. One Platform.
                        </h2>
                        <p className="text-lg text-gray-500 max-w-xl mx-auto">
                            From identity to health — every government service accessible through a single, secure digital platform.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {services.map((s, i) => (
                            <Link key={i} href={s.href}
                                className="group bg-white rounded-2xl border border-gray-100 p-7 card-hover block">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                                    style={{ background: `${s.color}15` }}>
                                    {s.icon}
                                </div>
                                <h3 className="text-[17px] font-bold text-gray-900 mb-2">{s.title}</h3>
                                <p className="text-[14px] text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                                <span className="text-[13px] font-semibold flex items-center gap-1 transition-all group-hover:gap-2"
                                    style={{ color: s.color }}>
                                    Access Service <span>→</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── PRINCIPLES ─── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-af-green text-[12px] font-semibold uppercase tracking-widest mb-6">
                                The Five Sutras
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                                Principles of<br />Afghan Stack
                            </h2>
                            <p className="text-[16px] text-gray-500 leading-relaxed mb-8">
                                Inspired by Citizen Stack's five sutras — our guiding principles ensure Afghan Stack remains citizen-first, open, and sovereign.
                            </p>
                            <Link href="/stack"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-[14px] text-white transition-all hover:scale-105"
                                style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                                Read the Blueprint →
                            </Link>
                        </div>

                        <div className="space-y-4">
                            {principles.map((p, i) => (
                                <div key={i} className="flex gap-5 p-5 rounded-2xl border border-gray-100 hover:border-green-200 hover:bg-green-50/30 transition-all group">
                                    <div className="w-10 h-10 rounded-xl bg-af-green/10 flex items-center justify-center text-[13px] font-black text-af-green flex-shrink-0 group-hover:bg-af-green group-hover:text-white transition-all">
                                        {p.num}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-[15px] mb-1">{p.title}</h4>
                                        <p className="text-[13px] text-gray-500 leading-relaxed">{p.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── COMPARISON ─── */}
            <section className="py-24" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 100%)' }}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/60 text-[12px] font-semibold uppercase tracking-widest mb-4">
                            Global DPI Movement
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Part of a Global Movement
                        </h2>
                        <p className="text-lg text-white/50 max-w-xl mx-auto">
                            Afghan Stack joins the global DPI ecosystem alongside India Stack, Citizen Stack, and other national digital infrastructure initiatives.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                flag: '🇮🇳',
                                name: 'India Stack',
                                country: 'India',
                                desc: 'The original DPI — Aadhaar identity, UPI payments, DigiLocker documents. Serving 1.4B+ citizens.',
                                stats: ['1.4B+ identities', '22B+ e-KYC', '$41.9B savings'],
                                color: '#FF9933',
                            },
                            {
                                flag: '🌍',
                                name: 'Citizen Stack',
                                country: 'Global',
                                desc: 'India\'s DPI model exported globally. 25+ countries adopting the framework for their own digital infrastructure.',
                                stats: ['25+ countries', '121M+ residents', '100 partners'],
                                color: '#4F46E5',
                            },
                            {
                                flag: '🇦🇫',
                                name: 'Afghan Stack',
                                country: 'Afghanistan',
                                desc: 'Afghanistan\'s own DPI — built on the same principles, adapted for Afghan citizens, culture, and languages.',
                                stats: ['38M citizens', '3 languages', 'Open source'],
                                color: '#007A3D',
                                highlight: true,
                            },
                        ].map((item, i) => (
                            <div key={i} className={`rounded-2xl p-7 border transition-all ${item.highlight ? 'border-green-500/40 bg-green-900/20' : 'border-white/10 bg-white/5'}`}>
                                <div className="flex items-center gap-3 mb-5">
                                    <span className="text-4xl">{item.flag}</span>
                                    <div>
                                        <h3 className="font-bold text-white text-[17px]">{item.name}</h3>
                                        <p className="text-[12px] text-white/40">{item.country}</p>
                                    </div>
                                    {item.highlight && (
                                        <span className="ml-auto px-2.5 py-1 rounded-full bg-green-500/20 text-green-400 text-[11px] font-bold uppercase tracking-wide">
                                            This Project
                                        </span>
                                    )}
                                </div>
                                <p className="text-[14px] text-white/60 leading-relaxed mb-5">{item.desc}</p>
                                <div className="space-y-2">
                                    {item.stats.map((stat, j) => (
                                        <div key={j} className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                                            <span className="text-[13px] text-white/70">{stat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── TESTIMONIALS ─── */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black text-gray-900 mb-3">What Experts Say</h2>
                        <p className="text-gray-500">Global voices on Digital Public Infrastructure</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-8 card-hover">
                                <div className="text-4xl text-af-green font-black mb-4 leading-none">"</div>
                                <p className="text-[15px] text-gray-700 leading-relaxed mb-6 italic">{t.quote}</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-af-green/10 flex items-center justify-center text-af-green font-bold text-sm">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 text-[14px]">{t.name}</p>
                                        <p className="text-[12px] text-gray-500">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA ─── */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="rounded-3xl p-14 relative overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #007A3D 0%, #005C2E 100%)' }}>
                        <div className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                        <div className="relative">
                            <span className="text-5xl mb-6 block">🇦🇫</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                Join Afghan Stack Today
                            </h2>
                            <p className="text-[17px] text-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
                                Be part of Afghanistan's digital transformation. Register your digital identity and access all government services in one place.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/auth/register"
                                    className="px-8 py-4 bg-white text-af-green rounded-xl font-bold text-[15px] hover:bg-gray-50 transition-all hover:scale-105 shadow-lg">
                                    Register as Citizen →
                                </Link>
                                <Link href="/dashboard"
                                    className="px-8 py-4 border-2 border-white/30 text-white rounded-xl font-bold text-[15px] hover:bg-white/10 transition-all">
                                    View Demo Dashboard
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
