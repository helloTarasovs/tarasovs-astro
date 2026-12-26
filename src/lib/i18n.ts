// Languages and EN <-> UA page pairs. Used by Base (lang, hreflang, og:locale), Header (switcher)
// and astro.config.mjs (sitemap alternates), so keep this file free of Vite-only APIs.
export type Lang = 'en' | 'uk';

export const LANGS: Record<Lang, { prefix: string; ogLocale: string; label: string; name: string }> = {
  en: { prefix: '/', ogLocale: 'en_US', label: 'EN', name: 'English' },
  uk: { prefix: '/ua/', ogLocale: 'uk_UA', label: 'UA', name: 'Українська' },
};

// Ukrainian pages live under /ua/, language code is uk.
export const PAIRS: Record<Lang, string>[] = [
  { uk: '/ua/', en: '/' },
  { uk: '/ua/stvorennia-saitiv/', en: '/services/website-development/' },
  { uk: '/ua/prosuvannia-saitiv/', en: '/services/seo-services/' },
  { uk: '/ua/ai-vydymist/', en: '/services/geo-ai-search-optimization/' },
  { uk: '/ua/dyzain-saitiv/', en: '/services/website-design-services/' },
  { uk: '/ua/internet-mahazyny/', en: '/services/e-commerce/' },
  { uk: '/ua/optymizatsiia-framer/', en: '/services/framer-speed-optimization/' },
  { uk: '/ua/wordpress-na-astro/', en: '/services/wordpress-to-astro-migration/' },
  { uk: '/ua/framer-na-astro/', en: '/services/framer-to-astro-migration/' },
  { uk: '/ua/webflow-na-astro/', en: '/services/webflow-to-astro-migration/' },
  { uk: '/ua/redyzain-lovable/', en: '/services/lovable-website-redesign/' },
  { uk: '/ua/audyt-lovable/', en: '/services/lovable-website-audit/' },
  { uk: '/ua/seo-dlia-lovable/', en: '/services/lovable-seo/' },
  { uk: '/ua/lovable-na-framer/', en: '/services/lovable-to-framer/' },
  { uk: '/ua/ai-video-produktsiia/', en: '/services/ai-video-production/' },
  { uk: '/ua/kontakty/', en: '/contact-us/' },
  { uk: '/ua/roboty/', en: '/case-studies/' },
  { uk: '/ua/roboty/yakovchuk-iris/', en: '/project/yakovchuk-iris/' },
  { uk: '/ua/roboty/get-pet-outfit/', en: '/project/get-pet-outfit/' },
  { uk: '/ua/polityka-konfidentsiinosti/', en: '/privacy-cookie-policy-tarasovs-digital-agency/' },
  // Translated blog posts (src/content/ua-posts/<name>.md)
  { uk: '/ua/blog/', en: '/category/insights/' },
  { uk: '/ua/blog/woocommerce-performance-case-study/', en: '/woocommerce-performance-case-study/' },
  { uk: '/ua/blog/shcho-take-geo/', en: '/what-is-geo-generative-engine-optimization/' },
  { uk: '/ua/blog/geo-slovnyk/', en: '/geo-glossary/' },
  { uk: '/ua/blog/ai-vidpovidi-pro-brendovi-zapyty/', en: '/ai-overviews-branded-searches/' },
  { uk: '/ua/blog/geo-dlia-internet-mahazyniv/', en: '/geo-ecommerce-chatgpt-perplexity/' },
  { uk: '/ua/blog/claude-fable-5-vymknennia-eksportni-obmezhennia/', en: '/claude-fable-5-shutdown-export-controls-explained/' },
  { uk: '/ua/blog/keis-shoppingmodaitalia-seo-ai-2026/', en: '/shoppingmodaitalia-seo-ai-case-study-2026/' },
  { uk: '/ua/blog/claude-fable-5-ta-geo/', en: '/claude-fable-5-geo-ai-search-visibility/' },
  { uk: '/ua/blog/vidstezhennia-ai-vydymosti/', en: '/ai-search-visibility-tracking/' },
  { uk: '/ua/blog/share-of-model/', en: '/share-of-model-ai-search-visibility/' },
  { uk: '/ua/blog/yak-potrapyty-v-google-ai-overviews/', en: '/how-to-appear-in-google-ai-overviews/' },
  { uk: '/ua/blog/trafik-vid-ai-asystentiv-ga4/', en: '/track-ai-assistant-traffic-ga4/' },
  { uk: '/ua/blog/ai-overviews-ai-mode-google-search-console/', en: '/track-ai-overviews-ai-mode-google-search-console/' },
  { uk: '/ua/blog/geo-seo-aeo/', en: '/geo-vs-seo-vs-aeo/' },
  { uk: '/ua/blog/llms-txt-posibnyk/', en: '/llms-txt-guide/' },
  { uk: '/ua/blog/chy-dobryi-framer-dlia-seo/', en: '/is-framer-good-for-seo/' },
  { uk: '/ua/blog/framer-chy-webflow-2026/', en: '/framer-vs-webflow-2026/' },
  { uk: '/ua/blog/yak-ranzhuvatysia-v-chatgpt-search/', en: '/how-to-rank-in-chatgpt-search/' },
  { uk: '/ua/blog/skilky-koshtuie-ai-video-produktsiia/', en: '/how-much-does-ai-video-production-cost/' },
  { uk: '/ua/blog/hero-video-dlia-saitu-pidhotovka/', en: '/website-hero-video-brief/' },
  { uk: '/ua/blog/ai-video-produktu-stabilnist-upakovky/', en: '/ai-product-video-consistency/' },
  { uk: '/ua/blog/yak-potrapyty-v-tsytaty-chatgpt/', en: '/how-to-get-your-business-cited-in-chatgpt-answers/' },
  { uk: '/ua/blog/sait-na-lovable-perevirka-pered-zapuskom/', en: '/lovable-website-launch-checklist/' },
  { uk: '/ua/blog/ai-konstruktory-saitiv-tsiny/', en: '/ai-website-builder-pricing/' },
];

