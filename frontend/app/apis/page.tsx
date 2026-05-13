'use client'
import Link from 'next/link'
import { useState } from 'react'

const apis = [
    {
        name: 'Identity API',
        version: 'v1.0',
        status: 'stable',
        icon: '🆔',
        color: '#2563EB',
        desc: 'Verify citizen identity, generate QR codes, and manage biometric data.',
        endpoints: [
            { method: 'POST', path: '/api/v1/citizens/', desc: 'Create citizen profile' },
            { method: 'GET', path: '/api/v1/citizens/{id}', desc: 'Get citizen by ID' },
            { method: 'POST', path: '/api/v1/citizens/{id}/verify-identity', desc: 'Face verification' },
            { method: 'GET', path: '/api/v1/citizens/{id}/qr-code', desc: 'Generate QR code' },
        ],
    },
    {
        name: 'Documents API',
        version: 'v1.0',
        status: 'stable',
        icon: '📄',
        color: '#D97706',
        desc: 'Upload, store, verify, and OCR-scan citizen documents securely.',
        endpoints: [
            { method: 'POST', path: '/api/v1/documents/upload', desc: 'Upload document' },
            { method: 'GET', path: '/api/v1/documents/', desc: 'List documents' },
            { method: 'POST', path: '/api/v1/documents/ocr', desc: 'OCR text extraction' },
            { method: 'POST', path: '/api/v1/documents/{id}/verify', desc: 'Verify document' },
        ],
    },
    {
        name: 'AI Assistant API',
        version: 'v1.0',
        status: 'stable',
        icon: '🤖',
        color: '#7C3AED',
        desc: 'Multilingual AI chatbot supporting Pashto, Dari, and English.',
        endpoints: [
            { method: 'POST', path: '/api/v1/ai/chat', desc: 'Chat with AI assistant' },
            { method: 'WS', path: '/api/v1/ai/ws/chat', desc: 'WebSocket real-time chat' },
            { method: 'POST', path: '/api/v1/ai/translate', desc: 'Translate text' },
            { method: 'GET', path: '/api/v1/ai/services', desc: 'List available services' },
        ],
    },
    {
        name: 'Jobs API',
        version: 'v1.0',
        status: 'stable',
        icon: '💼',
        color: '#007A3D',
        desc: 'Job listings, applications, and AI-powered CV matching.',
        endpoints: [
            { method: 'GET', path: '/api/v1/jobs/', desc: 'List all jobs' },
            { method: 'POST', path: '/api/v1/jobs/{id}/apply', desc: 'Apply for job' },
            { method: 'POST', path: '/api/v1/jobs/match-cv', desc: 'AI CV matching' },
            { method: 'POST', path: '/api/v1/jobs/', desc: 'Create job posting' },
        ],
    },
    {
        name: 'Health API',
        version: 'v1.0',
        status: 'stable',
        icon: '🏥',
        color: '#0891B2',
        desc: 'Digital health records, vaccinations, and medical reports.',
        endpoints: [
            { method: 'POST', path: '/api/v1/health/vaccinations', desc: 'Add vaccination' },
            { method: 'GET', path: '/api/v1/health/records', desc: 'List health records' },
            { method: 'GET', path: '/api/v1/health/vaccination-card', desc: 'Get digital card' },
            { method: 'POST', path: '/api/v1/health/records', desc: 'Create health record' },
        ],
    },
    {
        name: 'Education API',
        version: 'v1.0',
        status: 'stable',
        icon: '🎓',
        color: '#DC2626',
        desc: 'Education records, scholarships, and certificate verification.',
        endpoints: [
            { method: 'POST', path: '/api/v1/education/records', desc: 'Add education record' },
            { method: 'GET', path: '/api/v1/education/scholarships', desc: 'List scholarships' },
            { method: 'POST', path: '/api/v1/education/verify-certificate', desc: 'Verify certificate' },
            { method: 'GET', path: '/api/v1/education/records', desc: 'List records' },
        ],
    },
]

const methodColors: Record<string, string> = {
    GET: 'bg-green-100 text-green-700',
    POST: 'bg-blue-100 text-blue-700',
    PUT: 'bg-amber-100 text-amber-700',
    DELETE: 'bg-red-100 text-red-700',
    WS: 'bg-purple-100 text-purple-700',
}

