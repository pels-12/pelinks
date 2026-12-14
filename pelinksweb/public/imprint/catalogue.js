document.getElementById("year").textContent =
    new Date().getFullYear();

// Mobile navigation

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");
const infoBar = document.querySelector(".imprint-info-bar");
const infoBarHome = infoBar?.parentNode;
const infoBarNext = infoBar?.nextSibling;
const compactNavigation = window.matchMedia("(width < 1180px)");

function fitMenuToViewport() {
    const availableHeight = window.innerHeight - navigation.getBoundingClientRect().top;
    navigation.style.setProperty("--imprint-menu-height", Math.max(0, availableHeight) + "px");
}

function closeMenu() {
    navigation.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
}

menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");

    document.body.classList.toggle("menu-open", open);
    if (open) fitMenuToViewport();

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "✕" : "☰";
});

function placeInfoBar() {
    if (!infoBar) return;
    if (compactNavigation.matches) navigation.append(infoBar);
    else infoBarHome.insertBefore(infoBar, infoBarNext);
    if (navigation.classList.contains("open")) fitMenuToViewport();
}

placeInfoBar();
compactNavigation.addEventListener("change", placeInfoBar);

navigation.addEventListener("click", event => {
    if (event.target.closest("a[href]")) closeMenu();
});

window.addEventListener("resize", () => {
    if (!compactNavigation.matches) closeMenu();
    else if (navigation.classList.contains("open")) fitMenuToViewport();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
        closeMenu();
        menuButton.focus();
    }
});

// Product category filtering

const filters = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

function filterProducts(category) {

    filters.forEach(button => {
        const active = button.dataset.filter === category;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    productCards.forEach(card => {
        const types = card.dataset.type.split(" ");

        card.hidden =
            category !== "all" && !types.includes(category);
    });
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        filterProducts(button.dataset.filter);
    });
});

document.querySelectorAll("[data-category]").forEach(card => {
    card.addEventListener("click", () => {
        filterProducts(card.dataset.category);
    });
});

filterProducts("all");

// Prepopulate product enquiries

const quoteForm = document.getElementById("quote-form");
const serviceField = document.getElementById("service");
const detailsField = document.getElementById("details");

function imprintOpenQuote(fields) {
    const enquiry = new URLSearchParams(fields);
    try {
        sessionStorage.setItem("pelinks-imprint-quote", enquiry.toString());
        location.assign("./quote.html");
    } catch {
        // Keep the existing prefill flow when browser storage is unavailable.
        location.assign("./quote.html?" + enquiry);
    }
}

if (quoteForm) {
    let savedEnquiry = "";
    try {
        savedEnquiry = sessionStorage.getItem("pelinks-imprint-quote") || "";
        sessionStorage.removeItem("pelinks-imprint-quote");
        if (savedEnquiry && !location.search) history.replaceState({ imprintQuote: savedEnquiry }, "");
    } catch {}
    const enquiry = new URLSearchParams(location.search || history.state?.imprintQuote || savedEnquiry);
    const service = enquiry.get("service");
    const product = enquiry.get("product");
    const quantity = enquiry.get("quantity");
    const specs = enquiry.get("specs");

    if (Array.from(serviceField.options).some(option => option.value === service)) {
        serviceField.value = service;
    }
    if (product) {
        const details = ["I would like a quotation for " + product + "."];
        if (quantity && /^\d{1,8}$/.test(quantity)) details.push("Quantity: " + quantity);
        if (specs) details.push("Specifications: " + specs.slice(0, 180));
        if (enquiry.get("artwork") === "selected") details.push("Artwork: I will attach the files in WhatsApp.");
        detailsField.value = details.join("\n");
    }
}

document.querySelectorAll("[data-product]").forEach(link => {
    link.addEventListener("click", () => {
        if (!quoteForm) return;

        document.getElementById("details").value =
            "I would like a quotation for " +
            link.dataset.product + ". ";

        const card = link.closest(".product-card");
        const types = card.dataset.type.split(" ");
        const selected = document.querySelector(".filter.active").dataset.filter;
        const type = types.includes(selected) ? selected : types[0];

        const serviceMap = {
            print: "General Printing",
            signage: "General Printing",
            merchandise: "Branded Merchandise",
            gifts: "Corporate Gifts",
            packaging: "Custom Packaging",
            souvenirs: "Event Souvenirs",
            promotional: "Promotional Products"
        };

        document.getElementById("service").value =
            serviceMap[type] || "Other Custom Project";

    });
});

// WhatsApp quotation form

const quoteArtwork = document.getElementById("quote-artwork");
const quoteArtworkStatus = document.getElementById("quote-artwork-status");
const quoteShareArtwork = document.getElementById("quote-share-artwork");
const supportsArtworkShare = files => files.length > 0 && typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" && navigator.canShare({ files });

quoteArtwork?.addEventListener("change", () => {
    const files = [...quoteArtwork.files];
    const shareable = supportsArtworkShare(files);
    quoteShareArtwork.hidden = !shareable;
    if (files.length) window.dispatchEvent(new CustomEvent("pelinks:lead", { detail: "artwork_selected" }));
    quoteArtworkStatus.textContent = shareable
        ? "To share the files and enquiry together, choose WhatsApp and select Pelinks (+234 703 010 3285)."
        : files.length
            ? "Open the Pelinks WhatsApp chat using the enquiry button, then attach the selected files there."
            : "Choose artwork to share with your enquiry.";
});

quoteForm?.addEventListener("submit", async event => {

        event.preventDefault();

        const form = new FormData(event.target);

        const message = [
            "Hello Pelinks Imprint,",
            "",
            "I would like to request a quotation.",
            "",
            "Name: " + form.get("name"),
            "Company: " + (form.get("company") || "N/A"),
            "Email: " + form.get("email"),
            "Phone: " + form.get("phone"),
            "Service: " + form.get("service"),
            "",
            "Project Details:",
            form.get("details")
        ].join("\n");

        const files = quoteArtwork ? [...quoteArtwork.files] : [];
        if (quoteShareArtwork && event.submitter === quoteShareArtwork) {
            try {
                if (!supportsArtworkShare(files)) throw new Error("File sharing unavailable");
                await navigator.share({ files, text: message });
            } catch (error) {
                if (error.name !== "AbortError") {
                    quoteArtworkStatus.textContent = "File sharing is unavailable. Open the Pelinks WhatsApp chat and attach your artwork there.";
                }
            }
            return;
        }

        const attachmentNote = files.length ? "\n\nI have artwork to attach in this chat." : "";
        const url =
            "https://wa.me/2347030103285?text=" +
            encodeURIComponent(message + attachmentNote);

        window.dispatchEvent(new CustomEvent("pelinks:lead", { detail: "quote_whatsapp_handoff" }));
        window.open(url, "_blank", "noopener,noreferrer");

    });

// Scroll reveal

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

    document.body.classList.add("reveal-enabled");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.08
    });

    document.querySelectorAll(".reveal").forEach(element => {
        observer.observe(element);
    });

}
