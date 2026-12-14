(() => {
    const carousel = document.querySelector(".imprint-hero-carousel");
    const slides = [...carousel.querySelectorAll("[data-hero-slide]")];
    const controls = carousel.querySelector(".hero-carousel-controls");
    const dots = [...controls.querySelectorAll("[data-slide-index]")];
    const status = controls.querySelector(".hero-carousel-status");
    const rotation = controls.querySelector("[data-slide-rotation]");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let current = 0;
    let background = 0;
    let timer;
    let paused = motion.matches;
    let visible = !("IntersectionObserver" in window);
    let hover = false;

    function schedule() {
        clearTimeout(timer);
        const focused = carousel.contains(document.activeElement) && document.activeElement !== rotation;
        if (paused || motion.matches || !visible || document.hidden || hover || focused) return;
        timer = setTimeout(() => show(current + 1, false), current === 0 ? 12000 : 7000);
    }

    function updateRotation() {
        rotation.hidden = motion.matches;
        rotation.textContent = paused ? "Play rotation" : "Pause rotation";
        schedule();
    }

    function show(index, announce = true) {
        const next = (index + slides.length) % slides.length;
        if (current !== next) {
            background = (background + (index < current ? 3 : 1)) % 4;
            current = next;
            document.body.dataset.heroBackground = String(background);
            slides.forEach((slide, i) => { slide.hidden = i !== current; });
            dots.forEach((dot, i) => {
                if (i === current) dot.setAttribute("aria-current", "true");
                else dot.removeAttribute("aria-current");
            });
            if (announce) status.textContent = slides[current].getAttribute("aria-label") + ", " + (current + 1) + " of " + slides.length;
        }
        schedule();
    }

    controls.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (!button) return;
        if (button === rotation) {
            paused = !paused;
            updateRotation();
        } else if (button.dataset.slideStep) show(current + Number(button.dataset.slideStep));
        else if (button.dataset.slideIndex !== undefined) show(Number(button.dataset.slideIndex));
    });

    controls.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        show(current + (event.key === "ArrowRight" ? 1 : -1));
    });

    carousel.addEventListener("pointerenter", event => {
        if (!finePointer.matches || event.pointerType !== "mouse") return;
        hover = true;
        schedule();
    });
    carousel.addEventListener("pointerleave", () => {
        hover = false;
        schedule();
    });
    carousel.addEventListener("focusin", schedule);
    carousel.addEventListener("focusout", () => queueMicrotask(schedule));
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", () => {
        if (motion.matches) paused = true;
        updateRotation();
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            schedule();
        }, { threshold: .12 });
        observer.observe(carousel);
    }

    controls.hidden = false;
    updateRotation();
})();
