# Analytics setup

Set values on the **Production** build environment only and rebuild. Public identifiers describe accounts and verification records. Keep account and API credentials in systems designed for secrets.

| Variable | Purpose |
| --- | --- |
| `PELINKS_SITE_URL` | Verified HTTPS origin, with no path, query string or fragment |
| `PELINKS_GOOGLE_VERIFICATION` | Optional Google Search Console HTML verification content for the homepage |
| `PELINKS_BING_VERIFICATION` | Optional Bing Webmaster Tools HTML verification content for the homepage |
| `PELINKS_GA4_ID` | Optional public measurement ID for direct GA4. Use this or GTM. |
| `PELINKS_GTM_ID` | Optional public container ID for GTM. Use this or direct GA4. |

1. Prefer DNS domain verification for Search Console. In Bing add or import the site and finish verification. Submit the public sitemap after confirming it loads. [Search Console](https://search.google.com/search-console/about) · [Bing Webmaster Tools](https://www.bing.com/webmasters/)
2. Create or select the company web data stream. Before enablement, turn off GA4 Enhanced Measurement and any automatic form, outbound, site search or URL capture. For GTM, accept only the named `pelinks_*` events in [lead tracking](LEAD-TRACKING.md). Pass the supplied allowlisted fields to GA4, disable automatic pageviews and exclude DOM or URL-reading tags. [Google Analytics](https://analytics.google.com/) · [Google Tag Manager](https://tagmanager.google.com/)
3. Connect the owner-approved consent manager. On each page, after `pelinks:analytics-ready` or when the function is already available, call `window.pelinksSetAnalyticsConsent(true)` only if the visitor has granted analytics consent. Call it with `false` when they withdraw. Review the production privacy notice and expiry, revocation and regional behaviour before configuring tags. The runtime itself loads no vendor until consent.
4. In Tag Assistant or GA4 DebugView, verify a single pageview, the intended events, campaign attribution and the payload. Repeat with consent denied and with a synthetic private query value. Confirm no tags load on fresh private/unsupported query URLs, including older quote-prefill URLs. Review referrer handling and the collection event payload in the Network panel. [Google Analytics DebugView](https://support.google.com/analytics/answer/7201382)
5. Keep Clarity inactive pending review. If approved, establish a separate consent-controlled deployment, exclude Imprint quote/order pages and the workspace, mask all inputs, review recordings and retention, and verify revocation. [Microsoft Clarity](https://clarity.microsoft.com/)

The event code sends a pathname and approved campaign values when collection is allowed, external referrer origin only, and the division. It excludes arbitrary URL parameters, hashes, user-entered values and private-route events. Vendor settings remain the responsibility of the account owner. No vendor has been activated or externally verified.
