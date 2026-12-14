# Pelinks SEO audit

The baseline is the local source tree and its Vercel configuration. There is no verified live production property, traffic export, field performance report or Maps profile in this audit. Both HTTPS variants of the domain suggested by the company email were inaccessible during public lookup. The domain stays unconfigured until its ownership and deployment are verified.

| Finding | Outcome |
| --- | --- |
| Corporate routes shared the homepage head. Relative bundle URLs made clean deep links fragile. | Build output provides dedicated HTML heads and root-relative bundles. Vercel maps known corporate paths to their corresponding HTML. The corporate body still renders through React. |
| The Imprint catalogue and product pages required JavaScript to expose product links, descriptions and images. | The catalogue and 127 product detail pages now have indexable content in their HTML. Legacy query links still load through the original product template. |
| The site advertised no sitemap and had no production or preview policy. | The build derives XML and robots directives from a verified origin configuration and the existing route and product inventories. |
| Corporate contact form printed customer information to the browser console without sending the enquiry. | The form now opens a WhatsApp draft addressed to the official number. It records no form values in analytics. |
| Corporate About, Services, Portfolio, and Clients links had missing destinations. | Restored the internal anchors using existing sections and redirected the old About URL. The follow-up crawl found a missing `/profile.pdf` and four unmatched targets (`#board`, `#management`, `#values`, `#profile`). They require approved destinations or assets. |
| Generic service galleries requested six missing placeholder files. | Removed those requests and kept the existing visual placeholders. Actual image URLs passed to that template are lazy-loaded. The browser crawl blocked third-party assets, so it does not establish their public availability. |
| Pelinks Visuals used level-three headings for top-level sections and level-four headings for the case study cards. | Corrected those heading levels with the existing labels and styling classes. |
| Public phone labels disagree. The corporate contact map uses an unverified embed. | Existing labels and map are preserved for approval. Use the official number for enquiries and listings. Confirm the address, public hours, map pin and pickup arrangements before updating the visible contact details. |
| Company and product data lacked consistent machine-readable identity. | Build-time JSON-LD covers the organisation, website, pages, named services, and products with breadcrumbs. Prices, ratings, availability, reviews and the full address are omitted. |
| Private, utility and thin pages needed indexability rules. | The workspace and construction routes use noindex and private cache headers. Imprint track orders, cost calculator and the legacy product template are outside the sitemap. |
| Imprint gallery manifest has no published photos. | Request permission to publish original photos. Review whether the gallery should remain indexed if it will stay empty. |
| Corporate bundles included both private-area PDF libraries. | Deferred their download until export. The main bundle fell from 385.26 kB to 227.48 kB gzipped. Authenticated PDF exports require a workspace account to verify end to end. |

Approval items include harmonising the public phone labels, replacing the map after pin verification, reviewing client logos and sample project claims for publication rights, and adding approved original project content. See [manual actions](MANUAL-ACTIONS-REQUIRED.md).
