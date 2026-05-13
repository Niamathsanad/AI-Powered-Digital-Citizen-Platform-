'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'ps' | 'fa'

interface Message {
    id: number
    text: string
    sender: 'user' | 'ai'
    time: string
    lang: Lang
}

const quickReplies = {
    en: ['How to apply for passport?', 'Check visa status', 'Find scholarships', 'Health services', 'Job opportunities', 'Document verification'],
    ps: ['د پاسپورټ لپاره غوښتنلیک؟', 'د ویزې حالت وګورئ', 'بورسیې ومومئ', 'روغتیایي خدمتونه', 'د کار فرصتونه', 'د سند تصدیق'],
    fa: ['درخواست پاسپورت؟', 'بررسی وضعیت ویزا', 'یافتن بورسیه', 'خدمات بهداشتی', 'فرصت‌های شغلی', 'تأیید سند'],
}

const aiResponses: Record<string, Record<Lang, string>> = {
    passport: {
        en: '📘 To apply for a passport:\n1. Visit your nearest passport office\n2. Bring your Tazkira (National ID)\n3. Bring 2 passport-size photos\n4. Fill the application form\n5. Pay the processing fee\n\nProcessing takes 7–14 business days.',
        ps: '📘 د پاسپورټ لپاره غوښتنلیک:\n۱. خپل نږدې پاسپورټ دفتر ته لاړ شئ\n۲. خپله تذکره (ملي پیژندنه) راوړئ\n۳. ۲ پاسپورټ اندازه عکسونه راوړئ\n۴. د غوښتنلیک فورمه ډکه کړئ\n۵. د پروسس فیس ورکړئ\n\nپروسس ۷–۱۴ کاري ورځې وخت نیسي.',
        fa: '📘 برای درخواست پاسپورت:\n۱. به نزدیک‌ترین دفتر پاسپورت مراجعه کنید\n۲. تذکره (شناسنامه ملی) خود را بیاورید\n۳. ۲ عکس پاسپورتی بیاورید\n۴. فرم درخواست را پر کنید\n۵. هزینه پردازش را پرداخت کنید\n\nپردازش ۷–۱۴ روز کاری طول می‌کشد.',
    },
    visa: {
        en: '✈️ For visa inquiries:\n1. Visit the embassy website\n2. Fill the online application\n3. Prepare required documents\n4. Schedule an appointment\n5. Attend the interview\n\nNeed help with a specific country?',
        ps: '✈️ د ویزې پوښتنو لپاره:\n۱. د سفارت ویبسایټ وګورئ\n۲. آنلاین غوښتنلیک ډک کړئ\n۳. اړین اسناد چمتو کړئ\n۴. ملاقات مهال وسمه کړئ\n۵. مرکه ته حاضر شئ\n\nایا د ځانګړي هیواد لپاره مرسته غواړئ؟',
        fa: '✈️ برای استعلام ویزا:\n۱. وب‌سایت سفارت را بررسی کنید\n۲. فرم آنلاین را پر کنید\n۳. اسناد مورد نیاز را آماده کنید\n۴. وقت ملاقات بگیرید\n۵. در مصاحبه شرکت کنید\n\nآیا برای کشور خاصی کمک می‌خواهید؟',
    },
    scholarship: {
        en: '🎓 Available scholarships:\n• Kabul University Merit Scholarship ($2,000/year)\n• Government STEM Scholarship ($3,000/year)\n• Women in Tech Grant ($1,500/year)\n• International Exchange Program (Full)\n\nVisit the Education section for details.',
        ps: '🎓 شتون لرونکي بورسیې:\n• د کابل پوهنتون د لیاقت بورس ($۲,۰۰۰/کال)\n• د حکومت STEM بورس ($۳,۰۰۰/کال)\n• د ټیکنالوژۍ کې د ښځو ګرانټ ($۱,۵۰۰/کال)\n• نړیوال تبادله پروګرام (بشپړ)\n\nتفصیلاتو لپاره د زده کړې برخه وګورئ.',
        fa: '🎓 بورسیه‌های موجود:\n• بورسیه شایستگی دانشگاه کابل ($۲,۰۰۰/سال)\n• بورسیه STEM دولتی ($۳,۰۰۰/سال)\n• کمک هزینه زنان در فناوری ($۱,۵۰۰/سال)\n• برنامه تبادله بین‌المللی (کامل)\n\nبرای جزئیات به بخش آموزش مراجعه کنید.',
    },
    health: {
        en: '🏥 Health services available:\n• Vaccination records & digital card\n• Medical report storage\n• Digital prescriptions\n• Nearest clinic finder\n• COVID-19 vaccination status\n\nVisit the Health section for your records.',
        ps: '🏥 روغتیایي خدمتونه:\n• د واکسین ریکارډونه او ډیجیټل کارت\n• د طبي راپور ذخیره\n• ډیجیټل نسخې\n• نږدې کلینیک موندل\n• د COVID-19 واکسین حالت\n\nخپلو ریکارډونو لپاره د روغتیا برخه وګورئ.',
        fa: '🏥 خدمات بهداشتی موجود:\n• سوابق واکسیناسیون و کارت دیجیتال\n• ذخیره گزارش پزشکی\n• نسخه‌های دیجیتال\n• یافتن نزدیک‌ترین کلینیک\n• وضعیت واکسیناسیون COVID-19\n\nبرای سوابق خود به بخش سلامت مراجعه کنید.',
    },
    job: {
        en: '💼 Job opportunities:\n• 24 new government jobs\n• 156 private sector jobs\n• 12 NGO positions\n• 8 remote opportunities\n• AI-powered CV matching available\n\nVisit the Job Portal for AI-matched jobs!',
        ps: '💼 د کار فرصتونه:\n• ۲۴ نوي حکومتي کارونه\n• ۱۵۶ د خصوصي سکتور کارونه\n• ۱۲ NGO دندې\n• ۸ ریموټ فرصتونه\n• د AI لخوا د CV سمون شتون لري\n\nد AI سره سمون شوو کارونو لپاره د کار پورټل وګورئ!',
        fa: '💼 فرصت‌های شغلی:\n• ۲۴ شغل جدید دولتی\n• ۱۵۶ شغل بخش خصوصی\n• ۱۲ موقعیت NGO\n• ۸ فرصت دورکاری\n• تطابق رزومه با هوش مصنوعی موجود است\n\nبرای مشاغل تطابق‌یافته با هوش مصنوعی به پورتال کار مراجعه کنید!',
    },
    document: {
        en: '📄 Document services:\n• Upload Tazkira, passport, certificates\n• AI-powered OCR text extraction\n• Instant verification\n• QR code generation\n• Secure encrypted storage\n\nVisit the Document Vault to get started.',
        ps: '📄 د سند خدمتونه:\n• تذکره، پاسپورټ، سندونه پورته کړئ\n• د AI لخوا OCR متن استخراج\n• فوري تصدیق\n• QR کوډ جوړول\n• خوندي کوډ شوي ذخیره\n\nپیل کولو لپاره د اسنادو خزانه وګورئ.',
        fa: '📄 خدمات اسناد:\n• آپلود تذکره، پاسپورت، گواهینامه‌ها\n• استخراج متن OCR با هوش مصنوعی\n• تأیید فوری\n• تولید QR کد\n• ذخیره‌سازی رمزگذاری شده امن\n\nبرای شروع به خزانه اسناد مراجعه کنید.',
    },
    default: {
        en: '👋 Hello! I\'m your Afghan Stack AI Assistant.\n\nI can help you with:\n• 🆔 Passport & Visa services\n• 🎓 Education & Scholarships\n• 🏥 Health records\n• 💼 Job opportunities\n• 📄 Document verification\n• 🇦🇫 Government services\n\nWhat would you like to know?',
        ps: '👋 سلام! زه ستاسو د افغان سټیک AI مرستیال یم.\n\nزه کولی شم ستاسو سره مرسته وکړم:\n• 🆔 پاسپورټ او ویزه خدمتونه\n• 🎓 زده کړه او بورسیې\n• 🏥 روغتیایي ریکارډونه\n• 💼 د کار فرصتونه\n• 📄 د سند تصدیق\n• 🇦🇫 حکومتي خدمتونه\n\nتاسو د کوم شي پوهیدل غواړئ؟',
        fa: '👋 سلام! من دستیار هوش مصنوعی افغان استک شما هستم.\n\nمی‌توانم در موارد زیر کمک کنم:\n• 🆔 خدمات پاسپورت و ویزا\n• 🎓 آموزش و بورسیه‌ها\n• 🏥 سوابق بهداشتی\n• 💼 فرصت‌های شغلی\n• 📄 تأیید اسناد\n• 🇦🇫 خدمات دولتی\n\nچه چیزی می‌خواهید بدانید؟',
    },
}

