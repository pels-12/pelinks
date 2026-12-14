const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const pages = require("./seo-pages.cjs");

const build = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, "../build");
const read = file => fs.readFileSync(path.join(build, file), "utf8");
const write = (file, contents) => {
    const target = path.join(build, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, contents);
};
const exists = file => fs.existsSync(path.join(build, file));
const escape = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const json = value => JSON.stringify(value).replace(/</g, "\\u003c");

function productionOrigin(value) {
    if ((process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") ||
        (process.env.VERCEL_TARGET_ENV && process.env.VERCEL_TARGET_ENV !== "production")) return "";
    if (!value) {
        if (process.env.VERCEL_ENV === "production" || process.env.VERCEL_TARGET_ENV === "production") {
            throw new Error("Set PELINKS_SITE_URL to the verified origin before building a Vercel production deployment.");
        }
        return "";
    }
    const url = new URL(value);
    if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username ||
        url.password || url.port || !/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(url.hostname) ||
        /(^|\.)(?:localhost|local|test|example|invalid|vercel\.app)$|^(?:staging|preview|dev)\./i.test(url.hostname)) {
        throw new Error("PELINKS_SITE_URL must be the verified public HTTPS origin.");
    }
    return url.origin;
}

const origin = productionOrigin(process.env.PELINKS_SITE_URL);
const absolute = route => origin + route;
const logo = "/images/PSL_ICON_PNG.png";
const homeHero = "/images/SIGNAGE/1035935666.jpg";
const organization = {
    "@type": "Organization",
    "@id": absolute("/#organization"),
    name: "Pelinks Synergy Ltd",
    url: absolute("/"),
    telephone: "+2347030103285",
    logo: absolute(logo),
    address: {
        "@type": "PostalAddress", addressLocality: "Abuja", addressRegion: "Federal Capital Territory", addressCountry: "NG"
    },
    areaServed: { "@type": "City", name: "Abuja" }
};
const website = { "@type": "WebSite", "@id": absolute("/#website"), name: organization.name, url: absolute("/"), publisher: { "@id": organization["@id"] } };
const services = {
    "/pelinks-visuals": "Signage and visual branding",
    "/services/pelinks-solutions": "CCTV and smart security",
    "/services/fabrication-construction": "Fabrication and construction",
    "/services/procurement-contracts": "Procurement and contracts",
    "/services/it-consultancy": "IT consultancy",
    "/imprint/print.html": "Business printing",
    "/imprint/merchandise.html": "Branded merchandise",
    "/imprint/corporate-gifts.html": "Corporate gifting",
    "/imprint/packaging.html": "Custom packaging"
};
const sitemap = [];
const corporateMetadata = {};
const summary = {
    ga: process.env.PELINKS_GA4_ID || "",
    gtm: process.env.PELINKS_GTM_ID || ""
};
const verification = {
    "google-site-verification": process.env.PELINKS_GOOGLE_VERIFICATION,
    "msvalidate.01": process.env.PELINKS_BING_VERIFICATION
};
if (summary.ga && !/^G-[A-Z0-9]+$/.test(summary.ga)) throw new Error("Invalid PELINKS_GA4_ID.");
if (summary.gtm && !/^GTM-[A-Z0-9]+$/.test(summary.gtm)) throw new Error("Invalid PELINKS_GTM_ID.");
if (summary.ga && summary.gtm) throw new Error("Configure GA4 directly or through GTM, using one integration.");

