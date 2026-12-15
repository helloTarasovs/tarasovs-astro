// Site-wide constants. Edit here, not in templates.
export const SITE = {
  name: 'Tarasovs Digital Agency',
  url: 'https://tarasovs.me',
  defaultOgImage: '/images/og-logo.png', // 1200x630 social sharing image
  locale: 'en_US',
  twitterCard: 'summary_large_image',
  facebookAppId: '2568233820322601',
};

// Every CTA button on /ua/ pages: the Ukrainian contact form (src/pages/ua/kontakty.astro).
export const UA_CTA_URL = '/ua/kontakty/#CForm';

// Must match WordPress Settings > Reading so /category/insights/page/N/ keeps the same posts.
export const POSTS_PER_PAGE = 12; // WordPress Settings > Reading (verified on the live archive: 12 per page)

export const abs = (path: string) => new URL(path, SITE.url).href;

// Analytics loads only after consent and only on the production host (the banner is previewable locally).
// GA4 measurement ID from the live site's Google tag GT-TWDLC4K (Site Kit).
export const ANALYTICS = {
  googleTagId: 'G-388XNVWWFV',
  clarityId: 'y24o0f1krl',
  hosts: ['tarasovs.me', 'www.tarasovs.me'],
};
