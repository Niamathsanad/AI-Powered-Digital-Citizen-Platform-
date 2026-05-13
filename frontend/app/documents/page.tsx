'use client'

import { useState, useRef, useCallback } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'ps' | 'fa'

interface Doc {
    id: number
    name: string
    type: string
    status: 'verified' | 'pending' | 'rejected'
    date: string
    size: string
    icon: string
    file?: File
    preview?: string
}

const initialDocs: Doc[] = [
    { id: 1, name: 'National ID (Tazkira)', type: 'tazkira', status: 'verified', date: '2026-01-15', size: '1.2 MB', icon: '🪪' },
    { id: 2, name: 'Passport', type: 'passport', status: 'verified', date: '2025-06-20', size: '2.4 MB', icon: '📘' },
    { id: 3, name: 'University Degree', type: 'degree', status: 'pending', date: '2026-05-01', size: '3.1 MB', icon: '🎓' },
]

const docTypes = [
    { value: 'tazkira', en: 'Tazkira (National ID)', ps: 'تذکره (ملي پیژندنه)', fa: 'تذکره (شناسنامه ملی)' },
    { value: 'passport', en: 'Passport', ps: 'پاسپورټ', fa: 'پاسپورت' },
    { value: 'birth', en: 'Birth Certificate', ps: 'د زیږون سند', fa: 'سند تولد' },
    { value: 'degree', en: 'University Degree', ps: 'د پوهنتون سند', fa: 'مدرک دانشگاهی' },
    { value: 'diploma', en: 'Diploma / Certificate', ps: 'ډیپلوم / سند', fa: 'دیپلم / گواهینامه' },
    { value: 'medical', en: 'Medical Report', ps: 'طبي راپور', fa: 'گزارش پزشکی' },
    { value: 'vaccine', en: 'Vaccination Card', ps: 'د واکسین کارت', fa: 'کارت واکسیناسیون' },
    { value: 'other', en: 'Other', ps: 'نور', fa: 'سایر' },
]