export default function APIsPage() {
    const [expanded, setExpanded] = useState<number | null>(null)
    const [copied, setCopied] = useState('')

    const copyEndpoint = (path: string) => {
        navigator.clipboard.writeText(`http://localhost:8000${path}`)
        setCopied(path)
        setTimeout(() => setCopied(''), 2000)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* NAV */}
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
                        <span className="font-bold text-gray-900 text-sm">⚡ APIs & SDKs</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <a href="http://localhost:8000/api/docs" target="_blank" rel="noopener noreferrer"
                            className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                            Live API Docs →
                        </a>
                        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 font-medium">Dashboard</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 py-10">
                {/* Hero */}
                <div className="relative rounded-3xl overflow-hidden p-10 mb-10 shadow-xl text-center"
                    style={{ background: 'linear-gradient(135deg,#050D1A,#0A1628,#0D2137)' }}>
                    <div className="absolute inset-0 grid-pattern" />
                    <div className="relative">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/60 text-xs font-bold uppercase tracking-widest mb-5">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            Open REST APIs
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Afghan Stack APIs</h1>
                        <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
                            Open, documented APIs for developers to build on top of Afghanistan's Digital Public Infrastructure.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <a href="http://localhost:8000/api/docs" target="_blank" rel="noopener noreferrer"
                                className="px-6 py-3 rounded-xl font-bold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
                                📚 Swagger UI →
                            </a>
                            <a href="http://localhost:8000/api/redoc" target="_blank" rel="noopener noreferrer"
                                className="px-6 py-3 rounded-xl font-bold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
                                📖 ReDoc →
                            </a>
                            <Link href="/docs"
                                className="px-6 py-3 rounded-xl font-bold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
                                🔧 Documentation →
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Base URL */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-xl flex-shrink-0">🌐</div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Base URL</p>
                        <code className="text-sm font-mono text-gray-900 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                            http://localhost:8000/api/v1
                        </code>
                    </div>
                    <button onClick={() => { navigator.clipboard.writeText('http://localhost:8000/api/v1'); setCopied('base') }}
                        className="px-4 py-2 rounded-xl text-xs font-bold border border-gray-200 hover:bg-gray-50 transition-all text-gray-600">
                        {copied === 'base' ? '✓ Copied!' : '📋 Copy'}
                    </button>
                </div>

                {/* API Cards */}
                <div className="space-y-4">
                    {apis.map((api, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                            {/* Header */}
                            <button onClick={() => setExpanded(expanded === i ? null : i)}
                                className="w-full p-6 flex items-center gap-4 text-left hover:bg-gray-50/50 transition-colors">
                                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                                    style={{ background: `${api.color}15` }}>
                                    {api.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h3 className="font-black text-gray-900 text-base">{api.name}</h3>
                                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">{api.status}</span>
                                        <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-[10px] font-mono">{api.version}</span>
                                    </div>
                                    <p className="text-gray-500 text-sm mt-0.5">{api.desc}</p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <span className="text-xs text-gray-400">{api.endpoints.length} endpoints</span>
                                    <span className={`text-gray-400 transition-transform ${expanded === i ? 'rotate-180' : ''}`}>▼</span>
                                </div>
                            </button>

                            {/* Endpoints */}
                            {expanded === i && (
                                <div className="border-t border-gray-50">
                                    {api.endpoints.map((ep, j) => (
                                        <div key={j} className="flex items-center gap-4 px-6 py-3.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 group">
                                            <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black w-14 text-center flex-shrink-0 ${methodColors[ep.method]}`}>
                                                {ep.method}
                                            </span>
                                            <code className="text-sm font-mono text-gray-700 flex-1">{ep.path}</code>
                                            <span className="text-xs text-gray-500 hidden md:block">{ep.desc}</span>
                                            <button onClick={() => copyEndpoint(ep.path)}
                                                className="opacity-0 group-hover:opacity-100 px-3 py-1 rounded-lg text-xs font-bold border border-gray-200 hover:bg-white transition-all text-gray-600">
                                                {copied === ep.path ? '✓' : '📋'}
                                            </button>
                                        </div>
                                    ))}
                                    <div className="px-6 py-4 bg-gray-50/50">
                                        <a href="http://localhost:8000/api/docs" target="_blank" rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold transition-all hover:underline"
                                            style={{ color: api.color }}>
                                            Try in Swagger UI →
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Auth section */}
                <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="font-black text-gray-900 text-lg mb-4">🔐 Authentication</h3>
                    <p className="text-gray-600 text-sm mb-4">All API endpoints require a Bearer token in the Authorization header:</p>
                    <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm text-green-400 mb-4">
                        <p className="text-gray-500 text-xs mb-2"># Get token</p>
                        <p>POST /api/v1/auth/login</p>
                        <p className="text-gray-500 mt-2 text-xs"># Use token</p>
                        <p>Authorization: Bearer {'<your_token>'}</p>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/auth/register"
                            className="px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                            style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                            Get API Access →
                        </Link>
                        <a href="http://localhost:8000/api/docs" target="_blank" rel="noopener noreferrer"
                            className="px-5 py-2.5 rounded-xl font-bold text-sm text-gray-700 border border-gray-200 hover:bg-gray-50 transition-all">
                            Try Live →
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
