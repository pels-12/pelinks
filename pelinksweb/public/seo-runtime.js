(() => {
    const query = selector => document.querySelector(selector);
    const config = JSON.parse(query('meta[name="pelinks-analytics"]')?.content || "{}");
    const normalize = path => path.replace(/\/$/, "") || "/";
    const isCorporate = !/^\/imprint(?:\/|$)/.test(location.pathname);
    const localEvents = new Set(["contact_whatsapp_handoff", "quote_whatsapp_handoff", "artwork_selected", "product_enquiry_started"]);
    const restricted = path => /^\/(?:internal(?:\/|$)|under-construction|404\.html|imprint\/(?:track-orders|product)\.html)/i.test(path);
    const approvedCampaigns = {
        utm_source: new Set(["google", "bing", "apple", "facebook", "instagram", "linkedin", "pinterest", "youtube", "tiktok", "finelib", "businesslist"]),
        utm_medium: new Set(["organic", "referral", "social"]),
        utm_campaign: new Set(["business_profile", "directory", "company_profile"])
    };
    let consent = false;
    let loaded = false;
    let lastPage = "";
    let metadata;
    let headPath = normalize(location.pathname);
    const quoteServices = new Set(["General Printing", "Branded Merchandise", "Corporate Gifts", "Custom Packaging", "Event Souvenirs", "Promotional Products"]);

    const meta = (name, value, attribute = "name") => {
        let tag = query(`meta[${attribute}="${name}"]`);
        if (!tag) {
            tag = document.createElement("meta");
            tag.setAttribute(attribute, name);
            document.head.append(tag);
        }
        tag.content = value;
    };

    async function updateCorporateHead() {
        const path = normalize(location.pathname);
        if (path === headPath) return;
        metadata ||= fetch("/corporate-seo.json").then(response => response.json()).catch(() => ({}));
        const pages = await metadata;
        if (path !== normalize(location.pathname)) return;
        const entry = pages[path] || pages["/internal"];
        if (!entry) return;
        headPath = path;
        document.title = entry.title;
        meta("description", entry.description);
        meta("robots", entry.robots);
        meta("og:title", entry.title, "property");
        meta("og:description", entry.description, "property");
        meta("twitter:title", entry.title);
        meta("twitter:description", entry.description);
        query('link[rel="canonical"]')?.remove();
        query("#pelinks-structured-data")?.remove();
        for (const [attribute, name] of [["property", "og:url"], ["property", "og:image"], ["property", "og:image:alt"], ["name", "twitter:image"], ["name", "twitter:image:alt"]]) {
            query(`meta[${attribute}="${name}"]`)?.remove();
        }
        if (entry.canonical) {
            const canonical = document.createElement("link");
            canonical.rel = "canonical";
            canonical.href = entry.canonical;
            const graph = document.createElement("script");
            graph.id = "pelinks-structured-data";
            graph.type = "application/ld+json";
            graph.textContent = JSON.stringify(entry.graph);
            document.head.append(canonical, graph);
            meta("og:url", entry.canonical, "property");
            meta("og:image", entry.image, "property");
            meta("og:image:alt", "Pelinks Synergy Ltd", "property");
            meta("twitter:image", entry.image);
            meta("twitter:image:alt", "Pelinks Synergy Ltd");
        }
    }

    function safeLocation() {
        const url = new URL(location.href);
        const canonical = query('link[rel="canonical"]');
        if (restricted(url.pathname) || !canonical || normalize(new URL(canonical.href).pathname) !== normalize(url.pathname)) return "";
        const campaign = new URLSearchParams();
        for (const [key, value] of url.searchParams) {
            if (url.pathname === "/imprint/quote.html" && key === "service" && quoteServices.has(value)) continue;
            if (!Object.hasOwn(approvedCampaigns, key) || !approvedCampaigns[key].has(value)) return "";
            campaign.set(key, value);
        }
        return canonical.href + (campaign.size ? "?" + campaign : "");
    }

    function acquisition() {
        if (!document.referrer) return "";
        const referrer = new URL(document.referrer);
        return referrer.origin === location.origin ? "" : referrer.origin + "/";
    }

    function emit(event) {
        const page = safeLocation();
        if (!consent || !loaded || !page) return;
        const data = { page_location: page, page_referrer: acquisition(), division: isCorporate
            ? (location.pathname.includes("pelinks-visuals") ? "visuals" : location.pathname.includes("pelinks-solutions") ? "solutions" : "synergy")
            : "imprint" };
        if (config.ga) window.gtag("event", event, data);
        else window.dataLayer.push({ event: "pelinks_" + event, ...data });
    }

    function pageView() {
        const page = safeLocation() ? location.pathname : "";
        if (!page || page === lastPage || !consent || !loaded) return;
        lastPage = page;
        emit("page_view");
        if (/^\/(?:services\/|pelinks-visuals(?:\/|$)|imprint\/(?:print|packaging|merchandise|corporate-gifts)\.html)/.test(page)) emit("service_view");
    }

    // The approved consent manager calls this after receiving or withdrawing analytics consent.
    window.pelinksSetAnalyticsConsent = granted => {
        consent = granted === true;
        if (config.ga) window["ga-disable-" + config.ga] = !consent;
        if (!consent) {
            lastPage = "";
            if (loaded) {
                window.gtag?.("consent", "update", { analytics_storage: "denied" });
                window.dataLayer?.push({ event: "pelinks_analytics_revoked" });
            }
            return;
        }
        const page = safeLocation();
        if (!page || !(config.ga || config.gtm)) return;
        window.dataLayer ||= [];
        window.gtag ||= function () { window.dataLayer.push(arguments); };
        window.gtag("consent", loaded ? "update" : "default", {
            analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
        });
        if (!loaded) {
            loaded = true;
            const tag = document.createElement("script");
            tag.async = true;
            if (config.ga) {
                window.gtag("js", new Date());
                window.gtag("config", config.ga, {
                    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
                    page_location: page, page_referrer: acquisition()
                });
            } else {
                window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
            }
            tag.src = config.ga
                ? "https://www.googletagmanager.com/gtag/js?id=" + config.ga
                : "https://www.googletagmanager.com/gtm.js?id=" + config.gtm;
            document.head.append(tag);
        }
        pageView();
    };

    window.addEventListener("pelinks:route-change", async () => {
        if (isCorporate) await updateCorporateHead();
        pageView();
    });
    window.addEventListener("pelinks:lead", event => {
        if (localEvents.has(event.detail)) emit(event.detail);
    });
    document.addEventListener("click", event => {
        const link = event.target.closest?.("a[href]");
        if (!link) return;
        const url = new URL(link.href, location.href);
        if (url.protocol === "tel:") emit("phone_click");
        else if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") emit("whatsapp_click");
        else if (url.origin === location.origin && url.pathname === "/imprint/quote.html") emit("quote_open");
    });
    if (isCorporate) updateCorporateHead();
    window.dispatchEvent(new Event("pelinks:analytics-ready"));
})();
