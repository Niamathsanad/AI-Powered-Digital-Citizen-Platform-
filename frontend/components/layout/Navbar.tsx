'use client'

import { useState } from 'react'
import Link from 'next/link'
import { type Lang } from '@/lib/translations'

const navLinks = [
    { en: 'About', ps: 'زموږ', fa: 'درباره', href: '/about' },
    { en: 'Stack', ps: 'سټیک', fa: 'استک', href: '/stack' },
    { en: 'Services', ps: 'خدمتونه', fa: 'خدمات', href: '/services' },
    { en: 'Docs', ps: 'اسناد', fa: 'مستندات', href: '/docs' },
]

interface NavbarProps {
    lang?: Lang
    onLangChange?: (l: Lang) => void
}

export function Navbar({ lang = 'en', onLangChange }: NavbarProps) {
    const [open, setOpen] = useState(false)

    const label = (item: { en: string; ps: string; fa: string }) =>
        lang === 'ps' ? item.ps : lang === 'fa' ? item.fa : item.en

    return (
        <nav className="nav-fixed">
            {/* Afghan flag stripe */}
            <div className="af-stripe" />

            <div className="container mx-auto h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md transition-all group-hover:scale-105"
                        style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                        AF
                    </div>
                    <div>
                        <p className="font-black text-gray-900 text-[15px] leading-tight">Afghan Stack</p>
                        <p className="text-[10px] text-gray-400 leading-tight tracking-widest uppercase">
                            {lang === 'ps' ? 'ډیجیټل عامه زیربنا' : lang === 'fa' ? 'زیرساخت دیجیتال' : 'Digital Public Infrastructure'}
                        </p>
                    </div>
                </Link>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-7">
                    {navLinks.map(l => (
                        <Link key={l.href} href={l.href}
                            className={`text-[14px] font-medium text-gray-600 hover:text-af-green transition-colors ${lang !== 'en' ? 'font-pashto text-[13px]' : ''}`}>
                            {label(l)}
                        </Link>
                    ))}
                </div>

                {/* Right side */}
                <div className="hidden md:flex items-center gap-3">
                    {/* Language switcher */}
                    <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-xl">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => onLangChange?.(l)}
                                className={`lang-btn ${lang === l ? 'active' : ''}`}>
                                {l === 'en' ? 'EN' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>

                    <Link href="/auth/login"
                        className="text-[14px] font-semibold text-gray-700 hover:text-af-green transition-colors px-4 py-2">
                        {lang === 'ps' ? 'ننوتل' : lang === 'fa' ? 'ورود' : 'Sign In'}
                    </Link>
                    <Link href="/auth/register" className="btn-green text-[13px] py-2.5 px-5">
                        {lang === 'ps' ? 'ثبت نام' : lang === 'fa' ? 'ثبت‌نام' : 'Get Started'}
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className={`w-5 h-0.5 bg-gray-700 transition-all mb-1.5 ${open ? 'rotate-45 translate-y-2' : ''}`} />
                    <div className={`w-5 h-0.5 bg-gray-700 transition-all mb-1.5 ${open ? 'opacity-0' : ''}`} />
                    <div className={`w-5 h-0.5 bg-gray-700 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 space-y-4 shadow-xl">
                    {/* Lang switcher mobile */}
                    <div className="flex gap-2">
                        {(['en', 'ps', 'fa'] as Lang[]).map(l => (
                            <button key={l} onClick={() => { onLangChange?.(l); setOpen(false) }}
                                className={`lang-btn flex-1 text-center ${lang === l ? 'active' : ''}`}>
                                {l === 'en' ? 'English' : l === 'ps' ? 'پښتو' : 'دری'}
                            </button>
                        ))}
                    </div>
                    {navLinks.map(l => (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                            className={`block text-[15px] font-medium text-gray-700 py-2 hover:text-af-green transition-colors ${lang !== 'en' ? 'font-pashto' : ''}`}>
                            {label(l)}
                        </Link>
                    ))}
                    <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                        <Link href="/auth/login" onClick={() => setOpen(false)}
                            className="text-center py-3 border-2 border-gray-200 rounded-xl text-[14px] font-semibold text-gray-700 hover:border-af-green hover:text-af-green transition-all">
                            {lang === 'ps' ? 'ننوتل' : lang === 'fa' ? 'ورود' : 'Sign In'}
                        </Link>
                        <Link href="/auth/register" onClick={() => setOpen(false)} className="btn-green justify-center">
                            {lang === 'ps' ? 'ثبت نام' : lang === 'fa' ? 'ثبت‌نام' : 'Get Started'}
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    )
}
