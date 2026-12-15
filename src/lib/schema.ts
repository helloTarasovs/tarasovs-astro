// Fallback JSON-LD when an entry has none of its own.
import { SITE, abs } from './site';
import { FACEBOOK_UA } from './nav';
import type { Lang } from './i18n';

export const organizationRef = { '@type': 'Organization', '@id': `${SITE.url}/#organization`, name: SITE.name, url: SITE.url };

export function articleSchema(opts: {
  path: string;
  title: string;
  description?: string;
  image?: string;
  published: Date;
  modified?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: abs(opts.path),
    image: opts.image ? abs(opts.image) : undefined,
    datePublished: opts.published.toISOString(),
    dateModified: (opts.modified ?? opts.published).toISOString(),
    author: { '@type': 'Person', name: 'Yurii Tarasov', url: abs('/about/') },
    publisher: organizationRef,
    mainEntityOfPage: abs(opts.path),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

// Keep the entry's main Article, filling only missing fields; add one if none is present.
export function withFallbackArticle(jsonld: any[], fallback: object) {
  const defaults = fallback as Record<string, unknown>;
  const { '@context': _context, ...graphDefaults } = defaults;
  let foundArticle = false;
  const enrichArticle = (block: any, inGraph = false): any => {
    if (typeof block === 'string') {
      try {
        const parsed = JSON.parse(block);
        const enriched = enrichArticle(parsed, inGraph);
        return enriched === parsed ? block : JSON.stringify(enriched);
      } catch { return block; }
    }
    if (Array.isArray(block)) {
      const enriched = block.map((node) => enrichArticle(node, inGraph));
      return enriched.some((node, i) => node !== block[i]) ? enriched : block;
    }
    if (!block || typeof block !== 'object') return block;
    let enriched = block;
    if (block['@graph'] !== undefined) {
      const graph = enrichArticle(block['@graph'], true);
      if (graph !== block['@graph']) enriched = { ...block, '@graph': graph };
    }
    const types = Array.isArray(block['@type']) ? block['@type'] : [block['@type']];
    const isArticle = types.some((type: unknown) => type === 'Article' || type === 'BlogPosting');
    if (isArticle && (!block['@id'] || block['@id'] === defaults['@id'])) {
      foundArticle = true;
      return { ...(inGraph ? graphDefaults : defaults), ...enriched };
    }
    return enriched;
  };
  const enriched = jsonld.map((block) => enrichArticle(block));
  return foundArticle ? enriched : [fallback, ...enriched];
}

// Site-wide WebSite + Organization (same data as the Yoast graph on the WordPress site).
// SearchAction is left out: the static site has no ?s= search.
// On /ua/ pages the WebSite node is the Ukrainian site (/ua/, inLanguage uk); Organization is the same entity.
// TODO(ua): add the Ukrainian WebSite description from docs/ua-content/hub.md once it exists.
export function siteGraph(lang: Lang = 'en') {
  const website =
    lang === 'uk'
      ? {
          '@type': 'WebSite',
          '@id': `${SITE.url}/ua/#website`,
          url: `${SITE.url}/ua/`,
          name: SITE.name,
          alternateName: SITE.name,
          publisher: { '@id': `${SITE.url}/#organization` },
          inLanguage: 'uk',
        }
      : {
          '@type': 'WebSite',
          '@id': `${SITE.url}/#website`,
          url: `${SITE.url}/`,
          name: SITE.name,
          alternateName: SITE.name,
          description: 'Website design, Digital marketing, Web development, Online stores',
          publisher: { '@id': `${SITE.url}/#organization` },
          inLanguage: 'en-US',
        };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      website,
      {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: {
          '@type': 'ImageObject',
          '@id': `${SITE.url}/#/schema/logo/image/`,
          url: abs('/wp-content/uploads/2024/05/cropped-logo_new5-1.png'),
          contentUrl: abs('/wp-content/uploads/2024/05/cropped-logo_new5-1.png'),
          width: 512,
          height: 512,
          caption: SITE.name,
        },
        image: { '@id': `${SITE.url}/#/schema/logo/image/` },
        sameAs: [
          'https://www.facebook.com/tarasovs.web/',
          'https://www.instagram.com/tarasovs.me/',
          'https://www.linkedin.com/company/tarasovs-digital-agency/',
          // Google Business Profile (Giroc, Timiș); cid from the maps.app.goo.gl link in lib/nav.ts
          'https://www.google.com/maps?cid=14781910386875247520',
          // /ua/ pages also list the Ukrainian Facebook page
          ...(lang === 'uk' ? [FACEBOOK_UA] : []),
        ],
        description:
          'Europe-based digital agency helping businesses in the US, UK and Europe build websites that rank on Google and get cited by AI-powered search platforms including ChatGPT, Perplexity and Google AI Overviews.',
        foundingDate: '2018',
        founder: { '@type': 'Person', name: 'Yurii Tarasov', url: abs('/about/') },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Str. Narcisei 64',
          addressLocality: 'Giroc',
          addressRegion: 'Timis',
          postalCode: '307220',
          addressCountry: 'RO',
        },
        telephone: '+40748708694',
        email: 'hello@tarasovs.me',
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'customer service', email: 'hello@tarasovs.me', telephone: '+40748708694', availableLanguage: ['English', 'Ukrainian', 'Romanian'], areaServed: ['US', 'GB', 'EU'] },
          { '@type': 'ContactPoint', contactType: 'sales', email: 'work@tarasovs.me', availableLanguage: ['English'], areaServed: ['US', 'GB', 'EU'] },
        ],
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Place', name: 'European Union' },
        ],
        knowsAbout: ['Search Engine Optimization', 'Generative Engine Optimization', 'AI Search Optimization', 'Web Design', 'Web Development', 'Framer Development', 'Webflow Development', 'WordPress Development', 'Technical SEO', 'Local SEO'],
      },
    ],
  };
}
