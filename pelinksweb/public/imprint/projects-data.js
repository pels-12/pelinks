(() => {
    // Publish only approved details. Use the same client name on related records.
    // Projects: { title, status: "ongoing" or "completed", year, client, clientDetails, description }
    // For ongoing work, year is the start year. For completed work, it is the completion year.
    // Clients: { name, details }. Reviews: { quote, name, client }.
    const projects = [];
    const clients = [];
    const reviews = [];
    const records = {
        ongoing: projects.filter(project => project.status === "ongoing"),
        completed: projects.filter(project => project.status === "completed").sort((a, b) => b.year - a.year),
        clients,
        reviews
    };

    function element(tag, text) {
        const node = document.createElement(tag);
        node.textContent = text;
        return node;
    }

    function addDetail(list, label, value) {
        if (!value) return;
        list.append(element("dt", label), element("dd", value));
    }

    function makeRecord(kind, entry) {
        const item = document.createElement("li");
        if (kind === "reviews") {
            item.append(element("blockquote", entry.quote), element("p", [entry.name, entry.client].filter(Boolean).join(" · ")));
        } else if (kind === "clients") {
            item.append(element("h3", entry.name));
            if (entry.details) item.append(element("p", entry.details));
        } else {
            const details = document.createElement("dl");
            addDetail(details, kind === "ongoing" ? "Started" : "Year completed", entry.year);
            addDetail(details, "Client", entry.client);
            addDetail(details, "Client details", entry.clientDetails);
            item.append(element("h3", entry.title), details);
            if (entry.description) item.append(element("p", entry.description));
        }
        return item;
    }

    document.querySelectorAll("[data-imprint-records]").forEach(list => {
        const kind = list.dataset.imprintRecords;
        if (!records[kind].length) return;
        list.append(...records[kind].map(entry => makeRecord(kind, entry)));
        list.previousElementSibling.hidden = true;
        list.hidden = false;
    });
})();
