export type Lang = 'en' | 'ps' | 'fa'

export const t = {
    // ── Nav ──
    nav: {
        home: { en: 'Home', ps: 'کور', fa: 'خانه' },
        about: { en: 'About', ps: 'زموږ په اړه', fa: 'درباره ما' },
        stack: { en: 'Stack', ps: 'سټیک', fa: 'استک' },
        services: { en: 'Services', ps: 'خدمتونه', fa: 'خدمات' },
        docs: { en: 'Docs', ps: 'اسناد', fa: 'مستندات' },
        signIn: { en: 'Sign In', ps: 'ننوتل', fa: 'ورود' },
        register: { en: 'Register', ps: 'ثبت نام', fa: 'ثبت‌نام' },
    },

    // ── Hero ──
    hero: {
        badge: { en: "Afghanistan's Digital Public Infrastructure", ps: 'د افغانستان ډیجیټل عامه زیربنا', fa: 'زیرساخت دیجیتال عمومی افغانستان' },
        title1: { en: 'Afghan Stack', ps: 'افغان سټیک', fa: 'افغان استک' },
        title2: { en: 'Digital for All', ps: 'ټولو لپاره ډیجیټل', fa: 'دیجیتال برای همه' },
        subtitle: {
            en: 'A unified, open, and interoperable Digital Public Infrastructure for Afghanistan — inspired by India Stack, built for every Afghan citizen.',
            ps: 'د افغانستان لپاره یو متحد، خلاص، او د یو بل سره د کار وړ ډیجیټل عامه زیربنا — د هند سټیک لخوا الهام اخیستل شوی، د هر افغان اتباع لپاره جوړ شوی.',
            fa: 'یک زیرساخت دیجیتال عمومی یکپارچه، باز و قابل همکاری برای افغانستان — الهام گرفته از India Stack، ساخته شده برای هر شهروند افغان.',
        },
        cta1: { en: 'Register as Citizen →', ps: 'د اتباع په توګه ثبت نام →', fa: 'ثبت‌نام به عنوان شهروند →' },
        cta2: { en: 'Explore the Stack', ps: 'سټیک وپلټئ', fa: 'استک را کاوش کنید' },
    },

    // ── Stats ──
    stats: {
        citizens: { en: '38M+ Citizens', ps: '۳۸ میلیون+ اتباع', fa: '۳۸ میلیون+ شهروند' },
        modules: { en: '6 Core Modules', ps: '۶ اصلي ماډلونه', fa: '۶ ماژول اصلی' },
        langs: { en: '3 Languages', ps: '۳ ژبې', fa: '۳ زبان' },
        uptime: { en: '99.9% Uptime', ps: '۹۹.۹٪ فعالیت', fa: '۹۹.۹٪ آپتایم' },
    },

    // ── Services ──
    services: {
        title: { en: 'All Services. One Platform.', ps: 'ټول خدمتونه. یوه پلیټفارم.', fa: 'همه خدمات. یک پلتفرم.' },
        subtitle: {
            en: 'From identity to health — every government service accessible through a single secure digital platform.',
            ps: 'له هویت نه تر روغتیا — د یوې خوندي ډیجیټل پلیټفارم له لارې هر حکومتي خدمت لاسرسی وړ.',
            fa: 'از هویت تا سلامت — هر خدمت دولتی از طریق یک پلتفرم دیجیتال امن قابل دسترسی.',
        },
        identity: { en: 'Digital Identity', ps: 'ډیجیټل هویت', fa: 'هویت دیجیتال' },
        ai: { en: 'AI Assistant', ps: 'د AI مرستیال', fa: 'دستیار هوش مصنوعی' },
        docs: { en: 'Document Vault', ps: 'د اسنادو خزانه', fa: 'خزانه اسناد' },
        jobs: { en: 'Job Portal', ps: 'د کار پورټل', fa: 'پورتال کار' },
        education: { en: 'Education', ps: 'زده کړه', fa: 'آموزش' },
        health: { en: 'Health Records', ps: 'روغتیایي ریکارډونه', fa: 'سوابق بهداشتی' },
    },

    // ── Auth ──
    auth: {
        loginTitle: { en: 'Welcome back', ps: 'بیرته ښه راغلاست', fa: 'خوش آمدید' },
        loginSub: { en: 'Sign in to your account', ps: 'خپل حساب ته ننوتل', fa: 'وارد حساب خود شوید' },
        email: { en: 'Email Address', ps: 'بریښنالیک پته', fa: 'آدرس ایمیل' },
        password: { en: 'Password', ps: 'پټنوم', fa: 'رمز عبور' },
        signIn: { en: 'Sign In →', ps: 'ننوتل →', fa: 'ورود →' },
        noAccount: { en: "Don't have an account?", ps: 'حساب نلرئ؟', fa: 'حساب ندارید؟' },
        registerNow: { en: 'Register now', ps: 'اوس ثبت نام کړئ', fa: 'همین الان ثبت‌نام کنید' },
        registerTitle: { en: 'Create Account', ps: 'حساب جوړ کړئ', fa: 'ایجاد حساب' },
        fullName: { en: 'Full Name', ps: 'بشپړ نوم', fa: 'نام کامل' },
        phone: { en: 'Phone Number', ps: 'د تلیفون شمیره', fa: 'شماره تلفن' },
        tazkira: { en: 'Tazkira Number', ps: 'د تذکرې شمیره', fa: 'شماره تذکره' },
        province: { en: 'Province', ps: 'ولایت', fa: 'ولایت' },
        haveAccount: { en: 'Already have an account?', ps: 'حساب لرئ؟', fa: 'قبلاً حساب دارید؟' },
    },

    // ── Dashboard ──
    dashboard: {
        welcome: { en: 'Welcome back', ps: 'بیرته ښه راغلاست', fa: 'خوش آمدید' },
        verified: { en: 'Identity Verified ✓', ps: 'هویت تصدیق شو ✓', fa: 'هویت تأیید شد ✓' },
        services: { en: 'Your Services', ps: 'ستاسو خدمتونه', fa: 'خدمات شما' },
        activity: { en: 'Recent Activity', ps: 'وروستي فعالیت', fa: 'فعالیت اخیر' },
        quickAct: { en: 'Quick Actions', ps: 'چټک اقدامات', fa: 'اقدامات سریع' },
    },

    // ── Footer ──
    footer: {
        tagline: {
            en: 'Digital Public Infrastructure for Afghanistan. Building an open, inclusive, and secure digital future.',
            ps: 'د افغانستان لپاره ډیجیټل عامه زیربنا. یو خلاص، شامل، او خوندي ډیجیټل راتلونکی جوړول.',
            fa: 'زیرساخت دیجیتال عمومی برای افغانستان. ساختن آینده‌ای دیجیتال، باز، فراگیر و امن.',
        },
        rights: { en: '© 2026 Afghan Stack. Built for Afghanistan 🇦🇫', ps: '© ۲۰۲۶ افغان سټیک. د افغانستان لپاره جوړ شوی 🇦🇫', fa: '© ۲۰۲۶ افغان استک. ساخته شده برای افغانستان 🇦🇫' },
    },
}

export function tr(key: { en: string; ps: string; fa: string }, lang: Lang): string {
    return key[lang] ?? key.en
}
