import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const layers = [
    {
        id: '01',
        name: 'Presence-less Layer',
        title: 'Digital Identity — Afghan ID',
        desc: 'Every Afghan citizen gets a unique, biometric-backed digital identity. No physical presence required for verification. QR codes, face recognition, and national Tazkira integration.',
        components: ['Tazkira Integration', 'Face Recognition', 'QR Digital ID', 'e-KYC', 'Biometric Auth'],
        color: '#2563EB',
        bg: 'from-blue-50 to-blue-100/50',
        border: 'border-blue-200',
        icon: '🆔',
        equivalent: 'Aadhaar (India)',
    },
    {
        id: '02',
        name: 'Paperless Layer',
        title: 'Document Vault — DigiLocker',
        desc: 'Secure, encrypted storage for all citizen documents. AI-powered OCR extracts and verifies information automatically. Share documents with consent — no physical copies needed.',
        components: ['Tazkira Storage', 'Passport Vault', 'Certificate Store', 'OCR Engine', 'Consent Sharing'],
        color: '#7C3AED',
        bg: 'from-violet-50 to-violet-100/50',
        border: 'border-violet-200',
        icon: '📄',
        equivalent: 'DigiLocker (India)',
    },
    {
        id: '03',
        name: 'Cashless Layer',
        title: 'Afghan Pay — Digital Payments',
        desc: 'Interoperable payment infrastructure enabling real-time, low-cost transactions. Open API for banks, fintechs, and government disbursements.',
        components: ['Real-time Payments', 'Bank Integration', 'Government Transfers', 'Merchant QR', 'Open API'],
        color: '#059669',
        bg: 'from-emerald-50 to-emerald-100/50',
        border: 'border-emerald-200',
        icon: '💳',
        equivalent: 'UPI (India)',
    },
    {
        id: '04',
        name: 'Consent Layer',
        title: 'Data Sharing — Account Aggregator',
        desc: 'Citizens control their own data. Consent-based sharing between institutions. Full audit trail of who accessed what and when.',
        components: ['Consent Manager', 'Data Sharing API', 'Audit Logs', 'Privacy Controls', 'GDPR Aligned'],
        color: '#D97706',
        bg: 'from-amber-50 to-amber-100/50',
        border: 'border-amber-200',
        icon: '🔐',
        equivalent: 'Account Aggregator (India)',
    },
    {
        id: '05',
        name: 'AI Layer',
        title: 'Afghan AI — Multilingual Assistant',
        desc: 'AI-powered government assistant supporting Pashto, Dari, and English. Helps citizens navigate services, fill forms, and access information.',
        components: ['Pashto NLP', 'Dari NLP', 'Service Navigator', 'Form Assistant', 'Fraud Detection'],
        color: '#DC2626',
        bg: 'from-red-50 to-red-100/50',
        border: 'border-red-200',
        icon: '🤖',
        equivalent: 'Novel (Afghanistan-first)',
    },
    {
        id: '06',
        name: 'Open Network Layer',
        title: 'Open APIs — Developer Platform',
        desc: 'Open, documented APIs for developers, startups, and government agencies to build on top of Afghan Stack. Sandbox environment for testing.',
        components: ['REST APIs', 'Webhooks', 'SDK Libraries', 'Sandbox', 'Developer Portal'],
        color: '#0891B2',
        bg: 'from-cyan-50 to-cyan-100/50',
        border: 'border-cyan-200',
        icon: '⚡',
        equivalent: 'ONDC / Open APIs (India)',
    },
]

export default function StackPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <section className="pt-16 pb-0 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 100%)' }}>
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-[13px] font-medium mb-8">
                        Architecture & Design
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
                        The Afghan Stack
                        <br />
                        <span style={{ background: 'linear-gradient(135deg, #00C853, #007A3D)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Architecture
                        </span>
                    </h1>
                    <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
                        A layered Digital Public Infrastructure modeled after India Stack — open, interoperable, and built for every Afghan citizen.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/apis" className="px-6 py-3 rounded-xl font-semibold text-[14px] text-white border border-white/20 hover:bg-white/10 transition-all">
                            View APIs →
                        </Link>
                        <Link href="/docs" className="px-6 py-3 rounded-xl font-semibold text-[14px] text-white border border-white/20 hover:bg-white/10 transition-all">
                            Documentation →
                        </Link>
                    </div>
                </div>
                <div className="h-16 bg-gradient-to-b from-transparent to-white" />
            </section>

            {/* Stack Diagram */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl font-black text-gray-900 mb-3">Stack Layers</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">Each layer is independent, open-source, and interoperable with the others.</p>
                    </div>

                    <div className="space-y-5">
                        {layers.map((layer, i) => (
                            <div key={i} className={`rounded-2xl border ${layer.border} bg-gradient-to-r ${layer.bg} p-7 hover:shadow-lg transition-all`}>
                                <div className="flex flex-col md:flex-row md:items-center gap-6">
                                    {/* Left */}
                                    <div className="flex items-center gap-4 md:w-64 flex-shrink-0">
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                                            style={{ background: `${layer.color}20` }}>
                                            {layer.icon}
                                        </div>
                                        <div>
                                            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">{layer.id} — {layer.name}</span>
                                            <h3 className="font-bold text-gray-900 text-[16px] leading-tight mt-0.5">{layer.title}</h3>
                                        </div>
                                    </div>

                                    {/* Middle */}
                                    <div className="flex-1">
                                        <p className="text-[14px] text-gray-600 leading-relaxed mb-3">{layer.desc}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {layer.components.map(c => (
                                                <span key={c} className="px-2.5 py-1 bg-white border border-gray-200 text-gray-600 text-[11px] font-semibold rounded-full">
                                                    {c}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right */}
                                    <div className="md:w-40 flex-shrink-0 text-right">
                                        <p className="text-[11px] text-gray-400 uppercase tracking-wide mb-1">Equivalent</p>
                                        <p className="text-[13px] font-semibold text-gray-700">{layer.equivalent}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Source */}
            <section className="py-20 bg-gray-950 text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="text-5xl mb-6">⚡</div>
                    <h2 className="text-4xl font-black mb-4">100% Open Source</h2>
                    <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
                        Every line of Afghan Stack is open source, publicly auditable, and community-governed. No black boxes. No vendor lock-in.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                            className="px-7 py-3.5 bg-white text-gray-900 rounded-xl font-bold text-[14px] hover:bg-gray-100 transition-all">
                            View on GitHub →
                        </a>
                        <Link href="/docs"
                            className="px-7 py-3.5 border border-white/20 text-white rounded-xl font-bold text-[14px] hover:bg-white/10 transition-all">
                            Read the Docs
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
