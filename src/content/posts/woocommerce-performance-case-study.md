---
title: "WooCommerce Can Be Fast: A Real Performance Case Study"
slug: "woocommerce-performance-case-study"
pubDate: "2026-12-14"
excerpt: "A real WooCommerce performance case study: 94 mobile and 99 desktop in PageSpeed Insights, with responsive images, selective assets and theme-level changes."
categories: ["wordpress", "seo"]
tags: ["wordpress", "woocommerce", "performance"]
cover: {"src":"/wp-content/uploads/2026/12/woocommerce-pagespeed-results.webp","alt":"PageSpeed Insights homepage reports for Yakovchuk Iris: mobile Performance 94 and desktop Performance 99","width":1800,"height":1440,"fit":"contain"}
seo:
  title: "WooCommerce Performance Case Study: 94 Mobile, 99 Desktop"
  description: "A real WooCommerce performance case study: 94 mobile and 99 desktop in PageSpeed Insights, with responsive images, selective assets and theme-level changes."
  canonical: "/woocommerce-performance-case-study/"
  robots: "index, follow"
  ogImage: "/wp-content/uploads/2026/12/woocommerce-pagespeed-results.webp"
jsonld:
  - {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Can WooCommerce achieve a mobile PageSpeed score above 90?","acceptedAnswer":{"@type":"Answer","text":"Yes. The saved homepage report in this case recorded 94 on mobile. That result belongs to this page and its test conditions, rather than being a guarantee for every page or store."}},{"@type":"Question","name":"Did this optimization require a platform migration?","acceptedAnswer":{"@type":"Answer","text":"The store continued to use WordPress and WooCommerce. The performance work described here was implemented at the theme level, with the existing design and features retained."}},{"@type":"Question","name":"Does a higher PageSpeed score prove better sales or Google rankings?","acceptedAnswer":{"@type":"Answer","text":"A PageSpeed report measures performance and automated checks. Evaluating sales requires order or conversion data, and evaluating search growth requires search-performance data over comparable periods. This case does not claim either outcome."}}]}
---

<p class="resource-byline">By Yurii Tarasov · 8 min read</p>

<section class="resource-answer" aria-label="Quick answer"><div class="resource-answer-label">Quick Answer</div><p>The homepage of Yakovchuk Iris, a live WordPress and WooCommerce nursery shop, recorded 94 for mobile Performance and 99 for desktop in PageSpeed Insights. The work focused on responsive images, prioritizing the hero image, more selective asset loading and deferred jQuery within a custom theme. The results are dated Lighthouse lab measurements of the homepage, with the existing design and store features retained.</p></section>

<nav class="resource-toc" aria-label="Table of contents"><div class="resource-toc-label">In this article</div><ol><li><a href="#the-project-an-image-rich-nursery-store">The project: an image-rich nursery store</a></li>
<li><a href="#the-recorded-pagespeed-results">The recorded PageSpeed results</a></li>
<li><a href="#what-we-changed">What we changed</a></li>
<li><a href="#why-the-custom-theme-mattered">Why the custom theme mattered</a></li>
<li><a href="#what-these-results-tell-us">What these results tell us</a></li>
<li><a href="#extend-the-checks-across-the-shopping-journey">Extend the checks across the shopping journey</a></li>
<li><a href="#what-this-case-means-for-another-woocommerce-store">What this case means for another WooCommerce store</a></li>
<li><a href="#frequently-asked-questions">Frequently asked questions</a></li>
<li><a href="#request-a-woocommerce-performance-review">Request a WooCommerce performance review</a></li></ol></nav>
<p>For an image-heavy plant nursery, photography is part of the product. Customers need to see the flowers, browse varieties and reach the catalog without waiting through an unnecessarily heavy first screen.</p>
<p>On <a href="https://yakovchuk-iris.in.ua/">Yakovchuk Iris</a>, the goal was to improve that first visit while keeping the WordPress and WooCommerce setup the business already used. We worked within the theme, preserving the visual design and the existing features.</p>
<p>This case study explains the recorded result, the implementation choices behind it and the checks that belong alongside a homepage performance report.</p>
<h2 id="the-project-an-image-rich-nursery-store">The project: an image-rich nursery store</h2>
<p>Yakovchuk Iris is a Ukrainian plant nursery selling irises and daylilies. Its website combines product categories, individual varieties, seasonal collections, search and educational content.</p>
<div class="resource-table-scroll" tabindex="0" role="region" aria-label="Project details"><table>
<thead>
<tr class="header">
<th scope="col">Project detail</th>
<th scope="col">Scope</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Website</td>
<td>yakovchuk-iris.in.ua</td>
</tr>
<tr class="even">
<td>Platform</td>
<td>WordPress and WooCommerce</td>
</tr>
<tr class="odd">
<td>Theme</td>
<td>Custom block theme</td>
</tr>
<tr class="even">
<td>Performance work</td>
<td>Theme-level image and asset-loading improvements</td>
</tr>
<tr class="odd">
<td>Page measured in this case study</td>
<td>The public homepage</td>
</tr>
<tr class="even">
<td>Recorded report</td>
<td>December 13, 2026, 22:56 GMT+2</td>
</tr>
</tbody>
</table></div>
<p>The homepage also contains WooCommerce product collections and a mini-cart. Those features need their supporting assets, even though the homepage is not the checkout page. The task was to make resource loading more deliberate while keeping the page useful.</p>
<p>This is the kind of implementation work we include in our <a href="/services/e-commerce/">WooCommerce development and e-commerce services</a>.</p>
<h2 id="the-recorded-pagespeed-results">The recorded PageSpeed results</h2>
<p>The saved PageSpeed Insights report contains separate mobile and desktop runs for the same homepage. We verified both views of the report.</p>
<div class="resource-table-scroll" tabindex="0" role="region" aria-label="Recorded PageSpeed results"><table>
<thead>
<tr class="header">
<th scope="col">Metric</th>
<th style="text-align: right;" scope="col">Mobile</th>
<th style="text-align: right;" scope="col">Desktop</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Performance</td>
<td style="text-align: right;"><strong>94/100</strong></td>
<td style="text-align: right;"><strong>99/100</strong></td>
</tr>
<tr class="even">
<td>Accessibility</td>
<td style="text-align: right;">100/100</td>
<td style="text-align: right;">100/100</td>
</tr>
<tr class="odd">
<td>Best Practices</td>
<td style="text-align: right;">100/100</td>
<td style="text-align: right;">100/100</td>
</tr>
<tr class="even">
<td>SEO</td>
<td style="text-align: right;">100/100</td>
<td style="text-align: right;">100/100</td>
</tr>
<tr class="odd">
<td>First Contentful Paint</td>
<td style="text-align: right;">1.7 s</td>
<td style="text-align: right;">0.4 s</td>
</tr>
<tr class="even">
<td>Largest Contentful Paint</td>
<td style="text-align: right;">2.6 s</td>
<td style="text-align: right;">0.6 s</td>
</tr>
<tr class="odd">
<td>Total Blocking Time</td>
<td style="text-align: right;">0 ms</td>
<td style="text-align: right;">0 ms</td>
</tr>
<tr class="even">
<td>Cumulative Layout Shift</td>
<td style="text-align: right;">0</td>
<td style="text-align: right;">0.008</td>
</tr>
<tr class="odd">
<td>Speed Index</td>
<td style="text-align: right;">4.3 s</td>
<td style="text-align: right;">1.2 s</td>
</tr>
</tbody>
</table></div>
<p>Source: <a href="https://pagespeed.web.dev/analysis/https-yakovchuk-iris-in-ua/snm0bud56geyp24d2hm1h7?hl=uk&amp;form_factor=mobile">saved mobile report</a> and <a href="https://pagespeed.web.dev/analysis/https-yakovchuk-iris-in-ua/snm0bud56geyp24d2hm1h7?hl=uk&amp;form_factor=desktop">saved desktop report</a>, December 13, 2026.</p>
<p>The mobile run used an emulated Moto G Power with slow-4G throttling; the desktop run used desktop emulation. Both were first-load, single-page tests using Lighthouse 13.7.0. These are individual recorded runs, rather than a median from repeated tests.</p>
<p><img width="1800" height="1440" loading="lazy" src="/wp-content/uploads/2026/12/woocommerce-pagespeed-results.webp" alt="PageSpeed Insights homepage reports for Yakovchuk Iris: mobile Performance 94 and desktop Performance 99" decoding="async"></p>
<p>The scores describe the conditions captured in that report. Lighthouse scores can vary with test conditions, as Google's <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring">performance scoring documentation</a> explains.</p>
<h2 id="what-we-changed">What we changed</h2>
<h3 id="responsive-avif-and-webp-images">Responsive AVIF and WebP images</h3>
<p>The hero photograph needs to look good across a wide desktop layout and a narrow phone screen. Serving one large image to every device makes that harder to do efficiently.</p>
<p>We introduced responsive image variants so the browser could choose an appropriate source. The published hero provides width candidates at 480, 800, 1200 and 1600 pixels, with AVIF delivery and WebP alternatives. Its <code>sizes</code> declaration reflects the layout: full viewport width on smaller screens and a smaller share of the desktop viewport.</p>
<p>In our implementation check, the browser selected an AVIF version of the hero. Other content photography also uses responsive sources, with lazy loading applied to images further down the page.</p>
<p>The useful distinction is between image format and image dimensions. A modern format helps, but delivering a desktop-sized image to a small display can still waste data. Google's <a href="https://web.dev/articles/serve-responsive-images">responsive image guidance</a> explains how <code>srcset</code> and <code>sizes</code> work together to guide that selection.</p>
<h3 id="earlier-discovery-of-the-hero-image">Earlier discovery of the hero image</h3>
<p>The first-screen photograph is important enough to prioritize. The published implementation includes a responsive image preload, matching the hero's intended display size, and marks the hero for eager loading with high fetch priority.</p>
<p>That gives the browser a clearer signal about which image matters first. Content images further down the page can follow a different loading policy.</p>
<p>The goal is to prioritize the actual first-screen resource and avoid competing preload requests for unnecessary variants. Google's <a href="https://web.dev/articles/optimize-lcp">LCP optimization guide</a> explains why resource discovery and loading priority matter when the main content is an image.</p>
<h3 id="more-selective-css-and-javascript-loading">More selective CSS and JavaScript loading</h3>
<p>We adjusted asset-loading rules so pages request the styles and scripts they actually use. WooCommerce and form-related resources were reviewed in the context of the templates that need them.</p>
<p>This needs page-level judgment. A homepage with a product collection and mini-cart still needs the resources supporting those features. A contact page, product detail page and checkout have different requirements.</p>
<p>Our approach kept those dependencies in view. Removing assets indiscriminately can produce an attractive performance score while breaking a menu, cart control or form. The useful outcome is a lighter page that still performs its job.</p>
<h3 id="deferred-jquery-with-its-dependencies-preserved">Deferred jQuery with its dependencies preserved</h3>
<p>The published jQuery and jQuery Migrate script tags use <code>defer</code>. For classic scripts, that moves execution until after document parsing while retaining their declared sequence.</p>
<p>WordPress provides <a href="https://developer.wordpress.org/reference/functions/wp_enqueue_script/">dependency-aware script loading strategies</a>. Applying those strategies needs to account for dependent scripts and any inline code that expects a library to exist immediately.</p>
<p>The lesson for another store is to inspect the dependency chain before changing execution timing. Deferring a library is a specific implementation decision, not a setting to apply blindly to every script on every WooCommerce site.</p>
<h2 id="why-the-custom-theme-mattered">Why the custom theme mattered</h2>
<p>The custom block theme gave us direct control over markup, image delivery and asset-loading rules. That made it possible to target the relevant templates without editing WordPress core or WooCommerce source files.</p>
<p>The changes were kept in separate Git commits, making individual adjustments reviewable and reversible. This also keeps the implementation easier to maintain than changes made directly inside vendor files.</p>
<p>A custom theme is one way to create that control. Existing themes can also be improved when their architecture and integrations allow it. For a particular store, the first step is to understand what is loading and why.</p>
<p>Our <a href="/services/website-development/">website development service</a> includes evaluating that implementation before defining the scope of a rebuild or optimization project.</p>
<h2 id="what-these-results-tell-us">What these results tell us</h2>
<p>The saved report demonstrates that this live WooCommerce homepage achieved a strong laboratory Performance score on both mobile and desktop. It also provides concrete timings and layout-stability measurements to examine beyond the headline scores.</p>
<p>There is still room to improve. The mobile lab LCP was 2.6 seconds and Speed Index was 4.3 seconds. The report continued to identify opportunities involving image delivery, render-blocking resources and cache policy.</p>
<p>The real-user section showed no data. Consequently, this report does not establish a field Core Web Vitals pass. A lab TBT of 0 ms also does not establish real-user INP. Google's <a href="https://web.dev/articles/vitals-tools">Core Web Vitals workflow guidance</a> explains the distinct roles of laboratory diagnostics and field measurements.</p>
<p>The same care applies to the other scores. A Lighthouse Accessibility score of 100 covers its automated checks, and an SEO score of 100 covers the checks in that audit. Neither replaces a manual accessibility review or a broader <a href="/services/seo-services/">technical SEO assessment</a>.</p>
<h2 id="extend-the-checks-across-the-shopping-journey">Extend the checks across the shopping journey</h2>
<p>A homepage report is a useful performance checkpoint. For an online store, the next validation should also cover representative catalog and transaction pages.</p>
<div class="resource-table-scroll" tabindex="0" role="region" aria-label="Shopping journey validation"><table>
<thead>
<tr class="header">
<th scope="col">Area</th>
<th scope="col">What to validate beyond this homepage report</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Category page</td>
<td>Image loading, filtering, pagination and product links</td>
</tr>
<tr class="even">
<td>Product page</td>
<td>Gallery, available options, availability and add-to-cart behavior</td>
</tr>
<tr class="odd">
<td>Cart</td>
<td>Correct products, quantity changes and totals</td>
</tr>
<tr class="even">
<td>Checkout</td>
<td>Address entry, shipping, payment flow and order confirmation in an appropriate test setup</td>
</tr>
<tr class="odd">
<td>Measurement</td>
<td>Agreed analytics events and any available real-user performance data</td>
</tr>
</tbody>
</table></div>
<p>This is the next-step validation scope, not a claim that the recorded homepage test exercised those flows. The report does not measure a conversion-rate or revenue increase.</p>
<p>Server-side page caching is another area to assess for suitable public pages. It needs WooCommerce-aware configuration: the official <a href="https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/">caching guidance</a> identifies Cart, Checkout and My Account as pages that need to remain dynamic. Caching is not presented here as a completed change responsible for the recorded scores.</p>
<h2 id="what-this-case-means-for-another-woocommerce-store">What this case means for another WooCommerce store</h2>
<p>For Yakovchuk Iris, the work centered on controlling the resources sent to the browser: the image variant, its priority, the assets required by a template and the timing of script execution.</p>
<p>The recorded 94 mobile and 99 desktop scores show what this implementation achieved under the saved test conditions. Another store needs its own assessment of images, theme behavior, integrations and shopping functions before a target can be defined.</p>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<h3 id="can-woocommerce-achieve-a-mobile-pagespeed-score-above-90">Can WooCommerce achieve a mobile PageSpeed score above 90?</h3>
<p>Yes. The saved homepage report in this case recorded 94 on mobile. That result belongs to this page and its test conditions, rather than being a guarantee for every page or store.</p>
<h3 id="did-this-optimization-require-a-platform-migration">Did this optimization require a platform migration?</h3>
<p>The store continued to use WordPress and WooCommerce. The performance work described here was implemented at the theme level, with the existing design and features retained.</p>
<h3 id="does-a-higher-pagespeed-score-prove-better-sales-or-google-rankings">Does a higher PageSpeed score prove better sales or Google rankings?</h3>
<p>A PageSpeed report measures performance and automated checks. Evaluating sales requires order or conversion data, and evaluating search growth requires search-performance data over comparable periods. This case does not claim either outcome.</p>
<h2 id="request-a-woocommerce-performance-review">Request a WooCommerce performance review</h2>
<p>Share your store URL and the pages or interactions that feel slow. We will review the current implementation and scope the work around the resources, templates and shopping functions that matter to your business.</p>
<p><a href="/services/e-commerce/">Request a WooCommerce performance review</a>.</p>

<p>Explore the <a href="/project/yakovchuk-iris/">Yakovchuk Iris website design and development case study</a> for more about the nursery project.</p>