export default function DocumentsPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [docs, setDocs] = useState<Doc[]>(initialDocs)
    const [docType, setDocType] = useState('tazkira')
    const [dragActive, setDragActive] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)
    const [uploadDone, setUploadDone] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [viewDoc, setViewDoc] = useState<Doc | null>(null)
    const [ocrResult, setOcrResult] = useState<string | null>(null)
    const [ocrLoading, setOcrLoading] = useState(false)
    const [filter, setFilter] = useState<'all' | 'verified' | 'pending'>('all')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    /* ── File selection ── */
    const handleFile = (file: File) => {
        setSelectedFile(file)
        setUploadDone(false)
        if (file.type.startsWith('image/')) {
            const reader = new FileReader()
            reader.onload = e => setPreview(e.target?.result as string)
            reader.readAsDataURL(file)
        } else {
            setPreview(null)
        }
    }

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setDragActive(false)
        const file = e.dataTransfer.files[0]
        if (file) handleFile(file)
    }, [])

    /* ── Upload simulation ── */
    const handleUpload = () => {
        if (!selectedFile) return
        setUploading(true)
        setUploadProgress(0)

        const interval = setInterval(() => {
            setUploadProgress(p => {
                if (p >= 100) {
                    clearInterval(interval)
                    setUploading(false)
                    setUploadDone(true)

                    const typeLabel = docTypes.find(d => d.value === docType)
                    const newDoc: Doc = {
                        id: Date.now(),
                        name: typeLabel?.en ?? selectedFile.name,
                        type: docType,
                        status: 'pending',
                        date: new Date().toISOString().split('T')[0],
                        size: `${(selectedFile.size / 1024 / 1024).toFixed(1)} MB`,
                        icon: '📄',
                        file: selectedFile,
                        preview: preview ?? undefined,
                    }
                    setDocs(prev => [newDoc, ...prev])
                    setSelectedFile(null)
                    setPreview(null)
                    return 100
                }
                return p + 10
            })
        }, 200)
    }

    /* ── Download document ── */
    const downloadDoc = (doc: Doc) => {
        if (doc.file) {
            const url = URL.createObjectURL(doc.file)
            const a = document.createElement('a')
            a.href = url
            a.download = doc.name
            a.click()
            URL.revokeObjectURL(url)
        } else {
            // For demo docs, create a text file
            const content = `Afghan Stack Document\n\nDocument: ${doc.name}\nType: ${doc.type}\nStatus: ${doc.status}\nDate: ${doc.date}\nCitizen: Ahmad Ahmadi\nID: AF-2026-001234`
            const blob = new Blob([content], { type: 'text/plain' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `${doc.name.replace(/\s+/g, '-')}.txt`
            a.click()
            URL.revokeObjectURL(url)
        }
    }

    /* ── Simulate OCR ── */
    const runOCR = (doc: Doc) => {
        setOcrLoading(true)
        setOcrResult(null)
        setTimeout(() => {
            setOcrLoading(false)
            setOcrResult(
                doc.type === 'tazkira'
                    ? `Name: Ahmad Ahmadi\nFather: Mohammad Ahmadi\nTazkira No: AF-1234-5678-90\nDOB: 01/01/1990\nProvince: Kabul\nIssued: 2020`
                    : doc.type === 'passport'
                        ? `Passport No: AF1234567\nName: AHMADI AHMAD\nNationality: AFG\nDOB: 01 JAN 1990\nExpiry: 01 JAN 2030`
                        : `Document Type: ${doc.type}\nName: Ahmad Ahmadi\nDate: ${doc.date}\nStatus: Extracted successfully`
            )
        }, 2000)
    }

    /* ── Delete doc ── */
    const deleteDoc = (id: number) => {
        if (confirm(tr('Delete this document?', 'دا سند حذف کړئ؟', 'این سند حذف شود؟'))) {
            setDocs(prev => prev.filter(d => d.id !== id))
        }
    }

    const filtered = docs.filter(d => filter === 'all' ? true : d.status === filter)

    return (
        <div className="min-h-screen bg-gray-50">

            {/* NAV */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">
                            ← {tr('Dashboard', 'ډشبورډ', 'داشبورد')}
                        </Link>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center gap-2">
                            <span className="text-xl">📄</span>
                            <span className="font-bold text-gray-900 text-sm">
                                {tr('Document Vault', 'د اسنادو خزانه', 'خزانه اسناد')}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-amber-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>
                </div>
            </nav>

            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-5 gap-6">

                    {/* ── LEFT: Upload ── */}
                    <div className="lg:col-span-2 space-y-5">

                        {/* Upload card */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <div className="px-5 py-4 border-b border-gray-50">
                                <h3 className="font-bold text-gray-900 text-sm">
                                    {tr('Upload Document', 'سند پورته کړئ', 'آپلود سند')}
                                </h3>
                            </div>
                            <div className="p-5 space-y-4">

                                {/* Doc type selector */}
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                                        {tr('Document Type', 'د سند ډول', 'نوع سند')}
                                    </label>
                                    <select value={docType} onChange={e => setDocType(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-gray-50">
                                        {docTypes.map(d => (
                                            <option key={d.value} value={d.value}>
                                                {lang === 'ps' ? d.ps : lang === 'fa' ? d.fa : d.en}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Drop zone */}
                                <div
                                    onDragEnter={() => setDragActive(true)}
                                    onDragLeave={() => setDragActive(false)}
                                    onDragOver={e => e.preventDefault()}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${dragActive
                                            ? 'border-amber-500 bg-amber-50'
                                            : selectedFile
                                                ? 'border-green-400 bg-green-50'
                                                : 'border-gray-200 hover:border-amber-400 hover:bg-amber-50/30'
                                        }`}>
                                    <input ref={fileInputRef} type="file"
                                        accept=".pdf,.jpg,.jpeg,.png,.docx"
                                        className="hidden"
                                        onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />

                                    {selectedFile ? (
                                        <div>
                                            {preview
                                                ? <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded-xl mx-auto mb-3 shadow-md" />
                                                : <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center text-3xl mx-auto mb-3">📄</div>
                                            }
                                            <p className="font-bold text-gray-900 text-sm">{selectedFile.name}</p>
                                            <p className="text-gray-500 text-xs mt-1">
                                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="text-5xl mb-3">☁️</div>
                                            <p className="font-semibold text-gray-700 text-sm mb-1">
                                                {tr('Drop file here or click to browse', 'دلته فایل واچوئ یا د لټون لپاره کلیک وکړئ', 'فایل را اینجا رها کنید یا کلیک کنید')}
                                            </p>
                                            <p className="text-gray-400 text-xs">PDF, JPG, PNG, DOCX — Max 10MB</p>
                                        </div>
                                    )}
                                </div>

                                {/* Upload progress */}
                                {uploading && (
                                    <div>
                                        <div className="flex justify-between text-xs text-gray-600 mb-1.5">
                                            <span>{tr('Uploading...', 'پورته کول...', 'در حال آپلود...')}</span>
                                            <span>{uploadProgress}%</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-200"
                                                style={{ width: `${uploadProgress}%` }} />
                                        </div>
                                    </div>
                                )}

                                {uploadDone && (
                                    <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-xl">
                                        <span className="text-green-600 text-lg">✅</span>
                                        <p className="text-green-700 text-sm font-semibold">
                                            {tr('Document uploaded successfully!', 'سند بریالیتوب سره پورته شو!', 'سند با موفقیت آپلود شد!')}
                                        </p>
                                    </div>
                                )}

                                {/* Upload button */}
                                <button onClick={handleUpload}
                                    disabled={!selectedFile || uploading}
                                    className="w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 hover:shadow-lg active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
                                    style={{ background: 'linear-gradient(135deg,#D97706,#B45309)' }}>
                                    {uploading
                                        ? tr('Uploading...', 'پورته کول...', 'در حال آپلود...')
                                        : tr('Upload & Encrypt', 'پورته کول او کوډ کول', 'آپلود و رمزگذاری')}
                                </button>
                            </div>
                        </div>

                        {/* Security info */}
                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100 p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-2xl">🔐</span>
                                <h4 className="font-bold text-amber-900 text-sm">
                                    {tr('Bank-Grade Security', 'د بانک کچه امنیت', 'امنیت درجه بانکی')}
                                </h4>
                            </div>
                            <div className="space-y-2">
                                {[
                                    tr('AES-256 encryption', 'AES-256 کوډ کول', 'رمزگذاری AES-256'),
                                    tr('Zero-knowledge storage', 'صفر پوهه ذخیره', 'ذخیره‌سازی بدون دانش'),
                                    tr('Consent-based sharing', 'د رضایت پر بنسټ شریکول', 'اشتراک‌گذاری مبتنی بر رضایت'),
                                    tr('Audit trail for all access', 'د ټولو لاسرسي لپاره پلټنه', 'ردیابی حسابرسی برای همه دسترسی‌ها'),
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2 text-xs text-amber-800">
                                        <span className="text-green-600">✓</span> {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT: Documents list ── */}
                    <div className="lg:col-span-3 space-y-5">

                        {/* Header + filters */}
                        <div className="flex items-center justify-between flex-wrap gap-3">
                            <div>
                                <h2 className="font-black text-gray-900 text-lg">
                                    {tr('My Documents', 'زما اسناد', 'اسناد من')}
                                </h2>
                                <p className="text-gray-500 text-xs mt-0.5">{docs.length} {tr('documents', 'اسناد', 'سند')}</p>
                            </div>
                            <div className="flex gap-1.5 bg-gray-100 rounded-xl p-1">
                                {(['all', 'verified', 'pending'] as const).map(f => (
                                    <button key={f} onClick={() => setFilter(f)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${filter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                            }`}>
                                        {f === 'all' ? tr('All', 'ټول', 'همه') : f === 'verified' ? tr('Verified', 'تصدیق شوي', 'تأیید شده') : tr('Pending', 'پاتې', 'در انتظار')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Document cards */}
                        <div className="space-y-3">
                            {filtered.map(doc => (
                                <div key={doc.id}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
                                    <div className="p-5 flex items-center gap-4">
                                        {/* Icon / preview */}
                                        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 bg-gray-50 border border-gray-100 overflow-hidden">
                                            {doc.preview
                                                ? <img src={doc.preview} alt="" className="w-full h-full object-cover" />
                                                : doc.icon}
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <h4 className="font-bold text-gray-900 text-sm">{doc.name}</h4>
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${doc.status === 'verified' ? 'bg-green-100 text-green-700'
                                                        : doc.status === 'pending' ? 'bg-amber-100 text-amber-700'
                                                            : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {doc.status === 'verified' ? tr('✓ Verified', '✓ تصدیق شوی', '✓ تأیید شده')
                                                        : doc.status === 'pending' ? tr('⏳ Pending', '⏳ پاتې', '⏳ در انتظار')
                                                            : tr('✗ Rejected', '✗ رد شوی', '✗ رد شده')}
                                                </span>
                                            </div>
                                            <p className="text-gray-400 text-xs mt-0.5">{doc.date} · {doc.size}</p>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            {/* View */}
                                            <button onClick={() => setViewDoc(viewDoc?.id === doc.id ? null : doc)}
                                                className="w-9 h-9 rounded-xl bg-blue-50 hover:bg-blue-100 flex items-center justify-center text-blue-600 transition-colors text-sm"
                                                title={tr('View', 'وګورئ', 'مشاهده')}>
                                                👁️
                                            </button>
                                            {/* OCR */}
                                            <button onClick={() => { setViewDoc(doc); runOCR(doc) }}
                                                className="w-9 h-9 rounded-xl bg-purple-50 hover:bg-purple-100 flex items-center justify-center text-purple-600 transition-colors text-sm"
                                                title={tr('Scan with AI', 'د AI سره سکین', 'اسکن با هوش مصنوعی')}>
                                                🔍
                                            </button>
                                            {/* Download */}
                                            <button onClick={() => downloadDoc(doc)}
                                                className="w-9 h-9 rounded-xl bg-green-50 hover:bg-green-100 flex items-center justify-center text-green-600 transition-colors text-sm"
                                                title={tr('Download', 'ډاونلوډ', 'دانلود')}>
                                                ⬇️
                                            </button>
                                            {/* Delete */}
                                            <button onClick={() => deleteDoc(doc.id)}
                                                className="w-9 h-9 rounded-xl bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 transition-colors text-sm"
                                                title={tr('Delete', 'حذف', 'حذف')}>
                                                🗑️
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded view */}
                                    {viewDoc?.id === doc.id && (
                                        <div className="border-t border-gray-50 p-5 bg-gray-50/50">
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {/* Preview */}
                                                <div>
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                                                        {tr('Document Preview', 'د سند مخکتنه', 'پیش‌نمایش سند')}
                                                    </p>
                                                    {doc.preview
                                                        ? <img src={doc.preview} alt="" className="w-full rounded-xl border border-gray-200 shadow-sm" />
                                                        : (
                                                            <div className="h-32 bg-white rounded-xl border border-gray-200 flex items-center justify-center">
                                                                <div className="text-center">
                                                                    <div className="text-4xl mb-2">{doc.icon}</div>
                                                                    <p className="text-xs text-gray-400">{doc.name}</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                </div>

                                                {/* OCR result */}
                                                <div>
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                                                        {tr('AI OCR Extraction', 'د AI OCR استخراج', 'استخراج OCR هوش مصنوعی')}
                                                    </p>
                                                    {ocrLoading ? (
                                                        <div className="h-32 bg-white rounded-xl border border-gray-200 flex items-center justify-center">
                                                            <div className="text-center">
                                                                <div className="text-3xl mb-2 animate-spin">🔍</div>
                                                                <p className="text-xs text-gray-400">
                                                                    {tr('Scanning document...', 'سند سکین کیږي...', 'در حال اسکن سند...')}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ) : ocrResult ? (
                                                        <pre className="h-32 bg-white rounded-xl border border-gray-200 p-3 text-xs text-gray-700 overflow-auto whitespace-pre-wrap font-mono">
                                                            {ocrResult}
                                                        </pre>
                                                    ) : (
                                                        <div className="h-32 bg-white rounded-xl border border-dashed border-gray-200 flex items-center justify-center">
                                                            <button onClick={() => runOCR(doc)}
                                                                className="px-4 py-2 rounded-xl text-xs font-bold text-white transition-all"
                                                                style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
                                                                🤖 {tr('Run AI Scan', 'د AI سکین چلوئ', 'اجرای اسکن هوش مصنوعی')}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Download button in expanded */}
                                            <button onClick={() => downloadDoc(doc)}
                                                className="mt-4 w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                                                style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                                ⬇️ {tr('Download Document', 'سند ډاونلوډ کړئ', 'دانلود سند')}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {filtered.length === 0 && (
                                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                                    <div className="text-5xl mb-3">📭</div>
                                    <p className="text-gray-500 font-medium">
                                        {tr('No documents found', 'هیڅ سند ونه موندل شو', 'هیچ سندی یافت نشد')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
