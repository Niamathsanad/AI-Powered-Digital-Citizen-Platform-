import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const team = [
    { name: 'Niamatullah Hasand', role: 'Founder & Lead Developer', bio: 'Computer Engineering Student & AI Developer. Building Afghanistan\'s digital future.', avatar: 'NH' },
]

const milestones = [
    { year: '2024', event: 'Project Conception', desc: 'Inspired by India Stack and Citizen Stack, the Afghan Stack concept was born.' },
    { year: '2025', event: 'Architecture Design', desc: 'Designed the 6-layer DPI architecture adapted for Afghanistan\'s needs.' },
    { year: '2026', event: 'MVP Launch', desc: 'First version of Afghan Stack launched with core identity and document modules.' },
    { year: '2027', event: 'National Scale', desc: 'Target: 1M+ registered citizens across all 34 provinces.' },
]

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero */}
            <section className="pt-16 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 100%)' }}>
                <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-[13px] font-medium mb-8">
                        Our Mission
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
                        About Afghan Stack
                    </h1>
                    <p className="text-lg text-white/60 max-w-2xl mx-auto">
                        Building Afghanistan's Digital Public Infrastructure — open, inclusive, and sovereign.
                    </p>
                </div>
                <div className="h-16 bg-gradient-to-b from-transparent to-white" />
            </section>

            {/* Mission */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-af-green text-[12px] font-semibold uppercase tracking-widest mb-6">
                                Our Vision
                            </div>
                            <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                                Digital Inclusion for Every Afghan Citizen
                            </h2>
                            <p className="text-[16px] text-gray-600 leading-relaxed mb-5">
                                Afghan Stack is Afghanistan's answer to the global Digital Public Infrastructure movement. Inspired by India's transformative India Stack — which brought digital identity, payments, and documents to 1.4 billion people — we are building the same for Afghanistan's 38 million citizens.
                            </p>
                            <p className="text-[16px] text-gray-600 leading-relaxed mb-8">
                                Our platform is open source, citizen-first, and built on the principle that digital infrastructure should be a public good — not a private monopoly.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { num: '38M+', label: 'Target Citizens' },
                                    { num: '34', label: 'Provinces' },
                                    { num: '3', label: 'Languages' },
                                    { num: '6', label: 'Core Modules' },
                                ].map((s, i) => (
                                    <div key={i} className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
                                        <p className="text-3xl font-black text-af-green">{s.num}</p>
                                        <p className="text-[13px] text-gray-500 mt-1">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[
                                { icon: '🎯', title: 'Mission', desc: 'Provide every Afghan citizen with a secure digital identity and access to government services through a single, open platform.' },
                                { icon: '👁️', title: 'Vision', desc: 'An Afghanistan where digital infrastructure is a public good — open, interoperable, and owned by the people.' },
                                { icon: '💡', title: 'Approach', desc: 'Modeled after India Stack\'s proven DPI architecture, adapted for Afghanistan\'s unique languages, culture, and needs.' },
                                { icon: '🤝', title: 'Partnership', desc: 'Built in collaboration with government agencies, NGOs, universities, and the global DPI community.' },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4 p-5 rounded-2xl border border-gray-100 hover:border-green-200 hover:bg-green-50/30 transition-all">
                                    <div className="text-2xl">{item.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                        <p className="text-[14px] text-gray-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl font-black text-gray-900 mb-3">Our Journey</h2>
                        <p className="text-gray-500">From concept to national digital infrastructure</p>
                    </div>
                    <div className="relative">
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />
                        <div className="space-y-8">
                            {milestones.map((m, i) => (
                                <div key={i} className="flex gap-6 relative">
                                    <div className="w-16 h-16 rounded-2xl bg-af-green flex items-center justify-center text-white font-black text-[13px] flex-shrink-0 z-10 shadow-green">
                                        {m.year}
                                    </div>
                                    <div className="flex-1 pt-3">
                                        <h4 className="font-bold text-gray-900 text-[16px] mb-1">{m.event}</h4>
                                        <p className="text-[14px] text-gray-500">{m.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-black text-gray-900 mb-3">The Team</h2>
                    <p className="text-gray-500 mb-12">Built by Afghans, for Afghans</p>
                    {team.map((member, i) => (
                        <div key={i} className="inline-flex flex-col items-center p-8 rounded-2xl border border-gray-100 bg-gray-50">
                            <div className="w-20 h-20 rounded-2xl bg-af-green flex items-center justify-center text-white font-black text-xl mb-4 shadow-green">
                                {member.avatar}
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                            <p className="text-af-green font-medium text-[14px] mb-2">{member.role}</p>
                            <p className="text-[14px] text-gray-500 max-w-xs text-center">{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gray-950 text-white text-center">
                <div className="max-w-2xl mx-auto px-6">
                    <h2 className="text-4xl font-black mb-4">Join the Mission</h2>
                    <p className="text-white/60 mb-8">Help build Afghanistan's digital future. Contribute, partner, or register as a citizen.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/auth/register"
                            className="px-7 py-3.5 rounded-xl font-bold text-[14px] text-white transition-all"
                            style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                            Register as Citizen →
                        </Link>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                            className="px-7 py-3.5 border border-white/20 text-white rounded-xl font-bold text-[14px] hover:bg-white/10 transition-all">
                            Contribute on GitHub
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
