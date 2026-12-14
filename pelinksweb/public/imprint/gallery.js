(() => {
    const stage = document.querySelector(".imprint-photo-stage");
    const exhibit = stage.closest("details");
    const wall = document.querySelector(".imprint-photo-wall");
    const empty = document.querySelector(".imprint-photo-empty");
    const controls = document.querySelector(".imprint-photo-controls");
    const status = document.querySelector(".imprint-photo-status");
    const picker = document.querySelector(".imprint-photo-picker input");
    const reset = document.querySelector(".imprint-photo-reset");
    const dialog = document.querySelector(".imprint-photo-dialog");
    const dialogImage = dialog.querySelector("img");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    // Feed entries use src and alt, with optional category, thumbnail, original,
    // width and height. Publish only public URLs; set download: true only with permission.
    const feed = new URL("./gallery-photos.json", location.href);
    let published = [];
    let preview = [];
    let selected = 0;
    let refreshing = false;
    let feedFailed = false;

    const currentPhotos = () => preview.length ? preview : published;

    function render() {
        const photos = currentPhotos();
        document.dispatchEvent(new CustomEvent("imprint:gallery", { detail: { photos, preview: !!preview.length, feedFailed } }));
        const count = photos.length;
        empty.hidden = count > 0;
        wall.hidden = controls.hidden = !count;
        reset.hidden = !preview.length;
        wall.replaceChildren();
        if (!count) {
            empty.textContent = feedFailed ? "The photo feed is unavailable. Try again shortly." : "Published photos will appear here.";
            status.textContent = "";
            return;
        }
        if (!exhibit.open) return;

        const visible = count > 2 ? [-1, 0, 1] : count === 2 ? [0, 1] : [0];
        visible.forEach(offset => {
            const index = (selected + offset + count) % count;
            const photo = photos[index];
            const card = document.createElement("button");
            card.type = "button";
            card.className = "imprint-photo-card";
            card.dataset.position = String(offset);
            card.tabIndex = -1;
            card.setAttribute("aria-label", (offset ? "Select " : "View ") + photo.alt);
            const image = document.createElement("img");
            image.src = photo.src;
            image.alt = photo.alt;
            image.decoding = "async";
            card.append(image);
            card.addEventListener("click", () => offset ? move(offset) : openPhoto(card));
            wall.append(card);
        });

        controls.querySelectorAll("[data-photo-step]").forEach(button => {
            button.disabled = count < 2;
        });
        status.textContent = (preview.length ? "Local preview. " : "") +
            (selected + 1) + " of " + count + " · " + photos[selected].alt;
    }

    function move(offset) {
        const count = currentPhotos().length;
        if (count < 2) return;
        selected = (selected + offset + count) % count;
        render();
    }

    let openButton;
    function openPhoto(trigger) {
        const photo = currentPhotos()[selected];
        if (!photo || dialog.open) return;
        openButton = trigger;
        dialogImage.src = photo.src;
        dialogImage.alt = photo.alt;
        dialog.showModal();
    }

    controls.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button.dataset.photoStep) move(Number(button.dataset.photoStep));
        else openPhoto(button);
    });

    controls.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
    });

    dialog.addEventListener("close", () => {
        dialogImage.removeAttribute("src");
        (openButton?.isConnected ? openButton : controls.querySelector(".imprint-photo-open")).focus();
    });

    stage.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse" || reducedMotion.matches) return;
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        wall.style.setProperty("--wall-x", (-y * 8) + "deg");
        wall.style.setProperty("--wall-y", (x * 12) + "deg");
    });

    stage.addEventListener("pointerleave", () => {
        wall.style.removeProperty("--wall-x");
        wall.style.removeProperty("--wall-y");
    });

    function clearPreview() {
        preview.forEach(photo => URL.revokeObjectURL(photo.src));
        preview = [];
        picker.value = "";
    }

    picker.addEventListener("change", () => {
        const files = [...picker.files].filter(file => /^(image\/(jpeg|png|webp|avif))$/.test(file.type));
        if (!files.length) {
            status.textContent = "Choose JPEG, PNG, WebP or AVIF photos.";
            return;
        }
        clearPreview();
        preview = files.map(file => ({ src: URL.createObjectURL(file), alt: file.name, download: true, filename: file.name }));
        selected = 0;
        render();
    });

    reset.addEventListener("click", () => {
        clearPreview();
        selected = 0;
        render();
        picker.focus();
    });

    async function refresh() {
        if (refreshing || document.hidden) return;
        refreshing = true;
        try {
            const response = await fetch(feed, { cache: "no-store", signal: AbortSignal.timeout(10000) });
            if (!response.ok) throw Error("Photo feed unavailable");
            const entries = await response.json();
            if (!Array.isArray(entries)) throw Error("Invalid photo feed");
            const photos = entries.flatMap(entry => {
                if (typeof entry?.src !== "string" || typeof entry?.alt !== "string" || !entry.alt.trim()) return [];
                try {
                    const url = new URL(entry.src, feed);
                    if (url.protocol !== "https:" && url.origin !== location.origin) return [];
                    const publicUrl = value => {
                        if (typeof value !== "string" || !value) return "";
                        const asset = new URL(value, feed);
                        return asset.protocol === "https:" || asset.origin === location.origin ? asset.href : "";
                    };
                    return [{
                        src: url.href, alt: entry.alt.trim(),
                        original: publicUrl(entry.original), thumbnail: publicUrl(entry.thumbnail),
                        category: typeof entry.category === "string" ? entry.category.trim() : "",
                        width: Number.isSafeInteger(entry.width) && entry.width > 0 ? entry.width : 0,
                        height: Number.isSafeInteger(entry.height) && entry.height > 0 ? entry.height : 0,
                        download: entry.download === true
                    }];
                } catch {
                    return [];
                }
            });
            const changed = JSON.stringify(photos) !== JSON.stringify(published);
            if (changed || feedFailed) {
                const previous = published[selected]?.src;
                published = photos;
                feedFailed = false;
                if (!preview.length) {
                    selected = Math.max(0, published.findIndex(photo => photo.src === previous));
                    render();
                }
            }
        } catch {
            if (!feedFailed) {
                feedFailed = true;
                if (!currentPhotos().length) render();
            }
        } finally {
            refreshing = false;
        }
    }

    render();
    refresh();
    exhibit.addEventListener("toggle", render);
    setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
})();
