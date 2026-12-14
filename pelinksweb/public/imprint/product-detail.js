(() => {
    const byId = id => document.getElementById(id);
    const staticId = byId("product-detail").dataset.productId;
    const id = staticId || new URLSearchParams(location.search).get("item");
    const product = imprintProducts.find(item => item.id === id);
    if (!product) {
        byId("product-unavailable").hidden = false;
        document.title = "Product Not Found | Pelinks Imprint";
        const robots = document.createElement("meta");
        robots.name = "robots";
        robots.content = "noindex";
        document.head.append(robots);
        return;
    }

    if (!staticId) {
        document.title = product.name + " | Pelinks Imprint";
        document.querySelector('meta[name="description"]').content = product.description;
        document.querySelector('meta[property="og:title"]').content = document.title;
        document.querySelector('meta[property="og:description"]').content = product.description;
    }

    const back = document.querySelector(".imprint-product-back");
    back.href = "./products.html?" + new URLSearchParams({ category: product.category });
    byId("detail-category").textContent = product.category;
    byId("detail-title").textContent = product.name;
    byId("detail-description").textContent = product.description;
    const image = byId("detail-image");
    if (imprintPhotoIds.has(product.id)) {
        byId("detail-image-caption").textContent = "Product reference image";
    }
    image.alt = imprintPhotoIds.has(product.id) ? product.name + " — product reference image" : product.image.alt;
    image.srcset = product.image.card + " 480w, " + product.image.detail + " 960w";
    image.sizes = "(max-width: 767px) 92vw, (max-width: 1200px) 40vw, 480px";
    image.src = product.image.detail;

    const size = byId("detail-size");
    const material = byId("detail-material");
    const finish = byId("detail-finish");
    const quantity = byId("detail-quantity");
    const artwork = byId("detail-artwork");
    const share = byId("detail-share");
    const status = byId("detail-artwork-status");
    if (product.size.startsWith("Confirm") || product.size.includes("confirm")) {
        size.placeholder = product.size;
        size.required = false;
    } else {
        size.value = product.size;
    }
    [material, finish].forEach((field, index) => {
        field.add(new Option("Recommend an option", "Please recommend"));
        (index ? product.finishes : product.materials).forEach(option => field.add(new Option(option, option)));
    });
    const specifications = () => "Size: " + (size.value.trim() || product.size) + "; Material: " + material.value + "; Finish: " + finish.value;

    artwork.addEventListener("change", () => {
        const files = [...artwork.files];
        if (files.length) window.dispatchEvent(new CustomEvent("pelinks:lead", { detail: "artwork_selected" }));
        const canShare = files.length > 0 && !!navigator.canShare?.({ files });
        share.hidden = !canShare;
        status.textContent = files.length
            ? files.map(file => file.name).join(", ") + (canShare ? "" : " · Attach these files in WhatsApp after requesting your quote.")
            : "";
    });

    share.addEventListener("click", async () => {
        const files = [...artwork.files];
        try {
            await navigator.share({ files, title: "Pelinks Imprint artwork", text: product.name + " · " + specifications() });
        } catch (error) {
            if (error.name !== "AbortError") status.textContent = "Sharing is unavailable. Attach the selected files in WhatsApp after requesting your quote.";
        }
    });

    byId("product-enquiry").addEventListener("submit", event => {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent("pelinks:lead", { detail: "product_enquiry_started" }));
        imprintOpenQuote({
            service: product.service,
            product: product.name,
            quantity: quantity.value,
            specs: specifications(),
            artwork: artwork.files.length ? "selected" : ""
        });
    });
    byId("product-detail").hidden = false;
})();
