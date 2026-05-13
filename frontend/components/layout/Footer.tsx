import Link from 'next/link'
import { type Lang } from '@/lib/translations'

const cols = [
    {
        title: { en: 'Platform', ps: 'پلیټفارم', fa: 'پلتفرم' },
        links: [
            { en: 'About Afghan Stack', ps: 'د افغان سټیک په اړه', fa: 'درباره افغان استک', href: '/about' },
            { en: 'Architecture', ps: 'جوړښت', fa: 'معماری', href: '/stack' },
            { en: 'APIs & SDKs', ps: 'APIs او SDKs', fa: 'APIs و SDKs', href: '/apis' },
            { en: 'Documentation', ps: 'اسناد', fa: 'مستندات', href: '/docs' },
            { en: 'Open Source', ps: 'خلاص سرچینه', fa: 'متن‌باز', href: '/opensource' },
        ],
    },
    {
        title: { en: 'Services', ps: 'خدمتونه', fa: 'خدمات' },
        links: [
            { en: 'Digital Identity', ps: 'ډیجیټل هویت', fa: 'هویت دیجیتال', href: '/identity' },
            { en: 'Document Vault', ps: 'د اسنادو خزانه', fa: 'خزانه اسناد', href: '/documents' },
            { en: 'Job Portal', ps: 'د کار پورټل', fa: 'پورتال کار', href: '/jobs' },
            { en: 'Education', ps: 'زده کړه', fa: 'آموزش', href: '/education' },
            { en: 'Health Records', ps: 'روغتیایي ریکارډ', fa: 'سوابق بهداشتی', href: '/health' },
        ],
    },
    {
        title: { en: 'Resources', ps: 'سرچینې', fa: 'منابع' },
        links: [
            { en: 'Blog', ps: 'بلاګ', fa: 'وبلاگ', href: '/blog' },
            { en: 'Case Studies', ps: 'قضیې', fa: 'مطالعات', href: '/cases' },
            { en: 'Research', ps: 'څیړنه', fa: 'تحقیقات', href: '/research' },
            { en: 'Events', ps: 'پیښې', fa: 'رویدادها', href: '/events' },
            { en: 'Press Kit', ps: 'مطبوعاتي', fa: 'کیت مطبوعاتی', href: '/press' },
        ],
    },
    {
        title: { en: 'Legal', ps: 'قانوني', fa: 'حقوقی' },
        links: [
            { en: 'Privacy Policy', ps: 'د محرمیت تګلاره', fa: 'سیاست حریم خصوصی', href: '/privacy' },
            { en: 'Terms of Service', ps: 'د خدمت شرایط', fa: 'شرایط خدمات', href: '/terms' },
            { en: 'Data Protection', ps: 'د معلوماتو ساتنه', fa: 'حفاظت از داده', href: '/data' },
            { en: 'Security', ps: 'امنیت', fa: 'امنیت', href: '/security' },
            { en: 'Contact', ps: 'اړیکه', fa: 'تماس', href: '/contact' },
        ],
    },
]

interface FooterProps { lang?: Lang }

export function Footer({ lang = 'en' }: FooterProps) {
    const label = (item: { en: string; ps: string; fa: string }) =>
        lang === 'ps' ? item.ps : lang === 'fa' ? item.fa : item.en

    return (
        <footer className="bg-gray-950">
            {/* Afghan flag stripe */}
            <div className="af-stripe" />

            <div className="container mx-auto py-16">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm"
                                style={{ background: 'linear-gradient(135deg, #007A3D, #00A050)' }}>
                                AF
                            </div>
                            <div>
                                <p className="font-black text-white text-[14px]">Afghan Stack</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest">DPI Platform</p>
                            </div>
                        </div>

                        <p className={`text-[13px] leading-relaxed text-gray-500 mb-5 ${lang !== 'en' ? 'font-pashto text-right' : ''}`}>
                            {lang === 'ps'
                                ? 'د افغانستان لپاره ډیجیټل عامه زیربنا.'
                                : lang === 'fa'
                                    ? 'زیرساخت دیجیتال عمومی برای افغانستان.'
                                    : 'Digital Public Infrastructure for Afghanistan.'}
                        </p>

                        {/* Social */}
                        <div className="flex gap-2">
                            {['𝕏', 'in', 'gh', '▶'].map((s, i) => (
                                <div key={i} className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center text-xs text-gray-400 hover:bg-af-green hover:text-white cursor-pointer transition-all">
                                    {s}
                                </div>
                            ))}
                        </div>

                        {/* Languages */}
                        <div className="mt-5 flex gap-1.5">
                            {[
                                { code: 'en', label: 'EN' },
                                { code: 'ps', label: 'پښتو' },
                                { code: 'fa', label: 'دری' },
                            ].map(l => (
                                <span key={l.code} className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${lang === l.code ? 'bg-af-green text-white' : 'bg-gray-800 text-gray-400'}`}>
                                    {l.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {cols.map((col, i) => (
                        <div key={i}>
                            <h4 className={`text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 ${lang !== 'en' ? 'font-pashto text-right' : ''}`}>
                                {label(col.title)}
                            </h4>
                            <ul className="space-y-2.5">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <Link href={link.href}
                                            className={`text-[13px] text-gray-500 hover:text-white transition-colors ${lang !== 'en' ? 'font-pashto block text-right' : ''}`}>
                                            {label(link)}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto py-5 flex flex-col md:flex-row justify-between items-center gap-3">
                    <p className={`text-[12px] text-gray-600 ${lang !== 'en' ? 'font-pashto' : ''}`}>
                        {lang === 'ps' ? '© ۲۰۲۶ افغان سټیک. د افغانستان لپاره جوړ شوی 🇦🇫'
                            : lang === 'fa' ? '© ۲۰۲۶ افغان استک. ساخته شده برای افغانستان 🇦🇫'
                                : '© 2026 Afghan Stack. Built for Afghanistan 🇦🇫'}
                    </p>
                    <div className="flex items-center gap-2 text-[12px] text-gray-600">
                        <span>Inspired by</span>
                        <span className="text-gray-400 font-semibold">India Stack</span>
                        <span className="text-gray-700">•</span>
                        <span className="text-gray-400 font-semibold">Citizen Stack</span>
                        <span className="text-gray-700">•</span>
                        <span className="text-gray-400 font-semibold">DPI Global</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
