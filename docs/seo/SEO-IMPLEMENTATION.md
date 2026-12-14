# Implementation and verification

- `pelinksweb/scripts/seo-pages.cjs` defines unique page titles and descriptions. `build-seo.cjs` generates HTML heads, structured data, the catalogue, product pages, crawl controls, and the client metadata manifest. `test-seo.cjs` verifies output against local files and simulates the Vercel route rules.
- `pelinksweb/package.json` uses root-relative assets and runs the generator in standard and Vercel builds. `vercel.json` routes corporate deep links, preserves the Imprint entry redirect, sets private-route crawl headers, marks fingerprinted bundles as immutable, and defines a 404 fallback. The production host must be configured separately.
- `pelinksweb/src/App.js` keeps metadata and page analytics in sync on corporate navigation. `pelinksweb/public/seo-runtime.js` manages the head and consent-controlled events.
- `pelinksweb/src/components/ContactPage.tsx` hands valid contact enquiries to WhatsApp. `pelinksweb/public/imprint/catalogue.js`, `products.js`, `products-data.js`, and `product-detail.js` retain catalogue filters, product configuration and custom quote prefilling. New product and calculator handoffs keep specifications out of the URL when tab storage is available. Old query links remain supported.
- `pelinksweb/public/robots.txt` defaults to no crawling until a verified build generates the production policy. Imprint `navigation.js` recognises the new product URLs as part of the catalogue.
- `AboutUsSection.tsx`, `Footer.tsx`, `ServicesSection.tsx`, `PortfolioSection.tsx`, and `ClientsSection.tsx` repair internal destinations using existing sections. `PelinksVisuals.js` corrects heading levels using the existing styles and words. `ServiceTemplate.tsx` skips missing placeholder requests and defers loading real gallery images.
- `pelinksweb/src/utils/pdfGenerator.ts` defers the two PDF libraries until an existing export action requests them. Public entry pages avoid their download.

The isolated SEO fixture produced 165 canonical public URLs, including 127 product details. Tests checked unique titles, sitemap membership, canonical values, JSON-LD consistency, every product image, and preview exclusions. These checks used a reserved fixture origin and simulated Vercel routes. The local build emitted zero indexable URLs without a configured production origin. An explicitly production Vercel build requires the verified origin before it can replace the current live deployment.

Corporate metadata is server-delivered as static HTML. Corporate page bodies remain client-rendered and need Google URL Inspection on the actual host. Imprint catalogue and product bodies can be read without JavaScript. Product schema contains no Offer, review or rating, so merchant and product snippet enhancements cannot be assumed. The general structured-data shape and the emitted URLs were checked locally. Google validation and social preview rendering need public URLs.

No new packages or tracking credentials were added. Catalogue images use the existing local WebP pairs with their approved crop and corresponding alternative text. Product pages set a responsive source set, intrinsic dimensions and high fetch priority for the main image. Catalogue images retain lazy loading. Existing brand art and 3D assets remain in place.

Chrome checked 40 public entry pages at 390px and 1440px, plus a representative canonical and legacy product page. The follow-up crawl checked 169 distinct rendered internal link paths. It found no local image failures or horizontal overflow and flagged the existing missing profile download and four unmatched anchors. The browser exercised catalogue search, product configuration, query-free quote prefilling and both WhatsApp draft handoffs, intercepting browser calls to prevent actual messages. The analytics test used a local mock for consent, revocation and payload checks. Live analytics were not activated.

CRA build and TypeScript checks passed. CRA emitted existing lint warnings in workspace components and the project has no standalone lint task. Jest stopped at the existing missing `@testing-library/jest-dom` module in test setup. The CRA output reports 227.48 kB gzipped for the main corporate JavaScript bundle, down 157.78 kB after deferring PDF dependencies.

### Local mobile timing sample

One cold Chrome run per route at 390px, with 4× CPU slowdown, 150 ms latency, 200,000 bytes/s downstream, and third-party requests blocked. The local route simulator does not apply production CDN compression. DOM-ready time and observed LCP/CLS are synthetic measurements from this run.

| Route | DOM ready | Observed LCP | Observed layout shift |
| --- | ---: | ---: | ---: |
| Corporate home | 7.32 s | Unavailable | 0.000 |
| Pelinks Visuals | 6.06 s | Unavailable | 0.000 |
| Imprint home | 1.85 s | 1.27 s | 0.009 |
| Imprint catalogue | 2.99 s | 1.38 s | 0.001 |
| Custom Gift Boxes | 1.09 s | 1.01 s | 0.000 |

Production mobile Lighthouse, field CWV including INP, third-party asset availability, social preview rendering, and index status are pending.

Reference guidance on crawlable rendered content, image sitemaps, and search feature eligibility. [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps) · [Product structured data](https://developers.google.com/search/docs/appearance/structured-data/product).
