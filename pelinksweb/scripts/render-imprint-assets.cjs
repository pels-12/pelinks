// Rebuild the committed catalogue WebPs with Chrome (Node 22+).
// Set IMPRINT_CHROME to a Chromium executable for a nonstandard installation.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { spawn } = require("node:child_process");

const source = path.resolve(__dirname, "../public/imprint");
const dist = path.join(source, "product-images");
const model = vm.createContext({});
for (const file of ["products-data.js", "product-mockups.js"]) {
    vm.runInContext(fs.readFileSync(path.join(source, file), "utf8"), model, { filename: file });
}
const items = vm.runInContext("imprintProducts.map(product => ({ id: product.id, src: imprintMockup(product) }))", model);
assert.equal(new Set(items.map(item => item.id)).size, items.length, "Product slugs must be unique");

const chromePath = process.env.IMPRINT_CHROME || (process.platform === "win32"
    ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
    : "chromium");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "imprint-webp-"));
const chrome = spawn(chromePath, [
    "--headless=new", "--disable-gpu", "--disable-background-networking",
    "--remote-debugging-port=0", "--user-data-dir=" + profile, "about:blank"
], { stdio: "ignore", windowsHide: true });
let launchError;
chrome.on("error", error => { launchError = error; });

async function render() {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    const portFile = path.join(profile, "DevToolsActivePort");
    for (let i = 0; i < 80 && !fs.existsSync(portFile); i++) {
        if (launchError) throw launchError;
        await sleep(125);
    }
    const port = fs.readFileSync(portFile, "utf8").split("\n")[0];
    const tabs = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
    const socket = new WebSocket(tabs.find(tab => tab.type === "page").webSocketDebuggerUrl);
    try {
        await new Promise((resolve, reject) => {
            socket.onopen = resolve;
            socket.onerror = reject;
        });
        let id = 0;
        const requests = new Map();
        socket.onmessage = event => {
            const response = JSON.parse(event.data);
            if (!requests.has(response.id)) return;
            requests.get(response.id)(response);
            requests.delete(response.id);
        };
        const evaluate = async expression => {
            const response = await new Promise(resolve => {
                requests.set(++id, resolve);
                socket.send(JSON.stringify({ id, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
            });
            if (response.error || response.result.exceptionDetails) {
                throw Error(JSON.stringify(response.error || response.result.exceptionDetails));
            }
            return response.result.result.value;
        };

        fs.mkdirSync(dist, { recursive: true });
        for (let offset = 0; offset < items.length; offset += 8) {
            const batch = items.slice(offset, offset + 8);
            const encoded = await evaluate(`Promise.all(${JSON.stringify(batch)}.map(async item => {
                const image = new Image();
                image.src = item.src;
                await image.decode();
                return [480, 960].map(width => {
                    const canvas = document.createElement("canvas");
                    canvas.width = width;
                    canvas.height = width * 5 / 8;
                    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
                    const output = canvas.toDataURL("image/webp", width === 480 ? .86 : .9);
                    if (!output.startsWith("data:image/webp;base64,")) throw Error("WebP encoding unavailable");
                    return output.split(",")[1];
                });
            }))`);
            batch.forEach(({ id: slug }, index) => {
                encoded[index].forEach((data, resolution) => {
                    assert.match(slug, /^[a-z0-9-]+$/);
                    const file = path.join(dist, slug + (resolution ? "-large" : "") + ".webp");
                    fs.writeFileSync(file, Buffer.from(data, "base64"));
                });
            });
        }
        console.log("Rendered " + items.length + " products at 480 × 300 and 960 × 600.");
    } finally {
        socket.close();
    }
}

render().catch(error => {
    console.error(error);
    process.exitCode = 1;
}).finally(() => chrome.kill());
