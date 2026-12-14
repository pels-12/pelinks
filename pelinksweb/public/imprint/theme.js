(() => {
    const key = "pelinks-imprint-theme";
    const root = document.documentElement;
    let theme = "light";

    try {
        if (localStorage.getItem(key) === "dark") theme = "dark";
    } catch {
        // The toggle still works when storage is unavailable.
    }

    root.dataset.theme = theme;

    document.addEventListener("DOMContentLoaded", () => {
        const toggle = document.querySelector(".theme-toggle");
        const themeColor = document.querySelector('meta[name="theme-color"]');

        function update() {
            const dark = theme === "dark";
            root.dataset.theme = theme;
            toggle.setAttribute("aria-pressed", String(dark));
            themeColor.content = dark ? "#003459" : "#F5F4EF";
        }

        update();
        toggle.hidden = false;

        toggle.addEventListener("click", () => {
            theme = theme === "dark" ? "light" : "dark";
            update();
            try {
                localStorage.setItem(key, theme);
            } catch {
                // Keep the current page usable in private or restricted contexts.
            }
        });
    });
})();
