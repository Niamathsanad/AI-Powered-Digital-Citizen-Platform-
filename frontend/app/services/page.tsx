import Link from 'next/link'

const services = [
    { icon: '🆔', title: 'Digital Identity', titlePs: 'ډیجیټل هویت', titleFa: 'هویت دیجیتال', desc: 'QR-based national ID with biometric verification and face recognition.', href: '/identity', color: '#2563EB', features: ['QR Digital ID Card', 'Face Verification', 'Tazkira Integration', 'Biometric Auth'] },
    { icon: '🤖', title: 'AI Assistant', titlePs: 'د AI مرستیال', titleFa: 'دستیار هوش مصنوعی', desc: 'Multilingual AI assistant supporting Pashto, Dari, and English.', href: '/ai-assistant', color: '#7C3AED', features: ['Pashto Support', 'Dari Support', 'English Support', '24/7 Available'] },
    { icon: '📄', title: 'Document Vault', titlePs: 'د اسنادو خزانه', titleFa: 'خزانه اسناد', desc: 'Secure encrypted storage for all citizen documents with AI OCR.', href: '/documents', color: '#D97706', features: ['AES-256 Encryption', 'AI OCR Scan', 'Instant Verification', 'QR Generation'] },
    { icon: '💼', title: 'Job Portal', titlePs: 'د کار پورټل', titleFa: 'پورتال کار', desc: 'AI-powered job matching connecting Afghan professionals with opportunities.', href: '/jobs', color: '#007A3D', features: ['AI CV Matching', 'Government Jobs', 'NGO Positions', 'Remote Work'] },
    { icon: '🎓', title: 'Education', titlePs: 'زده کړه', titleFa: 'آموزش', desc: 'Scholarships, online courses, and AI tutoring in multiple languages.', href: '/education', color: '#DC2626', features: ['Scholarships', 'Online Courses', 'AI Tutor', 'Certificate Verify'] },
    { icon: '🏥', title: 'Health Records', titlePs: 'روغتیایي ریکارډ', titleFa: 'سوابق بهداشتی', desc: 'Digital health records, vaccination cards, and medical reports.', href: '/health', color: '#0891B2', features: ['Vaccination Card', 'Medical Reports', 'Digital Prescriptions', 'Health History'] },
]

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>AF</div>
                            <span className="font-black text-gray-900 text-sm">Afghan Stack</span>
                        </Link>
                        <span className="text-gray-300">|</span>
                        <span className="font-bold text-gray-900 text-sm">⚙️ Services</span>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/auth/register" className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all" style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>Get Started</Link>
                        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 font-medium py-2">Dashboard</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 py-10">
                {/* Hero */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-bold uppercase tracking-widest mb-5 border border-green-100">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        All Services
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                        Everything in One Platform
                    </h1>
                    <p className="text-gray-500 text-lg max-w-xl mx-auto">
                        From digital identity to health records — every Afghan government service accessible through a single secure platform.
                    </p>
                </div>

                {/* Services grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {services.map((s, i) => (
                        <Link key={i} href={s.href}
                            className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-7 hover:shadow-xl transition-all duration-300 hover:border-gray-200 block"
                            style={{ '--hover-color': s.color } as React.CSSProperties}>
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                                style={{ background: `${s.color}15` }}>
                                {s.icon}
                            </div>
                            <h3 className="font-black text-gray-900 text-lg mb-2">{s.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
                            <div className="space-y-1.5 mb-5">
                                {s.features.map((f, j) => (
                                    <div key={j} className="flex items-center gap-2 text-xs text-gray-600">
                                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                        {f}
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-1.5 text-sm font-bold transition-all duration-200 group-hover:gap-2.5"
                                style={{ color: s.color }}>
                                <span>Access Service</span>
                                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <div className="relative rounded-3xl overflow-hidden p-10 text-center shadow-xl"
                    style={{ background: 'linear-gradient(135deg,#007A3D,#005C2E)' }}>
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="relative">
                        <h2 className="text-3xl font-black text-white mb-3">Ready to Get Started?</h2>
                        <p className="text-white/70 mb-7 max-w-md mx-auto">Register your digital identity and access all Afghan government services in one place.</p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link href="/auth/register"
                                className="px-8 py-3.5 bg-white text-green-800 rounded-xl font-bold text-sm hover:bg-green-50 transition-all shadow-lg">
                                Register as Citizen →
                            </Link>
                            <Link href="/dashboard"
                                className="px-8 py-3.5 border-2 border-white/30 text-white rounded-xl font-bold text-sm hover:bg-white/10 transition-all">
                                View Demo
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
