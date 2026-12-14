(() => {
    const params = new URLSearchParams(location.search);
    const search = document.getElementById("catalogue-search");

    if (search) {
        const category = document.getElementById("catalogue-category");
        const count = document.getElementById("catalogue-count");
        const results = document.getElementById("catalogue-results");
        const filters = document.getElementById("catalogue-categories");
        const groupNames = [...new Set([...imprintCategoryOrder, ...imprintProductGroups.map(([name]) => name)])];
        groupNames.forEach(name => category.add(new Option(name, name)));
        [["All Products", ""], ...groupNames.map(name => [name, name])].forEach(([label, value]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.dataset.category = value;
            button.setAttribute("aria-pressed", String(value === ""));
            button.addEventListener("click", () => {
                category.value = value;
                render();
            });
            filters.append(button);
        });
        search.value = params.get("search") || "";
        if (groupNames.includes(params.get("category"))) category.value = params.get("category");

        function render() {
            const terms = search.value.trim().toLowerCase().split(/\s+/);
            const selected = imprintProducts.filter(product =>
                (!category.value || category.value === product.category) &&
                terms.every(term => (product.name + " " + product.category + " " + product.description).toLowerCase().includes(term))
            );
            const grouped = new Map();
            for (const product of selected) {
                if (!grouped.has(product.category)) grouped.set(product.category, []);
                grouped.get(product.category).push(product);
            }
            filters.querySelectorAll("button").forEach(button => {
                button.setAttribute("aria-pressed", String(button.dataset.category === category.value));
            });
            count.textContent = selected.length ? selected.length + (selected.length === 1 ? " product" : " products") : "No products match your search.";
            results.replaceChildren(...groupNames.filter(name => grouped.has(name)).map(name => {
                const section = document.createElement("section");
                const heading = document.createElement("h2");
                const list = document.createElement("ul");
                heading.id = "category-" + imprintSlug(name);
                heading.textContent = name;
                section.setAttribute("aria-labelledby", heading.id);
                section.className = "imprint-catalogue-group";
                list.className = "imprint-product-list";
                list.append(...grouped.get(name).map(card));
                section.append(heading, list);
                return section;
            }));
        }

        function card(product) {
            const item = document.createElement("li");
            const image = new Image(480, 300);
            image.loading = "lazy";
            image.decoding = "async";
            image.alt = imprintPhotoIds.has(product.id) ? product.name + " — product reference image" : product.image.alt;
            image.src = product.image.card;
            const title = document.createElement("h3");
            const detail = document.createElement("p");
            const order = document.createElement("a");
            title.textContent = product.name;
            detail.textContent = product.description;
            order.textContent = "Order Now";
            order.className = "button";
            order.setAttribute("aria-label", "Order " + product.name);
            order.href = results.hasAttribute("data-static-products") ? "./product-" + product.id + ".html" : "./product.html?item=" + encodeURIComponent(product.id);
            item.append(image, title, detail, order);
            return item;
        }

        search.addEventListener("input", render);
        category.addEventListener("change", render);
        if (!results.hasAttribute("data-static-products") || search.value || category.value) render();
    }

    const calculator = document.getElementById("imprint-calculator");
    if (calculator) {
        const product = document.getElementById("calculator-product");
        const quantity = document.getElementById("calculator-quantity");
        const rate = document.getElementById("calculator-rate");
        const specs = document.getElementById("calculator-specs");
        const total = document.getElementById("calculator-total");
        const money = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });
        imprintProductGroups.forEach(([category, , items]) => {
            const group = document.createElement("optgroup");
            group.label = category;
            items.split("|").forEach(item => group.append(new Option(item, item)));
            product.append(group);
        });
        product.value = params.get("product") || "";

        function calculate() {
            const hasRate = rate.value !== "" && rate.validity.valid && quantity.validity.valid;
            total.textContent = hasRate
                ? "Subtotal from your entered rate: " + money.format(quantity.valueAsNumber * rate.valueAsNumber) + ". Taxes, delivery and setup fees are excluded."
                : "A Pelinks quote is needed for pricing.";
        }

        calculator.addEventListener("input", calculate);
        calculator.addEventListener("submit", event => {
            event.preventDefault();
            const item = imprintProducts.find(entry => entry.name === product.value);
            if (!item || !calculator.checkValidity()) return;
            imprintOpenQuote({
                product: item.name,
                service: item.service,
                quantity: quantity.value,
                specs: specs.value.trim()
            });
        });
        calculate();
    }
})();
