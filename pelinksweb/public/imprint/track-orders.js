const trackingForm = document.getElementById("track-order");
const orderReference = trackingForm.elements.namedItem("reference");

orderReference.addEventListener("input", () => orderReference.setCustomValidity(""));

trackingForm.addEventListener("submit", event => {
    event.preventDefault();
    const reference = orderReference.value.trim();
    if (!reference) {
        orderReference.setCustomValidity("Enter your order reference.");
        orderReference.reportValidity();
        return;
    }
    const message = "Hello Pelinks Imprint, please send me a status update for order " + reference + ".";
    const whatsapp = new URL("https://wa.me/2347030103285");
    whatsapp.searchParams.set("text", message);
    window.location.assign(whatsapp.href);
});
