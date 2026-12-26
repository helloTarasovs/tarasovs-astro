// Main menu, same items and URLs as the live WordPress "Primary" menu.
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  hideInEurope?: boolean; // the item and its submenu are removed for visitors from Europe (worker/index.js)
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Case Studies', href: '/case-studies/' },
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Website Design', href: '/services/website-design-services/' },
      {
        label: 'Website Development',
        href: '/services/website-development/',
        children: [
          { label: 'Framer Design & Development', href: '/services/framer-development/' },
          { label: 'Framer Speed Optimization', href: '/services/framer-speed-optimization/' },
          { label: 'WordPress to Astro Migration', href: '/services/wordpress-to-astro-migration/' },
          { label: 'Framer to Astro Migration', href: '/services/framer-to-astro-migration/' },
          { label: 'Webflow to Astro Migration', href: '/services/webflow-to-astro-migration/' },
        ],
      },
      {
        label: 'Lovable Website Redesign',
        href: '/services/lovable-website-redesign/',
        children: [
          { label: 'Lovable Website Audit', href: '/services/lovable-website-audit/' },
          { label: 'Lovable SEO', href: '/services/lovable-seo/' },
          { label: 'Lovable to Framer Migration', href: '/services/lovable-to-framer/' },
        ],
      },
      { label: 'E-Commerce Website Design', href: '/services/e-commerce/' },
      { label: 'AI Video Production', href: '/services/ai-video-production/' },
      { label: 'SEO Services', href: '/services/seo-services/' },
      { label: 'GEO AI Search Optimization', href: '/services/geo-ai-search-optimization/' },
      {
        label: 'Dispensary SEO',
        href: '/dispensary-seo-new-york/',
        hideInEurope: true,
        children: [
          { label: 'Google Business Profile Optimization', href: '/google-business-profile-optimization/' },
          { label: 'Dutchie Pro Migration SEO', href: '/dutchie-pro-migration-seo/' },
          { label: 'Dutchie Menu SEO', href: '/dutchie-menu-seo/' },
          { label: 'Dispensary NYC', href: '/dispensary-seo-nyc/' },
          { label: 'Local SEO for NYC', href: '/local-seo-manhattan-brooklyn/' },
        ],
      },
      { label: 'Responsive Web Design', href: '/services/responsive-web-design/' },
      { label: 'UI/UX Design Services', href: '/services/ui-ux-design/' },
    ],
  },
  { label: 'About', href: '/about/' },
  { label: 'Insights', href: '/category/insights/' },
  { label: 'Contacts', href: '/contact-us/' },
];

// Ukrainian pages (/ua/): only Ukrainian pages and hub sections, so a Ukrainian label never leads to an English page.
// The header CTA ("Обговорити проєкт") goes to UA_CTA_URL (lib/site.ts).
export const MAIN_NAV_UK: NavItem[] = [
  { label: 'Головна', href: '/ua/' },
  {
    label: 'Послуги',
    href: '/ua/#posluhy',
    children: [
      {
        label: 'Створення сайтів',
        href: '/ua/stvorennia-saitiv/',
        children: [
          { label: 'З WordPress на Astro', href: '/ua/wordpress-na-astro/' },
          { label: 'З Framer на Astro', href: '/ua/framer-na-astro/' },
          { label: 'З Webflow на Astro', href: '/ua/webflow-na-astro/' },
        ],
      },
      { label: 'Оптимізація Framer', href: '/ua/optymizatsiia-framer/' },
      { label: 'Дизайн сайтів', href: '/ua/dyzain-saitiv/' },
      { label: 'Інтернет-магазини', href: '/ua/internet-mahazyny/' },
      { label: 'AI-відеопродакшн', href: '/ua/ai-video-produktsiia/' },
      { label: 'Просування сайтів', href: '/ua/prosuvannia-saitiv/' },
      { label: 'AI-видимість', href: '/ua/ai-vydymist/' },
      {
        label: 'Редизайн сайтів на Lovable',
        href: '/ua/redyzain-lovable/',
        children: [
          { label: 'Аудит сайту на Lovable', href: '/ua/audyt-lovable/' },
          { label: 'SEO для Lovable', href: '/ua/seo-dlia-lovable/' },
          { label: 'З Lovable на Framer', href: '/ua/lovable-na-framer/' },
        ],
      },
    ],
  },
  { label: 'Роботи', href: '/ua/roboty/' },
  { label: 'Блог', href: '/ua/blog/' },
  { label: 'Міні-аудит', href: '/ua/#mini-audyt' },
  { label: 'Контакти', href: '/ua/kontakty/' },
];

export const CONTACT = {
  email: 'hello@tarasovs.me',
  phone: '+40 748 708 694',
  phoneHref: 'tel:+40748708694',
  mapsUrl: 'https://maps.app.goo.gl/DzNNtXVr1unRUaDn9',
  // Ukrainian numbers: shown on /ua/ pages only (contacts page and footer)
  phonesUa: [
    { label: '+380 50 171 33 39', href: 'tel:+380501713339', e164: '+380501713339' },
    { label: '+380 50 931 59 79', href: 'tel:+380509315979', e164: '+380509315979' },
  ],
};

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tarasovs-digital-agency/' },
  { label: 'Facebook', href: 'https://www.facebook.com/tarasovs.web/' },
  { label: 'Instagram', href: 'https://www.instagram.com/tarasovs.me/' },
];

// Facebook page for the Ukrainian audience: replaces the EN Facebook link in the footer on /ua/ pages.
export const FACEBOOK_UA = 'https://www.facebook.com/tarasovs.ua/';

export const LEGAL = [
  { label: 'Privacy & Cookie Policy', href: '/privacy-cookie-policy-tarasovs-digital-agency/' },
  { label: 'Terms of Service', href: '/terms-of-service-tarasovs-digital-agency/' },
];
