'use client'
import Link from 'next/link'
import { useState } from 'react'

const sections = [
    {
        id: 'getting-started',
        title: 'Getting Started',
        icon: '🚀',
        content: [
            { title: 'Quick Start', desc: 'Get Afghan Stack running in 5 minutes', href: '#quickstart' },
            { title: 'Installation', desc: 'Install dependencies and configure environment', href: '#install' },
            { title: 'Authentication', desc: 'Set up JWT authentication', href: '#auth' },
            { title: 'First API Call', desc: 'Make your first API request', href: '#first-call' },
        ],
    },
    {
        id: 'identity',
        title: 'Digital Identity',
        icon: '🆔',
        content: [
            { title: 'Citizen Registration', desc: 'Register a new citizen profile', href: '#citizen-reg' },
            { title: 'QR Code Generation', desc: 'Generate and verify QR codes', href: '#qr-code' },
            { title: 'Face Verification', desc: 'Biometric face recognition', href: '#face-verify' },
            { title: 'Tazkira Integration', desc: 'National ID verification', href: '#tazkira' },
        ],
    },
    {
        id: 'documents',
        title: 'Document Vault',
        icon: '📄',
        content: [
            { title: 'Upload Documents', desc: 'Securely upload citizen documents', href: '#upload' },
            { title: 'OCR Extraction', desc: 'AI-powered text extraction', href: '#ocr' },
            { title: 'Document Verification', desc: 'Verify document authenticity', href: '#verify' },
            { title: 'Encryption', desc: 'AES-256 document encryption', href: '#encryption' },
        ],
    },
    {
        id: 'ai',
        title: 'AI Services',
        icon: '🤖',
        content: [
            { title: 'Multilingual Chat', desc: 'Pashto, Dari, English AI assistant', href: '#chat' },
            { title: 'Language Detection', desc: 'Auto-detect input language', href: '#lang-detect' },
            { title: 'Translation API', desc: 'Translate between languages', href: '#translate' },
            { title: 'WebSocket Chat', desc: 'Real-time chat integration', href: '#websocket' },
        ],
    },
]

const codeExamples = {
    register: `// Register a new citizen
const response = await fetch('http://localhost:8000/api/v1/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'ahmad@example.com',
    password: 'SecurePass123',
    phone_number: '+93700000000'
  })
})
const data = await response.json()
console.log(data) // { message: "User registered successfully" }`,

    login: `// Login and get token
const response = await fetch('http://localhost:8000/api/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: 'username=ahmad@example.com&password=SecurePass123'
})
const { access_token } = await response.json()`,

    chat: `// Chat with AI Assistant
const response = await fetch('http://localhost:8000/api/v1/ai/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': \`Bearer \${access_token}\`
  },
  body: JSON.stringify({
    message: 'How do I apply for a passport?',
    language: 'english'
  })
})
const { response: aiReply } = await response.json()`,
}

export default function DocsPage() {
    const [activeSection, setActiveSection] = useState('getting-started')
    const [activeCode, setActiveCode] = useState<keyof typeof codeExamples>('register')
    const [copied, setCopied] = useState(false)

    const copyCode = () => {
        navigator.clipboard.writeText(codeExamples[activeCode])
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs"
                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>AF</div>
                            <span className="font-black text-gray-900 text-sm">Afghan Stack</span>
                        </Link>
                        <span className="text-gray-300">|</span>
                        <span className="font-bold text-gray-900 text-sm">📚 Documentation</span>
                    </div>
                    <div className="flex gap-3">
                        <Link href="/apis" className="text-sm text-gray-500 hover:text-gray-900 font-medium">APIs</Link>
                        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 font-medium">Dashboard</Link>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-20">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Contents</p>
                            <div className="space-y-1">
                                {sections.map(s => (
                                    <button key={s.id} onClick={() => setActiveSection(s.id)}
                                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${activeSection === s.id ? 'bg-green-50 text-green-700 font-bold' : 'text-gray-600 hover:bg-gray-50'
                                            }`}>
                                        <span>{s.icon}</span>
                                        <span>{s.title}</span>
                                    </button>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-100">
                                <a href="http://localhost:8000/api/docs" target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-bold text-white transition-all"
                                    style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                    ⚡ Live API Docs
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Main content */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Hero */}
                        <div className="relative rounded-3xl overflow-hidden p-8"
                            style={{ background: 'linear-gradient(135deg,#050D1A,#0A1628)' }}>
                            <div className="absolute inset-0 grid-pattern" />
                            <div className="relative">
                                <h1 className="text-3xl font-black text-white mb-2">Afghan Stack Documentation</h1>
                                <p className="text-white/60">Everything you need to build on Afghanistan's Digital Public Infrastructure.</p>
                            </div>
                        </div>

                        {/* Active section */}
                        {sections.filter(s => s.id === activeSection).map(section => (
                            <div key={section.id}>
                                <h2 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
                                    <span>{section.icon}</span> {section.title}
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                                    {section.content.map((item, i) => (
                                        <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all hover:border-green-200 group cursor-pointer">
                                            <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-green-700 transition-colors">{item.title}</h4>
                                            <p className="text-gray-500 text-xs">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Code examples */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                                <h3 className="font-bold text-gray-900 text-sm">Code Examples</h3>
                                <div className="flex gap-1.5 bg-gray-100 rounded-xl p-1">
                                    {(Object.keys(codeExamples) as Array<keyof typeof codeExamples>).map(key => (
                                        <button key={key} onClick={() => setActiveCode(key)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${activeCode === key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                                }`}>
                                            {key}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <pre className="bg-gray-950 text-green-400 p-6 text-xs font-mono overflow-x-auto leading-relaxed">
                                    {codeExamples[activeCode]}
                                </pre>
                                <button onClick={copyCode}
                                    className="absolute top-3 right-3 px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 text-white hover:bg-white/20 transition-all border border-white/10">
                                    {copied ? '✓ Copied!' : '📋 Copy'}
                                </button>
                            </div>
                        </div>

                        {/* Quick links */}
                        <div className="grid sm:grid-cols-3 gap-4">
                            {[
                                { icon: '⚡', title: 'Live API Docs', desc: 'Interactive Swagger UI', href: 'http://localhost:8000/api/docs', external: true },
                                { icon: '🔧', title: 'APIs Reference', desc: 'All endpoints listed', href: '/apis', external: false },
                                { icon: '💻', title: 'GitHub', desc: 'Open source code', href: 'https://github.com', external: true },
                            ].map((item, i) => (
                                item.external
                                    ? <a key={i} href={item.href} target="_blank" rel="noopener noreferrer"
                                        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all hover:border-green-200 group block">
                                        <div className="text-2xl mb-2">{item.icon}</div>
                                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{item.title}</h4>
                                        <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                                    </a>
                                    : <Link key={i} href={item.href}
                                        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all hover:border-green-200 group block">
                                        <div className="text-2xl mb-2">{item.icon}</div>
                                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{item.title}</h4>
                                        <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                                    </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
