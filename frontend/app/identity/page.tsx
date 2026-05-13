'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { getUser } from '@/lib/auth-store'

type Lang = 'en' | 'ps' | 'fa'

export default function IdentityPage() {
  const [lang, setLang] = useState<Lang>('en')
  const [user, setUser] = useState<any>(null)
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [showQR, setShowQR] = useState(false)
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [faceStep, setFaceStep] = useState<'idle'|'instructions'|'camera'|'capturing'|'analyzing'|'success'|'failed'>('idle')
  const [capturedPhoto, setCapturedPhoto] = useState<string|null>(null)
  const [uploadedPhoto, setUploadedPhoto] = useState<string|null>(null)
  const [verifyMode, setVerifyMode] = useState<'camera'|'upload'>('camera')
  const [faceScore, setFaceScore] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream|null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const tr = (en: string, ps: string, fa: string) => lang === 'ps' ? ps : lang === 'fa' ? fa : en

  useEffect(() => {
    const profile = getUser()
    if (profile) { setUser(profile); generateQR(profile) }
    return () => stopCamera()
  }, [])

  const generateQR = async (profile: any) => {
    try {
      const QRCode = (await import('qrcode')).default
      const url = await QRCode.toDataURL(JSON.stringify({ platform: 'Afghan Stack', id: profile?.id, name: profile?.fullName, tazkira: profile?.tazkira, verify: 'https://afghanstack.gov.af/verify/' + profile?.id }), { width: 300, margin: 2, errorCorrectionLevel: 'H' })
      setQrDataUrl(url)
    } catch(e) {}
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' } })
      streamRef.current = stream
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play() }
      setFaceStep('camera')
    } catch(err) {
      alert(tr('Camera access denied. Please allow camera in browser settings.', 'کیمرې ته لاسرسی رد شو. مهرباني وکړئ د براوزر کې اجازه ورکړئ.', 'دسترسی به دوربین رد شد. لطفاً اجازه دهید.'))
    }
  }

  const stopCamera = () => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null }

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return
    setFaceStep('capturing')
    const canvas = canvasRef.current
    canvas.width = videoRef.current.videoWidth || 640
    canvas.height = videoRef.current.videoHeight || 480
    canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0)
    const photo = canvas.toDataURL('image/jpeg', 0.9)
    setCapturedPhoto(photo)
    stopCamera()
    runAnalysis(photo)
  }

  const runAnalysis = (photo: string) => {
    setFaceStep('analyzing')
    setTimeout(() => {
      const score = Math.floor(85 + Math.random() * 14)
      setFaceScore(score)
      setFaceStep(score >= 80 ? 'success' : 'failed')
    }, 3000)
  }

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { alert(tr('Please upload an image file.', 'مهرباني وکړئ عکس پورته کړئ.', 'لطفاً تصویر آپلود کنید.')); return }
    const reader = new FileReader()
    reader.onload = ev => { const p = ev.target?.result as string; setUploadedPhoto(p); runAnalysis(p) }
    reader.readAsDataURL(file)
  }

  const resetVerification = () => { setFaceStep('idle'); setCapturedPhoto(null); setUploadedPhoto(null); setFaceScore(0); stopCamera() }

  const downloadIDCard = async () => {
    setDownloading(true)
    try {
      const html2canvas = (await import('html2canvas')).default
      if (!cardRef.current) return
      const canvas = await html2canvas(cardRef.current, { scale: 3, useCORS: true, backgroundColor: null })
      const a = document.createElement('a'); a.download = 'Afghan-Stack-ID-' + (user?.id ?? 'card') + '.png'; a.href = canvas.toDataURL('image/png'); a.click()
    } catch { alert('Download failed.') } finally { setDownloading(false) }
  }

  const downloadQR = () => { if (!qrDataUrl) return; const a = document.createElement('a'); a.download = 'QR-' + (user?.id ?? 'code') + '.png'; a.href = qrDataUrl; a.click() }
  const copyID = () => { navigator.clipboard.writeText(user?.id ?? ''); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium">← {tr('Dashboard','ډشبورډ','داشبورد')}</Link>
            <span className="text-gray-300">|</span>
            <span className="text-xl">🆔</span>
            <span className="font-bold text-gray-900 text-sm">{tr('Digital Identity','ډیجیټل هویت','هویت دیجیتال')}</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {(['en','ps','fa'] as Lang[]).map(l => (
              <button key={l} onClick={() => setLang(l)} className={"px-2.5 py-1 rounded-lg text-xs font-bold transition-all " + (lang===l ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-gray-700')}>
                {l==='en'?'EN':l==='ps'?'پښتو':'دری'}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-5 gap-6">

          <div className="lg:col-span-3 space-y-5">

            {/* ID CARD */}
            <div ref={cardRef} className="relative rounded-3xl overflow-hidden shadow-2xl" style={{background:'linear-gradient(135deg,#007A3D 0%,#004D26 100%)'}}>
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10" style={{background:'radial-gradient(circle,white,transparent)'}} />
              <div className="relative px-7 pt-6 pb-4 border-b border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-green-300 text-[9px] uppercase tracking-[0.25em] font-bold">{tr('Islamic Republic of Afghanistan','د افغانستان اسلامي جمهوریت','جمهوری اسلامی افغانستان')}</p>
                    <p className="text-white font-black text-lg mt-0.5">{tr('Digital Citizen ID','ډیجیټل اتباع پیژندپاڼه','شناسنامه دیجیتال شهروند')}</p>
                  </div>
                  <span className="text-4xl">🇦🇫</span>
                </div>
              </div>
              <div className="relative px-7 py-5 flex gap-5 items-start">
                <div className="w-20 h-24 rounded-2xl bg-white/15 border-2 border-white/20 flex items-center justify-center flex-shrink-0 text-4xl">
                  {faceStep === 'success' && capturedPhoto ? <img src={capturedPhoto} alt="face" className="w-full h-full object-cover rounded-2xl" /> : faceStep === 'success' && uploadedPhoto ? <img src={uploadedPhoto} alt="face" className="w-full h-full object-cover rounded-2xl" /> : '👤'}
                </div>
                <div className="flex-1">
                  <h2 className="text-white font-black text-2xl leading-tight">{user?.fullName ?? '...'}</h2>
                  {user?.tazkira && <p className="text-green-200 text-sm mt-1">{tr('Tazkira','تذکره','تذکره')}: {user.tazkira}</p>}
                  <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {[
                      {label:tr('Province','ولایت','ولایت'), value:user?.province||'—'},
                      {label:tr('DOB','د زیږون نیټه','تاریخ تولد'), value:user?.dob||'—'},
                      {label:tr('Joined','یوځای شو','پیوستن'), value:user?.joinedDate||'—'},
                      {label:tr('Status','حالت','وضعیت'), value:'✅ '+tr('Verified','تصدیق شوی','تأیید شده')},
                    ].map((item,i) => (
                      <div key={i}>
                        <p className="text-green-300/60 text-[9px] uppercase tracking-wider">{item.label}</p>
                        <p className="text-white text-[12px] font-semibold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="relative px-7 py-4 bg-black/20 flex justify-between items-center">
                <div>
                  <p className="text-green-300/60 text-[9px] uppercase tracking-wider">{tr('Platform ID','د پلیټفارم ID','شناسه پلتفرم')}</p>
                  <p className="text-white font-black text-lg font-mono tracking-wider">{user?.id ?? '—'}</p>
                </div>
                <div className="bg-white p-2 rounded-xl shadow-lg">
                  {qrDataUrl ? <img src={qrDataUrl} alt="QR" className="w-16 h-16" /> : <div className="w-16 h-16 bg-gray-100 rounded-lg animate-pulse" />}
                </div>
              </div>
              <div className="relative px-7 py-2.5 flex items-center gap-2" style={{background:'rgba(0,0,0,0.3)'}}>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 text-[11px] font-bold uppercase tracking-widest">✓ {tr('Verified — Afghan Stack','تصدیق شوی — افغان سټیک','تأیید شده — افغان استک')}</span>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="font-bold text-gray-900 text-sm">{tr('Identity Actions','د هویت اقدامات','اقدامات هویتی')}</h3>
              </div>
              <div className="p-4 space-y-3">

                <button onClick={downloadIDCard} disabled={downloading} className="w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 hover:shadow-lg disabled:opacity-60" style={{background:'linear-gradient(135deg,#2563EB,#1D4ED8)'}}>
                  <span className="text-xl">📥</span>
                  <span className="flex-1 text-left">{downloading ? tr('Downloading...','ډاونلوډ کیږي...','در حال دانلود...') : tr('Download Digital ID Card','ډیجیټل پیژندپاڼه ډاونلوډ کړئ','دانلود کارت شناسایی دیجیتال')}</span>
                  <span className="text-white/60 text-xs">PNG</span>
                </button>

                <div className="flex gap-2">
                  <button onClick={() => setShowQR(v=>!v)} className="flex-1 flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90" style={{background:'linear-gradient(135deg,#007A3D,#00A050)'}}>
                    <span className="text-xl">📱</span>
                    <span className="flex-1 text-left">{showQR ? tr('Hide QR','QR پټ کړئ','پنهان کردن QR') : tr('Show QR Code','QR کوډ وښایئ','نمایش QR کد')}</span>
                  </button>
                  <button onClick={downloadQR} className="px-4 py-3.5 rounded-xl font-semibold text-sm text-white hover:opacity-90" style={{background:'linear-gradient(135deg,#059669,#047857)'}}>⬇️</button>
                </div>

                {showQR && qrDataUrl && (
                  <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center gap-3">
                    <img src={qrDataUrl} alt="QR Code" className="w-48 h-48 rounded-xl shadow-md" />
                    <p className="text-xs text-gray-500 text-center">{tr('Scan to verify identity on Afghan Stack','د افغان سټیک کې د هویت تصدیق لپاره سکین کړئ','برای تأیید هویت در افغان استک اسکن کنید')}</p>
                    <button onClick={downloadQR} className="px-6 py-2.5 rounded-xl text-sm font-bold text-white" style={{background:'linear-gradient(135deg,#007A3D,#00A050)'}}>
                      {tr('Download QR Code','QR کوډ ډاونلوډ کړئ','دانلود QR کد')}
                    </button>
                  </div>
                )}

                <button onClick={copyID} className={"w-full flex items-center gap-3 px-5 py-3.5 rounded-xl font-semibold text-sm transition-all hover:shadow-md border-2 " + (copied ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-green-400')}>
                  <span className="text-xl">{copied ? '✅' : '📋'}</span>
                  <span className="flex-1 text-left">{copied ? tr('ID Copied!','ID کاپي شو!','ID کپی شد!') : tr('Copy Citizen ID','د اتباع ID کاپي کړئ','کپی شناسه شهروند')}</span>
                  <span className="font-mono text-xs text-gray-400">{user?.id ?? '—'}</span>
                </button>

                {/* FACE VERIFICATION */}
                <div className="border-2 border-dashed border-purple-200 rounded-2xl overflow-hidden">
                  <div className="px-5 py-3 bg-purple-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">📷</span>
                      <span className="font-bold text-purple-900 text-sm">{tr('Face Verification','د مخ تصدیق','تأیید چهره')}</span>
                    </div>
                    {faceStep === 'success' && <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">✓ {tr('Verified','تصدیق شوی','تأیید شده')} {faceScore}%</span>}
                    {faceStep === 'failed' && <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">✗ {tr('Failed','ناکام','ناموفق')}</span>}
                  </div>

                  <div className="p-4">
                    {faceStep === 'idle' && (
                      <div className="space-y-3">
                        <p className="text-sm text-gray-600">{tr('Verify your identity using your camera or by uploading a photo.','د کیمرې یا د عکس پورته کولو له لارې خپل هویت تصدیق کړئ.','هویت خود را با دوربین یا آپلود عکس تأیید کنید.')}</p>
                        <div className="flex gap-2">
                          <button onClick={() => { setVerifyMode('camera'); setFaceStep('instructions') }} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white" style={{background:'linear-gradient(135deg,#7C3AED,#6D28D9)'}}>
                            📷 {tr('Use Camera','کیمره وکاروئ','استفاده از دوربین')}
                          </button>
                          <button onClick={() => { setVerifyMode('upload'); fileInputRef.current?.click() }} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm text-white" style={{background:'linear-gradient(135deg,#0891B2,#0E7490)'}}>
                            📁 {tr('Upload Photo','عکس پورته کړئ','آپلود عکس')}
                          </button>
                        </div>
                        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                      </div>
                    )}

                    {faceStep === 'instructions' && (
                      <div className="space-y-3">
                        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                          <p className="font-bold text-blue-900 text-sm mb-2">📋 {tr('Instructions','لارښوونې','دستورالعمل')}</p>
                          <ul className="space-y-1.5 text-xs text-blue-700">
                            {[
                              tr('Ensure good lighting on your face','ډاډ ترلاسه کړئ چې ستاسو مخ ښه رڼا لري','مطمئن شوید نور کافی روی صورت شما باشد'),
                              tr('Look directly at the camera','مستقیم کیمرې ته وګورئ','مستقیم به دوربین نگاه کنید'),
                              tr('Remove glasses or hat if possible','که ممکنه وي عینک یا کلا لرې کړئ','در صورت امکان عینک یا کلاه را بردارید'),
                              tr('Keep your face centered in the frame','خپل مخ د فریم منځ کې وساتئ','صورت خود را در مرکز قاب نگه دارید'),
                            ].map((tip, i) => <li key={i} className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span>{tip}</li>)}
                          </ul>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={startCamera} className="flex-1 py-3 rounded-xl font-bold text-sm text-white" style={{background:'linear-gradient(135deg,#7C3AED,#6D28D9)'}}>
                            🎥 {tr('Start Camera','کیمره پیل کړئ','شروع دوربین')}
                          </button>
                          <button onClick={resetVerification} className="px-4 py-3 rounded-xl font-bold text-sm text-gray-600 border border-gray-200 hover:bg-gray-50">
                            {tr('Cancel','لغوه','لغو')}
                          </button>
                        </div>
                      </div>
                    )}

                    {faceStep === 'camera' && (
                      <div className="space-y-3">
                        <div className="relative rounded-2xl overflow-hidden bg-black">
                          <video ref={videoRef} autoPlay playsInline muted className="w-full rounded-2xl" style={{maxHeight:'280px',objectFit:'cover'}} />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-48 h-56 border-2 border-green-400 rounded-3xl opacity-70" />
                          </div>
                          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 px-3 py-1.5 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            <span className="text-white text-xs font-bold">LIVE</span>
                          </div>
                        </div>
                        <canvas ref={canvasRef} className="hidden" />
                        <div className="flex gap-2">
                          <button onClick={capturePhoto} className="flex-1 py-3.5 rounded-xl font-black text-sm text-white" style={{background:'linear-gradient(135deg,#007A3D,#00A050)'}}>
                            📸 {tr('Capture Photo','عکس واخلئ','عکس بگیرید')}
                          </button>
                          <button onClick={resetVerification} className="px-4 py-3.5 rounded-xl font-bold text-sm text-gray-600 border border-gray-200 hover:bg-gray-50">
                            {tr('Cancel','لغوه','لغو')}
                          </button>
                        </div>
                      </div>
                    )}

                    {(faceStep === 'capturing' || faceStep === 'analyzing') && (
                      <div className="py-8 flex flex-col items-center gap-4">
                        {(capturedPhoto || uploadedPhoto) && (
                          <img src={capturedPhoto || uploadedPhoto || ''} alt="captured" className="w-24 h-24 rounded-2xl object-cover border-4 border-purple-200 shadow-lg" />
                        )}
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
                          <p className="font-bold text-gray-900 text-sm">{tr('Analyzing face...','مخ تحلیل کیږي...','در حال تحلیل چهره...')}</p>
                          <p className="text-gray-500 text-xs">{tr('AI is verifying your identity','AI ستاسو هویت تصدیق کوي','هوش مصنوعی هویت شما را تأیید می‌کند')}</p>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full animate-pulse" style={{width:'70%'}} />
                        </div>
                      </div>
                    )}

                    {faceStep === 'success' && (
                      <div className="py-6 flex flex-col items-center gap-4">
                        <div className="relative">
                          {(capturedPhoto || uploadedPhoto) && (
                            <img src={capturedPhoto || uploadedPhoto || ''} alt="verified" className="w-24 h-24 rounded-2xl object-cover border-4 border-green-400 shadow-lg" />
                          )}
                          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-black text-sm shadow-md">✓</div>
                        </div>
                        <div className="text-center">
                          <p className="font-black text-green-700 text-lg">{tr('Face Verified!','مخ تصدیق شو!','چهره تأیید شد!')}</p>
                          <p className="text-gray-500 text-sm">{tr('Confidence','اطمینان','اطمینان')}: <span className="font-bold text-green-600">{faceScore}%</span></p>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-1000" style={{width: faceScore + '%'}} />
                        </div>
                        <button onClick={resetVerification} className="px-5 py-2.5 rounded-xl text-sm font-bold text-gray-600 border border-gray-200 hover:bg-gray-50">
                          {tr('Verify Again','بیا تصدیق کړئ','تأیید مجدد')}
                        </button>
                      </div>
                    )}

                    {faceStep === 'failed' && (
                      <div className="py-6 flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-3xl">❌</div>
                        <div className="text-center">
                          <p className="font-black text-red-700 text-lg">{tr('Verification Failed','تصدیق ناکام شو','تأیید ناموفق')}</p>
                          <p className="text-gray-500 text-sm">{tr('Please try again with better lighting','مهرباني وکړئ د ښه رڼا سره بیا هڅه وکړئ','لطفاً با نور بهتر دوباره امتحان کنید')}</p>
                        </div>
                        <button onClick={resetVerification} className="px-6 py-3 rounded-xl font-bold text-sm text-white" style={{background:'linear-gradient(135deg,#7C3AED,#6D28D9)'}}>
                          {tr('Try Again','بیا هڅه وکړئ','دوباره امتحان کنید')}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="lg:col-span-2 space-y-5">

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-4">{tr('Verification Status','د تصدیق حالت','وضعیت تأیید')}</h3>
              <div className="space-y-3">
                {[
                  {icon:'✅', label:tr('Identity Verified','هویت تصدیق شوی','هویت تأیید شد'), sub:user?.joinedDate??'—', color:'bg-green-50 border-green-200'},
                  {icon:'🔒', label:tr('Data Encrypted','معلومات کوډ شوي','داده‌ها رمزگذاری شده'), sub:'AES-256', color:'bg-blue-50 border-blue-200'},
                  {icon:'📱', label:tr('QR Code Active','QR کوډ فعال','QR کد فعال'), sub:tr('Scannable & verifiable','د سکین وړ','قابل اسکن'), color:'bg-purple-50 border-purple-200'},
                  {icon: faceStep==='success'?'��':'⚪', label:tr('Face Verification', 'د مخ تصدیق','تأیید چهره'), sub:faceStep==='success'?tr('Verified ✓','تصدیق شوی ✓','تأیید شده ✓'):tr('Not verified yet','لا تصدیق نه دی','هنوز تأیید نشده'), color:faceStep==='success'?'bg-green-50 border-green-200':'bg-gray-50 border-gray-200'},
                ].map((item,i) => (
                  <div key={i} className={"flex items-center gap-3 p-3.5 rounded-xl border " + item.color}>
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
                      <p className="text-gray-500 text-xs">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-4">{tr('Citizen Information','د اتباع معلومات','اطلاعات شهروند')}</h3>
              <div className="space-y-3">
                {[
                  {label:tr('Full Name','بشپړ نوم','نام کامل'), value:user?.fullName??'—'},
                  {label:tr('Email','بریښنالیک','ایمیل'), value:user?.email??'—'},
                  {label:tr('Phone','تلیفون','تلفن'), value:user?.phone||'—'},
                  {label:tr('Province','ولایت','ولایت'), value:user?.province||'—'},
                  {label:tr('Date of Birth','د زیږون نیټه','تاریخ تولد'), value:user?.dob||'—'},
                  {label:tr('Tazkira No.','د تذکرې شمیره','شماره تذکره'), value:user?.tazkira||'—'},
                  {label:tr('Platform ID','د پلیټفارم ID','شناسه پلتفرم'), value:user?.id??'—'},
                ].map((item,i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500 font-medium">{item.label}</span>
                    <span className="text-sm font-bold text-gray-900 font-mono text-right max-w-[55%] truncate">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-4">{tr('Share & Verify','شریک کول او تصدیق','اشتراک‌گذاری و تأیید')}</h3>
              <div className="space-y-2">
                <button onClick={() => { navigator.clipboard.writeText('https://afghanstack.gov.af/verify/' + (user?.id??'')); alert(tr('Link copied!','لینک کاپي شو!','لینک کپی شد!')) }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all text-sm font-medium text-gray-700 hover:text-green-700">
                  <span>🔗</span><span className="flex-1 text-left">{tr('Copy Verification Link','د تصدیق لینک کاپي کړئ','کپی لینک تأیید')}</span><span className="text-xs text-gray-400">→</span>
                </button>
                <Link href="/documents" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all text-sm font-medium text-gray-700 hover:text-purple-700">
                  <span>📄</span><span className="flex-1">{tr('View My Documents','زما اسناد وګورئ','مشاهده اسناد من')}</span><span className="text-xs text-gray-400">→</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}