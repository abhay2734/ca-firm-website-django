function shareMapLocation(button) {

    if (!button) {
        return;
    }

    const address = button.getAttribute("data-map-address");
    const title = button.getAttribute("data-map-title");

    if (!address) {
        alert("Location not available.");
        return;
    }

    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://www.google.com/maps?q=${encodedAddress}`;
    const text = "Office location";

    /* =========================
       MODERN SHARE API
       (Mobile & supported browsers)
    ========================= */
    if (navigator.share) {
        navigator.share({
            title: title || "Location",
            text: text,
            url: mapUrl
        }).catch(() => {
            // User cancelled share – ignore silently
        });
        return;
    }

    /* =========================
       CLIPBOARD FALLBACK
    ========================= */
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mapUrl)
            .then(() => {
                alert("Location link copied to clipboard.");
            })
            .catch(() => {
                alert("Unable to copy link. Please copy manually.");
            });
        return;
    }

    /* =========================
       FINAL FALLBACK
    ========================= */
    window.prompt("Copy this map link:", mapUrl);
}
