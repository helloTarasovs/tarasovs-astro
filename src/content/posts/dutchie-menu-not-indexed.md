---
title: "Dutchie Menu Not Showing on Google? An Indexing Checklist"
slug: "dutchie-menu-not-indexed"
pubDate: "2026-12-14"
excerpt: "Diagnose missing Dutchie menu pages with a practical checklist for Search Console, SEO settings, sitemaps, canonicals, age gates and crawlability."
categories: ["seo"]
tags: ["seo","dutchie"]
cover:
  src: "/wp-content/uploads/2026/12/dutchie-menu-indexing-url-inspection.webp"
  alt: "Dispensary product menu beside a URL inspection panel, with a blue magnifying glass highlighting /menu/flower/."
  width: 1254
  height: 1254
seo:
  title: "Dutchie Menu Not Showing on Google? Indexing Checklist"
  description: "Diagnose missing Dutchie menu pages with a practical checklist for Search Console, SEO settings, sitemaps, canonicals, age gates and crawlability."
  canonical: "/dutchie-menu-not-indexed/"
  robots: "index, follow"
jsonld:
  - {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can Google index a Dutchie iframe menu?","acceptedAnswer":{"@type":"Answer","text":"Yes, embedded menus can have indexing support. Check the exact URLs your integration produces and inspect their status. The result can differ from one store or configuration to another."}},{"@type":"Question","name":"Does “URL is available to Google” mean the page is indexed?","acceptedAnswer":{"@type":"Answer","text":"No. That is a live-test result about the current page. Use the indexed inspection record to check inclusion, then Performance data to see whether the page earns search impressions."}},{"@type":"Question","name":"Will Product schema solve a missing menu page?","acceptedAnswer":{"@type":"Answer","text":"It does not replace URL discovery or crawl access. Also, Google's Product rich-result guidelines exclude recreational drugs. Keep technical validation, indexing and eligibility for a particular search feature separate."}}]}
---

<p class="resource-byline">By Yurii Tarasov · 8 min read</p>

<section class="resource-answer" aria-label="Quick answer">
<div class="resource-answer-label">Quick Answer</div>
<p>If your Dutchie menu is not showing on Google, inspect a specific menu or product URL in Search Console before changing platforms. Identify how the menu is delivered, then check discovery, crawl access, rendering, indexing directives and canonical selection. An embedded menu can have search visibility; the configuration and the evidence from your own URLs determine the next step.</p>
</section>

<nav class="resource-toc" aria-label="Table of contents">
<div class="resource-toc-label">In this article</div>
<ol>
<li><a href="#1-identify-the-menu-configuration-you-actually-have">Identify the menu configuration you actually have</a></li>
<li><a href="#2-separate-not-indexed-from-not-ranking">Separate “not indexed” from “not ranking”</a></li>
<li><a href="#3-check-what-happens-when-the-url-opens-directly">Check what happens when the URL opens directly</a></li>
<li><a href="#4-review-the-content-google-can-render">Review the content Google can render</a></li>
<li><a href="#5-check-robots-and-canonical-signals-together">Check robots and canonical signals together</a></li>
<li><a href="#6-verify-seo-settings-and-the-correct-sitemap-route">Verify SEO settings and the correct sitemap route</a></li>
<li><a href="#7-make-useful-catalog-pages-discoverable-from-the-website">Make useful catalog pages discoverable from the website</a></li>
<li><a href="#8-turn-the-findings-into-a-fix-list">Turn the findings into a fix list</a></li>
<li><a href="#when-should-you-consider-a-different-dutchie-setup">When should you consider a different Dutchie setup?</a></li>
<li><a href="#frequently-asked-questions">Frequently asked questions</a></li>
<li><a href="#request-a-dutchie-menu-indexing-audit">Request a Dutchie menu indexing audit</a></li>
<li><a href="#download-audit-template">Download the audit template</a></li>
</ol>
</nav>

<img src="/wp-content/uploads/2026/12/dutchie-menu-indexing-url-inspection.webp" alt="Dispensary product menu beside a URL inspection panel, with a blue magnifying glass highlighting /menu/flower/." width="1254" height="1254" loading="eager" fetchpriority="high" decoding="async" />
<p>Your menu opens on a phone. Customers can choose a product and place an order. But Google seems to show only your homepage, or sends shoppers to a marketplace instead of your store.</p>
<p>That gap can come from several places. A product might have no discoverable URL, an age gate might prevent its content from loading, or Google might have selected a different canonical. A page can also be indexed and simply rank poorly for the searches you tested.</p>
<p>This checklist helps separate those problems so you can scope the right <a href="/dutchie-menu-seo/">Dutchie menu SEO work</a>.</p>
<h2 id="1-identify-the-menu-configuration-you-actually-have">1. Identify the menu configuration you actually have</h2>
<p>Start with the address bar and the integration details from your provider. The word “Dutchie” alone does not describe how your website serves the catalog.</p>
<div class="table-scroll" tabindex="0" role="region" aria-label="Audit table 1"><table>
<thead>
<tr class="header">
<th scope="col">Configuration</th>
<th scope="col">What to identify in your audit</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Embedded menu</td>
<td>The parent page, the embedded storefront and any generated search URLs</td>
</tr>
<tr class="even">
<td>Subdomain storefront</td>
<td>The menu hostname and the property that covers it in Search Console</td>
</tr>
<tr class="odd">
<td>E-Commerce Pro with a proxy</td>
<td>The menu path on your main domain and the routing behind it</td>
</tr>
<tr class="even">
<td>Custom API storefront</td>
<td>The application responsible for product URLs, rendering and metadata</td>
</tr>
</tbody>
</table></div>
<p><a href="https://support.dutchie.com/hc/en-us/articles/16717615088659-Dutchie-E-Commerce-SEO-frequently-asked-questions">Dutchie's SEO FAQ</a> describes partial indexing for embedded menus. An iframe is therefore a reason to investigate the setup, not proof that every product is invisible.</p>
<p>For a proxied configuration, <a href="https://support.dutchie.com/hc/en-us/articles/46616060966035-Cloudflare-setup-for-Dutchie-E-Commerce-Pro">Dutchie's Cloudflare documentation</a> describes serving the storefront under a path on the main domain. Confirm the configuration with Dutchie rather than inferring it from a plan name.</p>
<p>Save the menu landing URL, one category URL and three current product URLs. Include examples from each location if the business has multiple stores.</p>
<h2 id="2-separate-not-indexed-from-not-ranking">2. Separate “not indexed” from “not ranking”</h2>
<p>Use the exact URL you expect a customer to find. A search for the store name does not tell you whether an individual menu page is indexed.</p>
<p>In Search Console, open a property that covers that URL, paste it into URL Inspection and examine the indexed result. Then run a live test if you need to check the current implementation.</p>
<p><a href="https://support.google.com/webmasters/answer/9012289/">Google distinguishes the indexed record from the live URL test</a>. A successful live test does not establish that the page is already indexed or predict Google's final canonical selection.</p>
<div class="table-scroll" tabindex="0" role="region" aria-label="Audit table 2"><table>
<thead>
<tr class="header">
<th scope="col">What you find</th>
<th scope="col">Where to investigate next</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>The URL is unknown to Google</td>
<td>Links, sitemap discovery and whether the URL is publicly accessible</td>
</tr>
<tr class="even">
<td>Crawling or fetching fails</td>
<td>Server responses, robots rules, authentication or security controls</td>
</tr>
<tr class="odd">
<td>Indexing is blocked</td>
<td>The page's robots directives and the template generating them</td>
</tr>
<tr class="even">
<td>Another canonical is selected</td>
<td>The other page, duplicate content and conflicting URL signals</td>
</tr>
<tr class="odd">
<td>The URL is indexed but receives few impressions</td>
<td>Search demand, relevance, content and competition</td>
</tr>
</tbody>
</table></div>
<p>Record the last crawl date. If you fixed the page yesterday but Google's indexed record is older, you are looking at the earlier version. Google's <a href="https://support.google.com/webmasters/answer/12482179?hl=en">single-page troubleshooting guide</a> explains which inspection fields to review.</p>
<h2 id="3-check-what-happens-when-the-url-opens-directly">3. Check what happens when the URL opens directly</h2>
<p>Open each saved product link in a fresh browser session. Do this before selecting a store or accepting an age prompt.</p>
<p>Does it load the expected product at the correct location? Does the address remain stable? Does it redirect to the homepage, an empty menu or a store selector that loses the product?</p>
<p>These are useful customer tests as well as technical checks. A link that works only after browsing from the homepage is a poor landing page for a first-time visitor.</p>
<p>Ask the developer to record the HTTP response and any redirects. Keep a row for each tested URL rather than writing “the menu works” against the entire catalog.</p>
<h2 id="4-review-the-content-google-can-render">4. Review the content Google can render</h2>
<p>Compare the product name, store identity and availability visible to a shopper with the rendered page available through URL Inspection. If the result contains only a loading state or navigation, investigate the missing resources and application behavior.</p>
<p>Google can process JavaScript, so absence from the initial HTML is not enough to prove that a page cannot be indexed. Its <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">JavaScript SEO documentation</a> explains the separate crawling, rendering and indexing stages.</p>
<p>An age gate deserves its own test. Check whether it overlays accessible content, redirects the visitor away, or prevents the underlying page from loading until an interaction occurs. Document the behavior without a saved cookie and after verification.</p>
<p>Keep the substantive page consistent for users and search engines. An indexing fix should improve access to the actual catalog rather than create a separate search-only version.</p>
<h2 id="5-check-robots-and-canonical-signals-together">5. Check robots and canonical signals together</h2>
<p>A crawl block and an indexing block are different controls. <a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro">Google's robots.txt guidance</a> explains that a disallowed URL can still appear in search without its page content. Check the URL's robots rules, meta robots and response headers separately.</p>
<p>For canonicals, compare the declared preference with Google's selected URL. Look for an accidental rule that points every product at the menu homepage, or sends one location's catalog to another store.</p>
<p><a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls">Google describes canonical annotations as signals for duplicate or very similar pages</a>. A store selector, duplicate parameter URL and genuinely distinct location page require different decisions.</p>
<p>Dutchie documents an embed-specific canonical consideration. Treat that as a configuration question to verify with the provider and your developer. Removing canonical tags across the whole website is not a general menu SEO fix.</p>
<h2 id="6-verify-seo-settings-and-the-correct-sitemap-route">6. Verify SEO settings and the correct sitemap route</h2>
<p>Check the current SEO settings in Dutchie Admin and confirm that the relevant feature is active for your integration.</p>
<p>For an embedded menu, Dutchie's FAQ directs operators to copy the menu sitemap declaration from its SEO settings into the website's robots.txt. That provider-hosted sitemap uses a different submission route from your main website sitemap. Preserve existing robots directives and use the exact declaration supplied for your store.</p>
<p>For menu URLs on your own domain, review the sitemap generated by that implementation. Google's <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap">sitemap guidance</a> recommends listing the preferred URLs you want in search results.</p>
<p>Check a sample of entries against the audit sheet. A sitemap full of redirects, unavailable products or the wrong location's URLs needs investigation. A submitted sitemap does not by itself establish that its contents are indexed.</p>
<h2 id="7-make-useful-catalog-pages-discoverable-from-the-website">7. Make useful catalog pages discoverable from the website</h2>
<p>Give customers clear paths from the website to the appropriate store and menu. Where the integration supports stable category links, connect relevant educational content to the matching category.</p>
<p>A guide to choosing edibles can help a reader reach that store's edible selection. A local landing page can help them reach the right pickup location. Check both destinations on mobile, including a direct visit without stored preferences.</p>
<p>For a multi-store business, write down which location each link should open. Otherwise, a technically accessible menu can still send a shopper to inventory they cannot collect at their chosen store. Our <a href="/multi-location-dispensary-seo-guide/">multi-location dispensary SEO guide</a> explains how to map those connections.</p>
<h2 id="8-turn-the-findings-into-a-fix-list">8. Turn the findings into a fix list</h2>
<p>Use one row per URL. Start with a manageable sample and expand it when a repeated template problem appears.</p>
<div class="table-scroll" tabindex="0" role="region" aria-label="Audit table 3"><table>
<thead>
<tr class="header">
<th scope="col">Field</th>
<th scope="col">What to record</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>URL and store</td>
<td>The exact address and the location it serves</td>
</tr>
<tr class="even">
<td>Page role</td>
<td>Location, menu, category or product</td>
</tr>
<tr class="odd">
<td>Direct landing behavior</td>
<td>Correct page, redirect, gate or error</td>
</tr>
<tr class="even">
<td>Inspection result</td>
<td>Indexed status and last crawl date</td>
</tr>
<tr class="odd">
<td>Canonical comparison</td>
<td>Declared preference and Google's selection</td>
</tr>
<tr class="even">
<td>Rendered content</td>
<td>Whether the expected store and product information appear</td>
</tr>
<tr class="odd">
<td>Next action</td>
<td>A specific fix, owner and recheck date</td>
</tr>
</tbody>
</table></div>
<p>Group the work by cause. A shared template error may affect hundreds of URLs; an outdated link may affect only one. Prioritize fixes that restore access to important pages or prevent customers landing at the wrong store.</p>
<h2 id="when-should-you-consider-a-different-dutchie-setup">When should you consider a different Dutchie setup?</h2>
<p>Start by establishing what the current implementation can support. Correcting a blocked page, broken route or missing sitemap declaration is a different project from replacing the storefront.</p>
<p>If the catalog needs URL control or customization your current setup cannot provide, compare the available options. Dutchie's <a href="https://support.dutchie.com/hc/en-us/articles/45088904152083-Dutchie-E-Commerce-vs-Dutchie-E-Commerce-Pro-Essential-Differentiations">Standard and Pro comparison</a> identifies advanced URL customization among Pro's additional capabilities.</p>
<p>Before a migration, inventory existing indexed URLs and plan what will happen to each one. Our <a href="/verdi-cannabis-dutchie-pro-case-study/">Verdi Cannabis migration case study</a> describes that URL-mapping and verification work. The same planning principle applies even when your starting configuration differs.</p>
<p>If a move is justified, our <a href="/dutchie-pro-migration-seo/">Dutchie Pro migration SEO service</a> covers the transition and its search implications.</p>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<h3 id="can-google-index-a-dutchie-iframe-menu">Can Google index a Dutchie iframe menu?</h3>
<p>Yes, embedded menus can have indexing support. Check the exact URLs your integration produces and inspect their status. The result can differ from one store or configuration to another.</p>
<h3 id="does-url-is-available-to-google-mean-the-page-is-indexed">Does “URL is available to Google” mean the page is indexed?</h3>
<p>No. That is a live-test result about the current page. Use the indexed inspection record to check inclusion, then Performance data to see whether the page earns search impressions.</p>
<h3 id="will-product-schema-solve-a-missing-menu-page">Will Product schema solve a missing menu page?</h3>
<p>It does not replace URL discovery or crawl access. Also, Google's <a href="https://developers.google.com/search/docs/appearance/structured-data/product-snippet">Product rich-result guidelines</a> exclude recreational drugs. Keep technical validation, indexing and eligibility for a particular search feature separate.</p>
<h2 id="request-a-dutchie-menu-indexing-audit">Request a Dutchie menu indexing audit</h2>
<p>Send your website URL, menu provider configuration and the store locations involved. We will scope an audit around the pages Google can access, the URLs it has indexed and the fixes your implementation needs.</p>
<p><a href="/dutchie-menu-seo/">Request a Dutchie menu indexing audit</a>.</p>

<h2 id="download-audit-template">Download the audit template</h2>
<p><a href="/downloads/dutchie-indexing-audit-template.csv" download>Download the Dutchie indexing audit template (CSV)</a>. Use this worksheet to record your own audit findings.</p>

<style>
.resource-byline { color: var(--color-text-muted); font-size: var(--text-sm); }
.post-body .table-scroll { overflow-x: auto; margin-block: var(--space-5); border: 1px solid var(--color-border); border-radius: var(--radius-md); }
.post-body .table-scroll table { display: table; width: 100%; min-width: 420px; margin: 0; }
.post-body .table-scroll th { background: var(--color-surface-2); }
</style>
