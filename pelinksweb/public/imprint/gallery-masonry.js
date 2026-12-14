(() => {
    const get = id => document.getElementById(id);
    const tiles = get("gallery-tiles");
    const search = get("gallery-search");
    const category = get("gallery-category");
    const more = get("gallery-more");
    const menu = get("gallery-actions");
    const viewer = get("gallery-viewer");
    const stage = viewer.querySelector(".gallery-viewer-stage");
    const image = stage.querySelector("img");
    const brightness = get("gallery-brightness");
    const slider = brightness.querySelector("input");
    const downloadPanel = get("gallery-download");
    const source = get("gallery-download-source");
    const status = get("gallery-viewer-status");
    const pageSize = 12;
    const catalogueCategories = imprintProductGroups.map(([name]) => name);
    const adjustments = new Map();
    const tileBySource = new Map();
    const pointers = new Map();
    let photos = [];
    let filtered = [];
    let preview = false;
    let feedFailed = false;
    let count = 0;
    let active;
    let closeTimer;
    let selected;
    let returnFocus;
    let scale = 1;
    let x = 0;
    let y = 0;

    const level = photo => adjustments.get(photo.src) ?? 100;
    const photoUrl = photo => photo.original || photo.src;
    const action = (container, name) => container.querySelector(`[data-viewer-action="${name}"]`);

    function makeTile(photo) {
        const tile = document.createElement("li");
        const open = document.createElement("button");
        open.type = "button";
        open.className = "gallery-image-button";
        open.setAttribute("aria-label", "View " + photo.alt);
        const img = document.createElement("img");
        img.alt = photo.alt;
        img.loading = "lazy";
        img.decoding = "async";
        if (photo.width && photo.height) {
            img.width = photo.width;
            img.height = photo.height;
            img.style.aspectRatio = `${photo.width} / ${photo.height}`;
        }
        img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
        img.addEventListener("error", () => img.classList.add("is-loaded"), { once: true });
        img.src = photo.thumbnail || photo.src;
        img.style.filter = `brightness(${level(photo)}%)`;
        open.append(img);
        open.addEventListener("click", () => openViewer(photo, open, "zoom"));

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "gallery-image-trigger";
        trigger.textContent = "⋯";
        trigger.setAttribute("aria-label", "Actions for " + photo.alt);
        trigger.setAttribute("aria-controls", menu.id);
        trigger.setAttribute("aria-expanded", "false");
        trigger.addEventListener("pointerenter", event => {
            if (event.pointerType === "mouse") openMenu(photo, trigger);
        });
        trigger.addEventListener("pointerleave", delayClose);
        trigger.addEventListener("focus", () => openMenu(photo, trigger));
        trigger.addEventListener("click", () => openMenu(photo, trigger));
        trigger.addEventListener("keydown", event => {
            if (["ArrowDown", "Enter", " "].includes(event.key)) {
                event.preventDefault();
                openMenu(photo, trigger);
                menu.querySelector("button:not(:disabled)").focus();
            }
        });
        tile.append(open, trigger);
        tileBySource.set(photo.src, img);
        return tile;
    }

    function loadMore() {
        const start = count;
        count = Math.min(filtered.length, count + pageSize);
        tiles.append(...filtered.slice(start, count).map(makeTile));
        more.hidden = count >= filtered.length;
        get("gallery-results-status").textContent = filtered.length
            ? `${preview ? "Local preview · " : ""}${count} of ${filtered.length} photos`
            : feedFailed && !photos.length ? "The photo feed is unavailable. Try again shortly."
                : search.value.trim() ? "No photos match your search."
                    : category.value ? "No photos have been added to this category yet." : "Published photos will appear here.";
    }

    function applyFilters() {
        closeMenu();
        const terms = search.value.trim().toLowerCase().split(/\s+/);
        filtered = photos.filter(photo => (!category.value || (photo.category || "Uncategorised") === category.value) &&
            terms.every(term => `${photo.alt} ${photo.category || ""}`.toLowerCase().includes(term)));
        count = 0;
        tiles.replaceChildren();
        tileBySource.clear();
        loadMore();
    }

    document.addEventListener("imprint:gallery", ({ detail }) => {
        if (photos === detail.photos && feedFailed === detail.feedFailed) return;
        photos = detail.photos;
        preview = detail.preview;
        feedFailed = detail.feedFailed;
        const previous = category.value;
        category.replaceChildren(new Option("All categories", ""));
        const names = new Set([...catalogueCategories, ...photos.map(photo => photo.category || "Uncategorised")]);
        for (const name of [...names].sort((a, b) => a.localeCompare(b, "en"))) {
            category.add(new Option(name, name));
        }
        if ([...category.options].some(option => option.value === previous)) category.value = previous;
        applyFilters();
    });
    search.addEventListener("input", applyFilters);
    category.addEventListener("change", applyFilters);
    more.addEventListener("click", () => {
        const start = count;
        loadMore();
        tiles.children[start]?.querySelector("button")?.focus({ preventScroll: true });
    });

    let restoringMenuFocus = false;
    function openMenu(photo, trigger) {
        clearTimeout(closeTimer);
        if (restoringMenuFocus || active?.trigger === trigger) return;
        closeMenu();
        active = { photo, trigger };
        trigger.setAttribute("aria-expanded", "true");
        menu.querySelector('[data-photo-action="download"]').disabled = !photo.download;
        menu.showPopover();
        const rect = trigger.getBoundingClientRect();
        const width = menu.offsetWidth;
        const height = menu.offsetHeight;
        menu.style.left = Math.max(8, Math.min(rect.right - width, innerWidth - width - 8)) + "px";
        menu.style.top = Math.max(8, rect.bottom + height + 8 > innerHeight ? rect.top - height : rect.bottom) + "px";
    }

    function closeMenu(restore = false) {
        clearTimeout(closeTimer);
        if (!active) return;
        const { trigger } = active;
        active = undefined;
        menu.hidePopover();
        trigger.setAttribute("aria-expanded", "false");
        if (restore) {
            restoringMenuFocus = true;
            trigger.focus();
            restoringMenuFocus = false;
        }
    }

    function delayClose() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
            if (!menu.contains(document.activeElement) && active?.trigger !== document.activeElement) closeMenu();
        }, 180);
    }

    menu.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    menu.addEventListener("pointerleave", delayClose);
    document.addEventListener("pointerdown", event => {
        if (active && !menu.contains(event.target) && !active.trigger.contains(event.target)) closeMenu();
    });
    document.addEventListener("focusin", event => {
        if (active && !menu.contains(event.target) && event.target !== active.trigger) closeMenu();
    });
    document.addEventListener("keydown", event => {
        if (active && event.key === "Escape") {
            event.preventDefault();
            closeMenu(true);
        }
    });
    menu.addEventListener("keydown", event => {
        if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        const buttons = [...menu.querySelectorAll("button:not(:disabled)")];
        const index = buttons.indexOf(document.activeElement);
        buttons[(index + buttons.length + (event.key === "ArrowDown" ? 1 : -1)) % buttons.length].focus();
    });
    window.addEventListener("resize", () => closeMenu());
    window.addEventListener("scroll", event => {
        if (!menu.contains(event.target)) closeMenu();
    }, true);

    function setBrightness(photo, value) {
        if (value === 100) adjustments.delete(photo.src);
        else adjustments.set(photo.src, value);
        const img = tileBySource.get(photo.src);
        if (img) img.style.filter = `brightness(${value}%)`;
    }

    menu.addEventListener("click", event => {
        const button = event.target.closest("[data-photo-action]");
        if (!button || button.disabled || !active) return;
        const { photo, trigger } = active;
        const mode = button.dataset.photoAction;
        closeMenu(mode === "reset");
        if (mode === "reset") setBrightness(photo, 100);
        else openViewer(photo, trigger, mode);
    });

    function updateTransform() {
        const limitX = Math.max(0, (image.offsetWidth * scale - stage.clientWidth) / 2);
        const limitY = Math.max(0, (image.offsetHeight * scale - stage.clientHeight) / 2);
        x = Math.min(limitX, Math.max(-limitX, x));
        y = Math.min(limitY, Math.max(-limitY, y));
        image.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        get("gallery-zoom").textContent = Math.round(scale * 100) + "%";
    }

    function zoom(factor, cx, cy) {
        const next = Math.max(1, Math.min(8, scale * factor));
        const rect = stage.getBoundingClientRect();
        const fx = cx === undefined ? 0 : cx - rect.left - rect.width / 2;
        const fy = cy === undefined ? 0 : cy - rect.top - rect.height / 2;
        x = fx - (fx - x) * next / scale;
        y = fy - (fy - y) * next / scale;
        scale = next;
        updateTransform();
    }

    function fit() {
        scale = 1;
        x = y = 0;
        updateTransform();
    }

    function previewBrightness() {
        brightness.querySelector("output").textContent = slider.value + "%";
        image.style.filter = `brightness(${slider.value}%)`;
    }

    function selectPhoto(photo) {
        selected = photo;
        image.alt = photo.alt;
        image.src = photoUrl(photo);
        slider.value = String(level(photo));
        previewBrightness();
        fit();
        status.textContent = "";
        source.hidden = true;
        const index = filtered.indexOf(photo);
        action(viewer, "previous").disabled = index <= 0;
        action(viewer, "next").disabled = index < 0 || index >= filtered.length - 1;
        action(viewer, "original").disabled = action(viewer, "adjusted").disabled = !photo.download;
    }

    function openViewer(photo, trigger, mode) {
        returnFocus = trigger;
        brightness.hidden = mode !== "brightness";
        downloadPanel.hidden = mode !== "download";
        if (!viewer.open) viewer.showModal();
        selectPhoto(photo);
        if (mode === "brightness") slider.focus();
        if (mode === "download") action(viewer, "original").focus();
        if (mode === "fullscreen") toggleFullscreen();
    }

    function move(offset) {
        const next = filtered[filtered.indexOf(selected) + offset];
        if (next) selectPhoto(next);
    }

    async function toggleFullscreen() {
        if (document.fullscreenElement === viewer) return document.exitFullscreen();
        if (viewer.classList.contains("gallery-expanded")) {
            viewer.classList.remove("gallery-expanded");
            return;
        }
        try {
            if (!viewer.requestFullscreen) throw Error();
            await viewer.requestFullscreen();
        } catch {
            viewer.classList.add("gallery-expanded");
        }
        fit();
    }

    slider.addEventListener("input", previewBrightness);
    image.addEventListener("load", updateTransform);
    image.addEventListener("error", () => { status.textContent = "This photo could not be loaded."; });
    window.addEventListener("resize", () => { if (viewer.open) updateTransform(); });

    function save(blob, photo, adjusted) {
        const stem = photo.alt.toLowerCase().replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "pelinks-photo";
        const extensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif" };
        const extension = extensions[blob.type] || new URL(photoUrl(photo)).pathname.match(/\.(jpe?g|png|webp|avif|gif)$/i)?.[1];
        if (!extension) throw Error();
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = adjusted ? stem + "-adjusted.png" : photo.filename || stem + "." + extension;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }

    async function download(adjusted) {
        const photo = selected;
        if (!photo?.download) return;
        const value = level(photo);
        status.textContent = "Preparing image…";
        source.hidden = true;
        try {
            const response = await fetch(photoUrl(photo));
            if (!response.ok) throw Error();
            const original = await response.blob();
            if (adjusted) {
                const bitmap = await createImageBitmap(original);
                const canvas = document.createElement("canvas");
                canvas.width = bitmap.width;
                canvas.height = bitmap.height;
                try {
                    const context = canvas.getContext("2d");
                    const canvasFilter = "filter" in context;
                    if (canvasFilter) context.filter = `brightness(${value}%)`;
                    context.drawImage(bitmap, 0, 0);
                    if (!canvasFilter && value !== 100) {
                        const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
                        const factor = value / 100;
                        for (let offset = 0; offset < pixels.data.length; offset += 4) {
                            pixels.data[offset] *= factor;
                            pixels.data[offset + 1] *= factor;
                            pixels.data[offset + 2] *= factor;
                        }
                        context.putImageData(pixels, 0, 0);
                    }
                    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
                    if (!blob) throw Error();
                    save(blob, photo, true);
                } finally {
                    bitmap.close();
                }
            } else save(original, photo, false);
            if (selected === photo) status.textContent = "Download started.";
        } catch {
            if (selected !== photo) return;
            status.textContent = adjusted ? "An adjusted download is unavailable for this image." : "Direct download is unavailable. You can open the original image.";
            source.href = photoUrl(photo);
            source.hidden = false;
        }
    }

    viewer.addEventListener("click", event => {
        const command = event.target.closest("[data-viewer-action]")?.dataset.viewerAction;
        switch (command) {
        case "previous": move(-1); break;
        case "next": move(1); break;
        case "in": zoom(1.25); break;
        case "out": zoom(.8); break;
        case "fit":
        case "reset": fit(); break;
        case "fullscreen": toggleFullscreen(); break;
        case "close": viewer.close(); break;
        case "neutral": slider.value = "100"; previewBrightness(); break;
        case "apply": setBrightness(selected, Number(slider.value)); brightness.hidden = true; action(viewer, "close").focus(); break;
        case "original": download(false); break;
        case "adjusted": download(true); break;
        }
    });
    viewer.addEventListener("keydown", event => {
        if (event.target === slider || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
    });
    viewer.addEventListener("close", () => {
        if (viewer.open) return;
        if (document.fullscreenElement === viewer) document.exitFullscreen().catch(() => {});
        viewer.classList.remove("gallery-expanded");
        image.removeAttribute("src");
        selected = undefined;
        pointers.clear();
        if (!active) {
            restoringMenuFocus = true;
            (returnFocus?.isConnected ? returnFocus : search).focus();
            restoringMenuFocus = false;
        }
    });

    stage.addEventListener("wheel", event => {
        event.preventDefault();
        zoom(Math.exp(-event.deltaY * .002), event.clientX, event.clientY);
    }, { passive: false });
    const position = event => ({ x: event.clientX, y: event.clientY });
    const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    stage.addEventListener("pointerdown", event => {
        stage.setPointerCapture(event.pointerId);
        pointers.set(event.pointerId, position(event));
    });
    stage.addEventListener("pointermove", event => {
        const previous = pointers.get(event.pointerId);
        if (!previous) return;
        const current = position(event);
        pointers.set(event.pointerId, current);
        if (pointers.size === 2) {
            const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
            const before = distance(previous, other);
            if (before) zoom(distance(current, other) / before, (current.x + other.x) / 2, (current.y + other.y) / 2);
        } else if (pointers.size === 1) {
            x += current.x - previous.x;
            y += current.y - previous.y;
            updateTransform();
        }
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
        stage.addEventListener(event, ({ pointerId }) => pointers.delete(pointerId));
    }
})();