function getResponse(msg: string, lang: Lang): string {
    const lower = msg.toLowerCase()
    if (lower.includes('passport') || lower.includes('پاسپورټ') || lower.includes('پاسپورت')) return aiResponses.passport[lang]
    if (lower.includes('visa') || lower.includes('ویزه') || lower.includes('ویزا')) return aiResponses.visa[lang]
    if (lower.includes('scholarship') || lower.includes('بورس') || lower.includes('بورسیه')) return aiResponses.scholarship[lang]
    if (lower.includes('health') || lower.includes('روغتیا') || lower.includes('سلامت')) return aiResponses.health[lang]
    if (lower.includes('job') || lower.includes('کار') || lower.includes('شغل')) return aiResponses.job[lang]
    if (lower.includes('document') || lower.includes('سند') || lower.includes('اسناد')) return aiResponses.document[lang]
    return aiResponses.default[lang]
}

export default function AIAssistantPage() {
    const [lang, setLang] = useState<Lang>('en')
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: aiResponses.default.en, sender: 'ai', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), lang: 'en' },
    ])
    const [input, setInput] = useState('')
    const [typing, setTyping] = useState(false)
    const [cleared, setCleared] = useState(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, typing])

    // Update welcome message when language changes
    useEffect(() => {
        setMessages([{
            id: 1,
            text: aiResponses.default[lang],
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            lang,
        }])
    }, [lang])

    const sendMessage = (text: string) => {
        if (!text.trim()) return
        const userMsg: Message = {
            id: Date.now(),
            text,
            sender: 'user',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            lang,
        }
        setMessages(prev => [...prev, userMsg])
        setInput('')
        setTyping(true)

        setTimeout(() => {
            const aiMsg: Message = {
                id: Date.now() + 1,
                text: getResponse(text, lang),
                sender: 'ai',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                lang,
            }
            setMessages(prev => [...prev, aiMsg])
            setTyping(false)
        }, 1200)
    }

    const clearChat = () => {
        setMessages([{
            id: Date.now(),
            text: aiResponses.default[lang],
            sender: 'ai',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            lang,
        }])
        setCleared(true)
        setTimeout(() => setCleared(false), 2000)
    }

    const tr = (en: string, ps: string, fa: string) =>
        lang === 'ps' ? ps : lang === 'fa' ? fa : en

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">

            {/* NAV */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm flex-shrink-0">
                <div className="h-1 bg-gradient-to-r from-black via-red-600 to-green-700" />
                <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">
                            ← {tr('Dashboard', 'ډشبورډ', 'داشبورد')}
                        </Link>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm"
                                style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
                                🤖
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm leading-tight">
                                    {tr('AI Government Assistant', 'د حکومت AI مرستیال', 'دستیار هوش مصنوعی دولت')}
                                </p>
                                <div className="flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-[10px] text-green-600 font-medium">
                                        {tr('Online', 'آنلاین', 'آنلاین')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* Language switcher */}
                        <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                            {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                                <button key={l} onClick={() => setLang(l)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${lang === l ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                                    {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                                </button>
                            ))}
                        </div>
                        <button onClick={clearChat}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-100 transition-colors border border-gray-200">
                            {cleared ? '✓' : tr('Clear', 'پاک کړئ', 'پاک کردن')}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'ai' && (
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0 mt-1 shadow-sm"
                                    style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
                                    🤖
                                </div>
                            )}
                            <div className={`max-w-[80%] ${msg.sender === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-sm ${msg.sender === 'user'
                                        ? 'text-white rounded-br-none'
                                        : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                                    } ${msg.lang !== 'en' ? 'font-pashto text-right' : ''}`}
                                    style={msg.sender === 'user' ? { background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' } : {}}>
                                    {msg.text}
                                </div>
                                <span className="text-[10px] text-gray-400 px-1">{msg.time}</span>
                            </div>
                            {msg.sender === 'user' && (
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0 mt-1 shadow-sm"
                                    style={{ background: 'linear-gradient(135deg,#007A3D,#00A050)' }}>
                                    A
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Typing indicator */}
                    {typing && (
                        <div className="flex gap-3 justify-start">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0"
                                style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
                                🤖
                            </div>
                            <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                                <div className="flex gap-1.5 items-center h-4">
                                    {[0, 150, 300].map(delay => (
                                        <div key={delay} className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                                            style={{ animationDelay: `${delay}ms` }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>
            </div>

            {/* Quick replies */}
            <div className="bg-white border-t border-gray-100 flex-shrink-0">
                <div className="max-w-3xl mx-auto px-4 py-3">
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                        {quickReplies[lang].map((reply, i) => (
                            <button key={i} onClick={() => sendMessage(reply)}
                                className={`whitespace-nowrap px-3 py-1.5 bg-purple-50 border border-purple-100 text-purple-700 rounded-full text-xs font-semibold hover:bg-purple-100 transition-colors flex-shrink-0 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                                {reply}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Input */}
            <div className="bg-white border-t border-gray-200 flex-shrink-0 pb-safe">
                <div className="max-w-3xl mx-auto px-4 py-4">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                            placeholder={
                                lang === 'ps' ? 'پیغام ولیکئ...' :
                                    lang === 'fa' ? 'پیام بنویسید...' :
                                        'Type your message...'
                            }
                            className={`flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 ${lang !== 'en' ? 'font-pashto text-right' : ''}`}
                        />
                        <button
                            onClick={() => sendMessage(input)}
                            disabled={!input.trim() || typing}
                            className="px-5 py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
                            style={{ background: 'linear-gradient(135deg,#7C3AED,#6D28D9)' }}>
                            {lang === 'ps' ? 'لیږل' : lang === 'fa' ? 'ارسال' : 'Send'}
                        </button>
                    </div>
                    <p className="text-center text-[10px] text-gray-400 mt-2">
                        {tr('Afghan Stack AI · Pashto · Dari · English', 'افغان سټیک AI · پښتو · دری · انګلیسي', 'افغان استک AI · پشتو · دری · انگلیسی')}
                    </p>
                </div>
            </div>
        </div>
    )
}
