# SEO maintenance

Before deployment, run `npm --prefix pelinksweb run build` and `npm --prefix pelinksweb run test:seo`. When changing a corporate route, update both the manifest and Vercel route matcher. Update catalogue records in the existing data file and verify both local image renditions. Recheck noindex, 404s, untrusted query URLs and the analytics consent path after releases.

For launch, record the date range and compare 28-day intervals. Use Search Console for impressions, clicks, indexed pages and query/page positions, Maps dashboards for profile interactions, consented analytics for organic sessions and handoffs, and sales records for qualified leads and revenue. Record directory placements and referring domains through Search Console, Bing and web analytics. Where no provider is configured, enter **pending measurement**. Separate local map visibility observations by location and date.

| Review | Check |
| --- | --- |
| Weekly | Index errors, leading commercial query clusters, enquiry delivery, private URLs, broken catalogue links and asset errors |
| Monthly | Qualified leads, closed revenue, organic conversion rates, profile actions, referring domains, duplicates and product taxonomy |
| Quarterly | Verified address and NAP, project permissions, privacy configuration, crawler policy and production field performance |

Measure field CWV at the 75th percentile using CrUX where available. Targets are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Run mobile Lighthouse for the home, Visuals, Imprint hub, catalogue and a representative product after production is accessible. Record the test date, device mode, run count and median. Lighthouse goals are 90+ performance and 95+ SEO. [Core Web Vitals](https://web.dev/articles/vitals) · [PageSpeed Insights](https://pagespeed.web.dev/)

Review serving controls for approved search crawlers, including OAI-SearchBot, and check AI referrals where available. Google AI features use regular Google Search requirements. Bing indexing supplies visibility opportunities in Bing-led experiences. Recheck platform crawler policy before distinguishing search bot access from training crawlers. [Google AI features](https://developers.google.com/search/docs/appearance/ai-features) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots)
