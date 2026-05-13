'use client'
import Link from 'next/link'

const posts = [
    { id: 1, title: 'Afghan Stack: Building DPI for 38 Million Citizens', titlePs: 'افغان سټیک: د ۳۸ میلیون اتباع لپاره DPI جوړول', date: 'May 9, 2026', category: 'Platform', readTime: '5 min', icon: '🇦🇫', featured: true, excerpt: 'How we are building Afghanistan\'s Digital Public Infrastructure inspired by India Stack and Citizen Stack.' },
    { id: 2, title: 'AI in Pashto and Dari: Breaking Language Barriers', titlePs: 'پښتو او دری کې AI: د ژبې خنډونه مات کول', date: 'May 5, 2026', category: 'AI', readTime: '4 min', icon: '🤖', featured: false, excerpt: 'Our multilingual AI assistant now supports Pashto, Dari, and English for all government services.' },
    { id: 3, title: 'Digital Identity for Every Afghan Citizen', titlePs: 'د هر افغان اتباع لپاره ډیجیټل هویت', date: 'Apr 28, 2026', category: 'Identity', readTime: '6 min', icon: '🆔', featured: false, excerpt: 'QR-based digital IDs are transforming how Afghan citizens access government services.' },
    { id: 4, title: 'Document Vault: Secure Storage for Afghan Documents', titlePs: 'د اسنادو خزانه: د افغان اسنادو لپاره خوندي ذخیره', date: 'Apr 20, 2026', category: 'Documents', readTime: '3 min', icon: '📄', featured: false, excerpt: 'AES-256 encrypted storage for Tazkira, passports, and certificates.' },
    { id: 5, title: 'Job Portal: AI Matching for Afghan Professionals', titlePs: 'د کار پورټل: د افغان مسلکیانو لپاره AI سمون', date: 'Apr 15, 2026', category: 'Jobs', readTime: '4 min', icon: '💼', featured: false, excerpt: 'Our AI-powered job matching system connects Afghan professionals with the right opportunities.' },
    { id: 6, title: 'Health Records: Digital Vaccination Cards for Afghanistan', titlePs: 'روغتیایي ریکارډونه: د افغانستان لپاره ډیجیټل واکسین کارتونه', date: 'Apr 10, 2026', category: 'Health', readTime: '3 min', icon: '🏥', featured: false, excerpt: 'Digital vaccination cards are now available for all Afghan citizens on Afghan Stack.' },
]

const categoryColors: Record<string, string> = {
    Platform: 'bg-green-100 text-green-700',
    AI: 'bg-purple-100 text-purple-700',
    Identity: 'bg-blue-100 text-blue-700',
    Documents: 'bg-amber-100 text-amber-700',
    Jobs: 'bg-emerald-100 text-emerald-700',
    Health: 'bg-red-100 text-red-700',
}

export default function BlogPage() {
    const featured = posts.find(p => p.featured)
    const rest = posts.filter(p => !p.featured)

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>AF</div>
                            <span className="font-black text-gray-900 text-sm">Afghan Stack</span>
                        </Link>
                        <span className="text-gray-300">|</span>
                        <span className="font-bold text-gray-900 text-sm">📝 Blog</span>
                    </div>
                    <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 font-medium">Dashboard</Link>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto px-4 py-10">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-gray-900 mb-3">Afghan Stack Blog</h1>
                    <p className="text-gray-500 text-lg">Updates, insights, and stories from Afghanistan's digital transformation</p>
                </div>

                {/* Featured post */}
                {featured && (
                    <div className="relative rounded-3xl overflow-hidden mb-8 shadow-xl p-8 md:p-10"
                        style={{ background: 'linear-gradient(135deg,#050D1A,#0A1628,#0D2137)' }}>
                        <div className="absolute inset-0 grid-pattern" />
                        <div className="relative">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold uppercase tracking-widest border border-green-500/20">Featured</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColors[featured.category]}`}>{featured.category}</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">{featured.title}</h2>
                            <p className="text-white/60 mb-5">{featured.excerpt}</p>
                            <div className="flex items-center gap-4">
                                <span className="text-white/40 text-sm">{featured.date}</span>
                                <span className="text-white/40 text-sm">·</span>
                                <span className="text-white/40 text-sm">{featured.readTime} read</span>
                                <button className="ml-auto px-5 py-2.5 bg-white text-gray-900 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all">
                                    Read More →
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Post grid */}
                <div className="grid sm:grid-cols-2 gap-5">
                    {rest.map(post => (
                        <div key={post.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all hover:border-green-200 group cursor-pointer">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl">{post.icon}</div>
                                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${categoryColors[post.category]}`}>{post.category}</span>
                            </div>
                            <h3 className="font-black text-gray-900 text-base mb-2 group-hover:text-green-700 transition-colors leading-snug">{post.title}</h3>
                            <p className="text-gray-500 text-sm mb-4 leading-relaxed">{post.excerpt}</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <span>{post.date}</span>
                                    <span>·</span>
                                    <span>{post.readTime} read</span>
                                </div>
                                <span className="text-xs font-bold text-green-600 group-hover:underline">Read →</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