export const langFromPath = (path: string): Lang => (path === '/ua/' || path.startsWith('/ua/') ? 'uk' : 'en');

// Both sides of the pair for `path`, only when both pages are built (`exists` tells which).
export function pairFor(path: string, exists: (path: string) => boolean): Record<Lang, string> | undefined {
  const pair = PAIRS.find((p) => p.en === path || p.uk === path);
  return pair && exists(pair.en) && exists(pair.uk) ? pair : undefined;
}

// hreflang set for a paired page: en, uk, and x-default pointing to English. Paths, not absolute URLs.
export function alternatesFor(path: string, exists: (path: string) => boolean) {
  const pair = pairFor(path, exists);
  if (!pair) return [];
  return [
    { hreflang: 'en', path: pair.en },
    { hreflang: 'uk', path: pair.uk },
    { hreflang: 'x-default', path: pair.en },
  ];
}

// Language switcher target: the paired page, else the other language's home.
export function switchHref(path: string, exists: (path: string) => boolean): string {
  const from = langFromPath(path);
  const to: Lang = from === 'en' ? 'uk' : 'en';
  return pairFor(path, exists)?.[to] ?? LANGS[to].prefix;
}

// Portfolio grid (home): filter, live status, category names. Project titles stay as published.
export const PORTFOLIO_UI: Record<Lang, { label: string; filterBy: string; all: string; status?: string; categories: Record<string, string> }> = {
  en: { label: 'Filter projects by category', filterBy: 'Filter by', all: 'All', categories: {} },
  uk: {
    label: 'Фільтр проєктів за категорією',
    filterBy: 'Фільтр:',
    all: 'Усі',
    status: 'Показано проєктів: {n}',
    categories: { 'seo-and-ai-visibility': 'SEO і AI-видимість' },
  },
};

// Contact form (components/ContactForm.astro). EN keeps the component's own defaults.
export const FORM_UI = {
  uk: {
    name: "Ім'я",
    namePlaceholder: "Ваше ім'я",
    email: 'Емейл',
    emailPlaceholder: 'Ваш робочий емейл',
    message: 'Повідомлення',
    required: "(обов'язково)",
    consent: ['Надсилаючи форму, я погоджуюся з', 'умовами використання (англ.)', 'і', 'політикою конфіденційності'],
    privacyHref: '/ua/polityka-konfidentsiinosti/',
    sending: 'Надсилаємо…',
    success: 'Дякуємо! Повідомлення надіслано.',
    error: 'Не вдалося надіслати повідомлення. Спробуйте ще раз або напишіть на hello@tarasovs.me.',
  },
};

