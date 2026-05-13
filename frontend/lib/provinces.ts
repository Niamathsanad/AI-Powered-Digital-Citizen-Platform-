/**
 * All 34 Provinces of Afghanistan
 * With names in English, Pashto, and Dari
 */

export interface Province {
    id: number
    en: string
    ps: string   // Pashto
    fa: string   // Dari/Farsi
    capital: string
    region: string
}

export const PROVINCES: Province[] = [
    { id: 1, en: 'Kabul', ps: 'کابل', fa: 'کابل', capital: 'Kabul', region: 'Central' },
    { id: 2, en: 'Kandahar', ps: 'کندهار', fa: 'کندهار', capital: 'Kandahar', region: 'South' },
    { id: 3, en: 'Herat', ps: 'هرات', fa: 'هرات', capital: 'Herat', region: 'West' },
    { id: 4, en: 'Balkh', ps: 'بلخ', fa: 'بلخ', capital: 'Mazar-i-Sharif', region: 'North' },
    { id: 5, en: 'Nangarhar', ps: 'ننګرهار', fa: 'ننگرهار', capital: 'Jalalabad', region: 'East' },
    { id: 6, en: 'Kunduz', ps: 'کندز', fa: 'کندز', capital: 'Kunduz', region: 'North' },
    { id: 7, en: 'Ghazni', ps: 'غزني', fa: 'غزنی', capital: 'Ghazni', region: 'South-East' },
    { id: 8, en: 'Badakhshan', ps: 'بدخشان', fa: 'بدخشان', capital: 'Fayzabad', region: 'North-East' },
    { id: 9, en: 'Takhar', ps: 'تخار', fa: 'تخار', capital: 'Taloqan', region: 'North-East' },
    { id: 10, en: 'Baghlan', ps: 'بغلان', fa: 'بغلان', capital: 'Pul-e-Khumri', region: 'North' },
    { id: 11, en: 'Helmand', ps: 'هلمند', fa: 'هلمند', capital: 'Lashkar Gah', region: 'South' },
    { id: 12, en: 'Logar', ps: 'لوګر', fa: 'لوگر', capital: 'Pul-e-Alam', region: 'Central' },
    { id: 13, en: 'Wardak', ps: 'وردک', fa: 'وردک', capital: 'Maidan Shar', region: 'Central' },
    { id: 14, en: 'Parwan', ps: 'پروان', fa: 'پروان', capital: 'Charikar', region: 'Central' },
    { id: 15, en: 'Kapisa', ps: 'کاپیسا', fa: 'کاپیسا', capital: 'Mahmud-i-Raqi', region: 'Central' },
    { id: 16, en: 'Laghman', ps: 'لغمان', fa: 'لغمان', capital: 'Mihtarlam', region: 'East' },
    { id: 17, en: 'Kunar', ps: 'کونړ', fa: 'کنر', capital: 'Asadabad', region: 'East' },
    { id: 18, en: 'Nuristan', ps: 'نورستان', fa: 'نورستان', capital: 'Parun', region: 'East' },
    { id: 19, en: 'Paktia', ps: 'پکتیا', fa: 'پکتیا', capital: 'Gardez', region: 'South-East' },
    { id: 20, en: 'Khost', ps: 'خوست', fa: 'خوست', capital: 'Khost', region: 'South-East' },
    { id: 21, en: 'Paktika', ps: 'پکتیکا', fa: 'پکتیکا', capital: 'Sharan', region: 'South-East' },
    { id: 22, en: 'Zabul', ps: 'زابل', fa: 'زابل', capital: 'Qalat', region: 'South' },
    { id: 23, en: 'Uruzgan', ps: 'ارزګان', fa: 'ارزگان', capital: 'Tarin Kowt', region: 'South' },
    { id: 24, en: 'Daykundi', ps: 'دایکندي', fa: 'دایکندی', capital: 'Nili', region: 'Central' },
    { id: 25, en: 'Ghor', ps: 'غور', fa: 'غور', capital: 'Chaghcharan', region: 'Central-West' },
    { id: 26, en: 'Bamyan', ps: 'بامیان', fa: 'بامیان', capital: 'Bamyan', region: 'Central' },
    { id: 27, en: 'Samangan', ps: 'سمنګان', fa: 'سمنگان', capital: 'Aybak', region: 'North' },
    { id: 28, en: 'Jawzjan', ps: 'جوزجان', fa: 'جوزجان', capital: 'Sheberghan', region: 'North' },
    { id: 29, en: 'Faryab', ps: 'فاریاب', fa: 'فاریاب', capital: 'Maymana', region: 'North-West' },
    { id: 30, en: 'Badghis', ps: 'بادغیس', fa: 'بادغیس', capital: 'Qala Now', region: 'North-West' },
    { id: 31, en: 'Nimroz', ps: 'نیمروز', fa: 'نیمروز', capital: 'Zaranj', region: 'South-West' },
    { id: 32, en: 'Farah', ps: 'فراه', fa: 'فراه', capital: 'Farah', region: 'West' },
    { id: 33, en: 'Sari Pul', ps: 'سرپل', fa: 'سرپل', capital: 'Sar-e Pol', region: 'North' },
    { id: 34, en: 'Maidan Wardak', ps: 'میدان وردک', fa: 'میدان وردک', capital: 'Maidan Shar', region: 'Central' },
]

// Simple string arrays for dropdowns
export const PROVINCE_NAMES_EN = PROVINCES.map(p => p.en)
export const PROVINCE_NAMES_PS = PROVINCES.map(p => p.ps)
export const PROVINCE_NAMES_FA = PROVINCES.map(p => p.fa)

// Get province name by language
export function getProvinceName(province: Province, lang: 'en' | 'ps' | 'fa'): string {
    return province[lang]
}

// Get province by English name
export function getProvinceByName(name: string): Province | undefined {
    return PROVINCES.find(p => p.en.toLowerCase() === name.toLowerCase())
}

// Group provinces by region
export const PROVINCES_BY_REGION = PROVINCES.reduce((acc, p) => {
    if (!acc[p.region]) acc[p.region] = []
    acc[p.region].push(p)
    return acc
}, {} as Record<string, Province[]>)