const meta = (name, value, property = "name") => `<meta ${property}="${name}" content="${escape(value)}">`;
const headTags = /<title\b[^>]*>[\s\S]*?<\/title>|<meta\b(?=[^>]*\b(?:name|property)=["'](?:description|robots|twitter:[^"']+|og:[^"']+)["'])[^>]*>|<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi;

function documentHtml(html, route, [title, description, index = true], options = {}) {
    const image = options.image || logo;
    if (!exists(image.slice(1))) throw new Error(`Missing SEO image ${image} for ${route}`);
    const isIndexable = Boolean(origin && index);
    const canonical = isIndexable ? absolute(route) : "";
    const robots = isIndexable ? "index,follow,max-image-preview:large" : "noindex,follow";
    const tags = [
        `<title>${escape(title)}</title>`, meta("description", description), meta("robots", robots),
        meta("referrer", "no-referrer"), meta("og:type", "website", "property"),
        meta("og:title", title, "property"), meta("og:description", description, "property"),
        meta("twitter:card", options.image ? "summary_large_image" : "summary"),
        meta("twitter:title", title), meta("twitter:description", description)
    ];
    let schema = null;
    if (canonical) {
        schema = { "@context": "https://schema.org", "@graph": [
            organization, website,
            { "@type": "WebPage", "@id": canonical + "#webpage", url: canonical, name: title, description, isPartOf: { "@id": website["@id"] } },
            ...(services[route] ? [{ "@type": "Service", name: services[route], description, url: canonical, provider: { "@id": organization["@id"] } }] : []),
            ...(options.entities || [])
        ] };
        tags.push(`<link rel="canonical" href="${escape(canonical)}">`, meta("og:url", canonical, "property"),
            meta("og:image", absolute(image), "property"), meta("og:image:alt", options.alt || organization.name, "property"),
            meta("twitter:image", absolute(image)), meta("twitter:image:alt", options.alt || organization.name),
            `<script id="pelinks-structured-data" type="application/ld+json">${json(schema)}</script>`);
        sitemap.push({ route, image: options.image });
        if (route === "/") {
            for (const [name, value] of Object.entries(verification)) if (value) tags.push(meta(name, value));
        }
    }
    if (options.corporate) corporateMetadata[route] = { title, description, robots, canonical, image: canonical ? absolute(image) : "", graph: schema };
    if (origin && options.analytics !== false) tags.push(meta("pelinks-analytics", json(summary)));
    if (options.corporate || (origin && options.analytics !== false)) tags.push('<script defer src="/seo-runtime.js"></script>');
    return html.replace(headTags, "").replace("</head>", () => tags.join("\n") + "\n</head>");
}

const shell = read("index.html").replace('<link href="https://fonts.googleapis.com', '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com');
for (const [route, data] of Object.entries(pages.corporate)) {
    const html = route === "/" ? shell.replace("</head>", `<link rel="preload" as="image" href="${homeHero}"></head>`) : shell;
    write(route === "/" ? "index.html" : route.slice(1) + "/index.html", documentHtml(html, route, data, { corporate: true }));
}
for (const [route, title] of [["/internal", "Pelinks Workspace"], ["/under-construction", "Page Under Construction | Pelinks Synergy"]]) {
    write(route.slice(1) + "/index.html", documentHtml(shell, route, [title, "", false], { corporate: true, analytics: false }));
}
write("404.html", documentHtml('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><main><h1>Page not found</h1><a href="/">Pelinks Synergy</a> · <a href="/imprint/">Pelinks Imprint</a></main></body></html>', "/404.html", ["Page Not Found | Pelinks", "", false], { analytics: false }));

const imprint = file => "imprint/" + file;
const productTemplate = read(imprint("product.html"));
const productFiles = ["products-data.js", "product-photos.js"];
const { imprintProducts, imprintPhotoIds, imprintSlug, imprintCategoryOrder } = vm.runInNewContext(
    productFiles.map(file => read(imprint(file))).join("\n") +
    "\n;({ imprintProducts, imprintPhotoIds, imprintSlug, imprintCategoryOrder });");
const productPath = id => "product-" + id + ".html";
const imagePath = source => "/imprint/" + source.slice(2);
const groups = new Map();
const ids = new Set();
for (const product of imprintProducts) {
    const { id, name, description, category, image } = product;
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) throw new Error("Invalid or duplicate product ID: " + id);
    ids.add(id);
    if (!exists(imagePath(image.card).slice(1))) throw new Error("Missing catalogue image for " + id);
    const file = productPath(id);
    const route = "/imprint/" + file;
    const alt = imprintPhotoIds.has(id) ? name + " — product reference image" : image.alt;
    const html = productTemplate
        .replace('id="product-detail" hidden', `id="product-detail" data-product-id="${id}"`)
        .replace('id="detail-category" class="imprint-detail-category"></p>', `id="detail-category" class="imprint-detail-category">${escape(category)}</p>`)
        .replace('id="detail-title"></h1>', `id="detail-title">${escape(name)}</h1>`)
        .replace('id="detail-description"></p>', `id="detail-description">${escape(description)}</p>`)
        .replace('id="detail-image" width="960" height="600" alt=""', `id="detail-image" width="960" height="600" alt="${escape(alt)}" src="${image.detail}" srcset="${image.card} 480w, ${image.detail} 960w" sizes="(max-width: 767px) 92vw, (max-width: 1200px) 40vw, 480px" fetchpriority="high"`)
        .replace('id="detail-image-caption">Illustrative mockup', 'id="detail-image-caption">' + (imprintPhotoIds.has(id) ? "Product reference image" : "Illustrative mockup"));
    const entity = { "@type": "Product", name, description, category, image: absolute(imagePath(image.detail)), url: absolute(route), brand: { "@type": "Brand", name: "Pelinks Imprint" } };
    const crumbs = { "@type": "BreadcrumbList", itemListElement: [
        ["Pelinks Imprint", "/imprint/"], ["Products", "/imprint/products.html"], [name, route]
    ].map(([label, url], index) => ({ "@type": "ListItem", position: index + 1, name: label, item: absolute(url) })) };
    write(imprint(file), documentHtml(html, route, [name + " | Pelinks Imprint", `${name} from Pelinks Imprint. ${description} Compare available options and request a custom quote.`], { image: imagePath(image.detail), alt, entities: [entity, crumbs] }));
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(`<li><img width="480" height="300" loading="lazy" decoding="async" alt="${escape(alt)}" src="${image.card}"><h3>${escape(name)}</h3><p>${escape(description)}</p><a class="button" aria-label="Order ${escape(name)}" href="./${file}">Order Now</a></li>`);
}
const orderedGroups = [...new Set([...imprintCategoryOrder, ...groups.keys()])];
for (const [file, data] of Object.entries(pages.imprint)) {
    let html = read(imprint(file));
    if (file === "products.html") {
        const cards = orderedGroups.filter(name => groups.has(name)).map(name => {
            const id = "category-" + imprintSlug(name);
            return `<section class="imprint-catalogue-group" aria-labelledby="${id}"><h2 id="${id}">${escape(name)}</h2><ul class="imprint-product-list">${groups.get(name).join("")}</ul></section>`;
        });
        html = html.replace('id="catalogue-results"></div>', `id="catalogue-results" data-static-products>${cards.join("")}</div>`)
            .replace('id="catalogue-count" role="status"></p>', `id="catalogue-count" role="status">${ids.size} products</p>`);
    }
    write(imprint(file), documentHtml(html, file === "index.html" ? "/imprint/" : "/imprint/" + file, data));
}

write("corporate-seo.json", json(corporateMetadata));
write("robots.txt", origin
    ? `User-agent: *\nAllow: /\nSitemap: ${absolute("/sitemap.xml")}\n`
    : "User-agent: *\nDisallow: /\n");
if (origin) {
    const entries = sitemap.map(({ route, image }) => `  <url><loc>${escape(absolute(route))}</loc>${image ? `<image:image><image:loc>${escape(absolute(image))}</image:loc></image:image>` : ""}</url>`);
    write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>\n`);
} else {
    fs.rmSync(path.join(build, "sitemap.xml"), { force: true });
}
console.log(`SEO: ${ids.size} static product pages; ${sitemap.length} indexable URLs${origin ? "" : " (verified origin not configured for this environment)"}.`);
