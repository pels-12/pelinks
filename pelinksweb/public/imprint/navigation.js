(() => {
    const navigation = document.getElementById("navigation");
    const disclosures = [...navigation.querySelectorAll("details")];
    const dock = document.querySelector(".nav-actions");
    const dockIcons = [...dock.querySelectorAll(".nav-icon, .theme-toggle")];
    const dockMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    function resetDock() {
        dockIcons.forEach(button => {
            button.style.removeProperty("--dock-scale");
            button.style.removeProperty("--dock-lift");
        });
    }

    dock.addEventListener("pointermove", event => {
        if (!dockMotion.matches || event.pointerType !== "mouse") return;
        dockIcons.forEach(button => {
            if (button.hidden) return;
            const bounds = button.getBoundingClientRect();
            const distance = Math.abs(event.clientX - (bounds.left + bounds.width / 2));
            const influence = Math.max(0, 1 - distance / 76);
            const lift = influence * influence;
            button.style.setProperty("--dock-scale", (1 + lift * .45).toFixed(3));
            button.style.setProperty("--dock-lift", (-lift * 5).toFixed(2) + "px");
        });
    });
    dock.addEventListener("pointerleave", resetDock);
    dock.addEventListener("pointercancel", resetDock);
    dockMotion.addEventListener("change", resetDock);

    function markCurrentSection() {
        navigation.querySelectorAll("a").forEach(link => {
            const destination = new URL(link.href);
            const directMatch = destination.pathname === location.pathname &&
                destination.hash === location.hash && !destination.search;
            const productMatch = link.classList.contains("nav-catalogue-link") &&
                /\/product(?:-[a-z0-9-]+)?\.html$/.test(location.pathname);
            if (directMatch || productMatch) link.setAttribute("aria-current", directMatch ? "page" : "true");
            else link.removeAttribute("aria-current");
        });
        disclosures.forEach(item => {
            item.toggleAttribute("data-current", !!item.querySelector("[aria-current]"));
        });
    }

    markCurrentSection();
    window.addEventListener("hashchange", markCurrentSection);

    navigation.addEventListener("click", event => {
        if (event.target.closest(".nav-flyout a")) {
            disclosures.forEach(item => { item.open = false; });
            return;
        }
        const summary = event.target.closest("summary");
        if (!summary) return;
        disclosures.forEach(item => {
            if (item !== summary.parentElement) item.open = false;
        });
    });

    navigation.addEventListener("focusout", event => {
        if (event.relatedTarget && !navigation.contains(event.relatedTarget)) {
            disclosures.forEach(item => { item.open = false; });
        }
    });

    document.addEventListener("click", event => {
        if (!navigation.contains(event.target)) {
            disclosures.forEach(item => { item.open = false; });
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;
        disclosures.forEach(item => {
            if (item.open && item.contains(document.activeElement)) {
                item.querySelector("summary").focus();
            }
            item.open = false;
        });
    });

    const dialog = document.createElement("dialog");
    dialog.className = "nav-dialog";
    dialog.setAttribute("aria-labelledby", "nav-dialog-title");
    dialog.innerHTML = '<div class="nav-dialog-header"><h2 id="nav-dialog-title"></h2><form method="dialog"><button type="submit" class="nav-icon" aria-label="Close">×</button></form></div><div class="nav-dialog-body"></div>';
    document.body.append(dialog);

    const heading = dialog.querySelector("h2");
    const body = dialog.querySelector(".nav-dialog-body");
    let trigger;

    function showSearch() {
        heading.textContent = "Search products";
        body.innerHTML = '<label for="nav-search">Product name or keyword</label><input id="nav-search" type="search" placeholder="Try business cards or mugs"><p class="nav-search-status" role="status"></p><ul class="nav-search-results"></ul>';
        const input = body.querySelector("input");
        const status = body.querySelector("[role=status]");
        const results = body.querySelector("ul");

        function renderResults() {
            const terms = input.value.toLowerCase().trim().split(/\s+/);
            const matching = imprintProducts.filter(({ name, category, service }) =>
                terms.every(term => (name + " " + category + " " + service).toLowerCase().includes(term))
            );
            results.replaceChildren(...matching.slice(0, 10).map(({ name }) => {
                const item = document.createElement("li");
                const link = document.createElement("a");
                link.href = "./products.html?search=" + encodeURIComponent(name);
                link.textContent = name;
                item.append(link);
                return item;
            }));
            status.textContent = matching.length ? matching.length + " products" : "No matching products.";
            if (matching.length > 10) {
                const item = document.createElement("li");
                const all = document.createElement("a");
                all.textContent = "View all results";
                all.href = "./products.html?search=" + encodeURIComponent(input.value.trim());
                item.append(all);
                results.append(item);
            }
        }

        input.addEventListener("input", renderResults);
        renderResults();
        dialog.showModal();
        input.focus();
    }

    document.querySelectorAll("[data-nav-utility]").forEach(button => {
        button.addEventListener("click", () => {
            trigger = button;
            if (button.dataset.navUtility === "search") {
                showSearch();
                return;
            }

            if (button.dataset.navUtility === "account") {
                heading.textContent = "Account and reorders";
                body.innerHTML = '<p>Online customer sign-in and proof approvals are not available. Contact the team with your previous order or proof reference.</p><a class="button" href="https://wa.me/2347030103285">Contact the team</a>';
            } else {
                heading.textContent = "Shopping cart";
                body.innerHTML = '<p>Online checkout is not available. Request a custom quote for the products and quantities you need.</p><a class="button" href="./quote.html">Get a Custom Quote</a>';
            }
            dialog.showModal();
        });
    });

    dialog.addEventListener("close", () => trigger?.focus());
})();