// Footer copy. EN = the live footer; UA follows it, with the UA audience line from /ua/kontakty/.
// Legal pages exist in English only, hence the "(англ.)" mark.
export const FOOTER_UI: Record<Lang, {
  tagline: string; office: string; city: string; directions: string; mapsHint: string; call: string;
  general: string; audience: string; follow: string; newTab: string; ctaText: string; cta: string;
  legal: Record<string, { label: string; href?: string; hreflang?: string }>; cookieSettings: string;
}> = {
  en: {
    tagline: 'Websites, SEO, and AI search visibility for growing businesses.',
    office: 'Office',
    city: 'Timisoara, Romania',
    directions: 'Get directions',
    mapsHint: ' (Google Maps, opens in a new tab)',
    call: 'Call',
    general: 'General questions',
    audience: 'Remote-first agency serving <strong>New York and US clients</strong>',
    follow: 'Follow us',
    newTab: ' (opens in a new tab)',
    ctaText: 'Want a no-obligation to-hire estimate?',
    cta: 'Get a quote',
    legal: {},
    cookieSettings: 'Cookie settings',
  },
  uk: {
    tagline: 'Сайти, SEO та видимість в <span style="white-space: nowrap">AI-пошуку</span> для бізнесу, що зростає.',
    office: 'Офіс',
    city: 'Тімішоара, Румунія',
    directions: 'Прокласти маршрут',
    mapsHint: ' (Google Maps, відкривається в новій вкладці)',
    call: 'Телефони',
    general: 'Загальні питання',
    audience: 'Працюємо дистанційно з бізнесом <strong>з усієї України</strong>',
    follow: 'Ми в соцмережах',
    newTab: ' (відкривається в новій вкладці)',
    ctaText: "Хочете оцінку проєкту без зобов'язань?",
    cta: 'Отримати оцінку',
    legal: {
      '/privacy-cookie-policy-tarasovs-digital-agency/': { label: 'Політика конфіденційності та cookie', href: '/ua/polityka-konfidentsiinosti/' },
      '/terms-of-service-tarasovs-digital-agency/': { label: 'Умови використання (англ.)', hreflang: 'en' },
    },
    cookieSettings: 'Налаштування cookie',
  },
};

// Analytics consent banner (components/Analytics.astro). The privacy policy exists in English only.
export const CONSENT_UI: Record<Lang, { title: string; text: string; policy: string; policyHref?: string; reject: string; accept: string }> = {
  en: {
    title: 'Analytics cookies',
    text: 'Google Analytics counts visits without cookies until you accept. Analytics cookies and Microsoft Clarity load only if you agree.',
    policy: 'Privacy policy',
    reject: 'Reject',
    accept: 'Accept analytics',
  },
  uk: {
    title: 'Аналітичні cookie',
    text: 'Поки ви не погодитесь, Google Analytics рахує відвідування без cookie. Аналітичні cookie і Microsoft Clarity вмикаються лише з вашої згоди.',
    policy: 'Політика конфіденційності',
    policyHref: '/ua/polityka-konfidentsiinosti/',
    reject: 'Відхилити',
    accept: 'Прийняти аналітику',
  },
};

// Interface strings in the shared header, layout and footer chrome.
export const UI: Record<Lang, Record<string, string>> = {
  en: { skip: 'Skip to content', nav: 'Main', menu: 'Menu', darkTheme: 'Dark theme', language: 'Language', cta: 'Get Started', breadcrumb: 'Breadcrumb', submenu: 'submenu' },
  uk: { skip: 'Перейти до вмісту', nav: 'Головне меню', menu: 'Меню', darkTheme: 'Темна тема', language: 'Мова', cta: 'Обговорити проєкт', breadcrumb: 'Навігаційний ланцюжок', submenu: 'підменю' },
};
