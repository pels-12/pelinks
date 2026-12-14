const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const pages = require("./seo-pages.cjs");

const source = path.resolve(__dirname, "../public");
const folder = fs.mkdtempSync(path.join(os.tmpdir(), "pelinks-seo-"));
const origin = "https://seo-fixture.example.org";
const files = new Set();
const routes = require("../../vercel.json").routes;
const read = file => fs.readFileSync(path.join(folder, file), "utf8");
const generator = new vm.Script(fs.readFileSync(path.join(__dirname, "build-seo.cjs"), "utf8"), { filename: "build-seo.cjs" });
const runGenerator = env => generator.runInNewContext({
    require, __dirname, URL, console, process: { env, argv: [process.execPath, "build-seo.cjs", folder] }
});
const generate = (deploy, site = origin) => {
    fs.cpSync(source, folder, { recursive: true });
    const env = { ...process.env, PELINKS_SITE_URL: site, VERCEL_ENV: deploy, VERCEL_TARGET_ENV: "", PELINKS_GA4_ID: "", PELINKS_GTM_ID: "" };
    runGenerator(env);
};
function resolve(route) {
    const headers = {};
    for (const rule of routes) {
        if (!rule.src) continue;
        const match = route.match(new RegExp("^" + rule.src));
        if (!match) continue;
        for (const [key, value] of Object.entries(rule.headers || {})) {
            headers[key] = value.replace(/\$(\d+)/g, (_, number) => match[Number(number)]);
        }
        if (rule.continue) continue;
        const file = rule.dest?.replace(/\$(\d+)/g, (_, number) => match[Number(number)])?.replace(/^\/pelinksweb\//, "");
        return { file, status: rule.status || (file && fs.existsSync(path.join(folder, file)) ? 200 : 404), headers };
    }
}

function verifyAnalytics() {
    const listeners = new Map();
    const vendorScripts = [];
    const location = { href: origin + "/imprint/quote.html", origin, pathname: "/imprint/quote.html" };
    const window = { addEventListener: (name, handler) => listeners.set(name, handler), dispatchEvent: () => {} };
    const document = {
        querySelector: selector => selector.includes("canonical") ? { href: origin + "/imprint/quote.html" } : { content: '{"ga":"fixture-only"}' },
        head: { append: script => vendorScripts.push(script) },
        createElement: () => ({}),
        addEventListener: (name, handler) => listeners.set(name, handler),
        referrer: "https://search.example.org/path?private=sample"
    };
    vm.runInNewContext(fs.readFileSync(path.join(source, "seo-runtime.js"), "utf8"), { window, document, location, URL, URLSearchParams, Event });
    const lead = detail => listeners.get("pelinks:lead")({ detail });
    lead("quote_whatsapp_handoff");
    assert.equal(vendorScripts.length, 0);
    location.href += "?specs=private";
    window.pelinksSetAnalyticsConsent(true);
    assert.equal(vendorScripts.length, 0);
    location.href = origin + "/imprint/quote.html?utm_source=google&utm_medium=organic";
    window.pelinksSetAnalyticsConsent(true);
    lead("quote_whatsapp_handoff");
    lead("unsupported");
    const click = href => listeners.get("click")({ target: { closest: () => ({ href }) } });
    click("https://wa.me/2347030103285?text=private");
    click("tel:+2347030103285");
    window.pelinksSetAnalyticsConsent(false);
    lead("quote_whatsapp_handoff");
    assert.equal(vendorScripts.length, 1);
    const events = window.dataLayer.filter(record => record[0] === "event");
    assert.equal(events.map(record => record[1]).join(","), "page_view,quote_whatsapp_handoff,whatsapp_click,phone_click");
    assert(!JSON.stringify(events).includes("private"));
    assert(!JSON.stringify(events).includes("2347030103285"));
    console.log("Analytics fixture verified event allowlisting, consent, revocation and payload redaction.");
}

try {
    assert.throws(() => runGenerator({ PELINKS_SITE_URL: "", VERCEL_ENV: "production" }), /Set PELINKS_SITE_URL to the verified origin/);
    generate("production");
    const sitemap = read("sitemap.xml");
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
    assert.equal(urls.length, new Set(urls.map(url => url.href)).size);
    assert.match(read("robots.txt"), new RegExp("Sitemap: " + origin + "/sitemap.xml"));
    const titles = new Set();
    for (const url of urls) {
        assert.equal(url.origin, origin);
        const { file, status } = resolve(url.pathname);
        assert.equal(status, 200, url.pathname);
        files.add(file);
        const html = read(file);
        const title = html.match(/<title>([^<]+)<\/title>/)[1];
        assert(!titles.has(title), title);
        titles.add(title);
        assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, file);
        assert(html.includes(`rel="canonical" href="${url.href}"`), file);
        assert.match(html, /name="robots" content="index,follow,max-image-preview:large"/, file);
        assert.match(html, /property="og:image" content="https:\/\//, file);
        const graph = JSON.parse(html.match(/type="application\/ld\+json">([^<]+)<\/script>/)[1])["@graph"];
        assert(graph.find(entity => entity["@type"] === "WebPage").url === url.href, file);
        if (url.pathname.startsWith("/imprint/product-")) {
            assert.match(html, /id="detail-title">[^<]+<\/h1>/, file);
            assert.match(html, /id="product-detail" data-product-id=/, file);
            assert(graph.some(entity => entity["@type"] === "Product"), file);
        }
    }
    const appRoutes = fs.readFileSync(path.resolve(__dirname, "../src/App.js"), "utf8");
    for (const [, route] of appRoutes.matchAll(/path="(\/[^"]*)"/g)) {
        if (/^\/(?:internal|under-construction)/.test(route)) continue;
        assert(Object.hasOwn(pages.corporate, route), "Missing from SEO manifest: " + route);
    }
    const catalogue = read("imprint/products.html");
    const products = [...catalogue.matchAll(/href="\.\/(product-[a-z0-9-]+\.html)"/g)];
    assert(products.length > 100);
    assert.equal(products.length, urls.filter(url => url.pathname.startsWith("/imprint/product-")).length);
    for (const [, product] of products) assert(files.has("imprint/" + product), product);
    for (const [, image] of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
        assert.equal(resolve(new URL(image).pathname).status, 200, image);
    }
    assert.equal(resolve("/imprint").status, 308);
    assert.equal(resolve("/imprint/index.html").headers.Location, "/imprint/");
    assert.equal(resolve("/contact/").headers.Location, "/contact");
    assert.equal(resolve("/about").headers.Location, "/#about");
    assert.match(resolve("/static/js/main.1234abcd.js").headers["Cache-Control"], /immutable$/);
    assert.equal(resolve("/unknown-page").status, 404);
    assert.equal(resolve("/imprint/product-missing.html").status, 404);
    for (const route of ["/internal/login", "/internal/invoices/5", "/under-construction"]) {
        const result = resolve(route);
        assert.match(result.headers["X-Robots-Tag"], /noindex/);
        assert.match(read(result.file), /name="robots" content="noindex,follow"/);
        assert(!urls.some(url => url.pathname === route), route);
    }
    for (const file of ["product.html", "track-orders.html", "cost-calculator.html"]) {
        assert.match(read("imprint/" + file), /name="robots" content="noindex,follow"/);
    }
    console.log(`Verified ${urls.length} canonical routes and ${products.length} product links and images.`);

    generate("preview");
    assert(!fs.existsSync(path.join(folder, "sitemap.xml")));
    assert.match(read("robots.txt"), /Disallow: \//);
    for (const file of files) {
        const html = read(file);
        assert.match(html, /name="robots" content="noindex,follow"/, file);
        assert(!html.includes('rel="canonical"'), file);
        assert(!html.includes('name="pelinks-analytics"'), file);
    }
    console.log("Preview excluded every public route from indexing and omitted analytics.");
    verifyAnalytics();
} finally {
    fs.rmSync(folder, { recursive: true, force: true });
}
