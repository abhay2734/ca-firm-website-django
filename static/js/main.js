document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       SMOOTH SCROLL (SAFE)
       - Handles #section and /#section
       - Does NOT hijack normal links
    ========================= */
    const anchorLinks = document.querySelectorAll(
        'a[href^="#"], a[href^="/#"]'
    );

    anchorLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (!href) return;

            const hashIndex = href.indexOf("#");
            if (hashIndex === -1) return;

            const sectionId = href.substring(hashIndex);
            if (!sectionId || sectionId === "#") return;

            const targetElement = document.querySelector(sectionId);
            if (!targetElement) return;

            e.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Update hash without breaking browser history
            window.location.hash = sectionId;

            setTimeout(updateActiveNav, 100);
        });
    });

    /* =========================
       ACTIVE NAVBAR
       - Highlights menu based on scroll
       - Safe on pages without sections
    ========================= */
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const NAVBAR_OFFSET = 120;

    function updateActiveNav() {
        if (!sections.length) return;

        const scrollPosition = window.scrollY + NAVBAR_OFFSET;
        let currentSectionId = "";

        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            if (scrollPosition >= top && scrollPosition < bottom) {
                currentSectionId = section.id;
            }
        });

        navLinks.forEach(link => {
            const href = link.getAttribute("href");
            link.classList.remove("active");

            if (
                href === `#${currentSectionId}` ||
                href === `/#${currentSectionId}` ||
                href?.endsWith(`#${currentSectionId}`)
            ) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNav);
    updateActiveNav();

    /* =========================
       FADE-IN ON SCROLL
       - Prevents memory leaks
       - Excludes contact cards
    ========================= */
    const animatedElements = document.querySelectorAll(
        "section, .card:not(#contact .card), footer"
    );

    animatedElements.forEach(el => el.classList.add("fade-in"));

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    animatedElements.forEach(el => observer.observe(el));

    /* =========================
       DROPDOWN HOVER (DESKTOP)
       - Hover for desktop
       - Click works on mobile
    ========================= */
    const dropdowns = document.querySelectorAll(".navbar .dropdown");

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector(".dropdown-toggle");
        const menu = dropdown.querySelector(".dropdown-menu");

        if (!toggle || !menu) return;

        dropdown.addEventListener("mouseenter", () => {
            if (window.innerWidth >= 992) {
                dropdown.classList.add("show");
                toggle.classList.add("show");
                menu.classList.add("show");
            }
        });

        dropdown.addEventListener("mouseleave", () => {
            if (window.innerWidth >= 992) {
                dropdown.classList.remove("show");
                toggle.classList.remove("show");
                menu.classList.remove("show");
            }
        });

        // Allow click navigation on mobile
        toggle.addEventListener("click", () => {
            if (window.innerWidth < 992) return;

            setTimeout(() => {
                dropdown.classList.remove("show");
                toggle.classList.remove("show");
                menu.classList.remove("show");
            }, 150);
        });
    });

    /* =========================
       HASH SCROLL FALLBACK
       - Handles direct URL loads
    ========================= */
    if (window.location.hash) {
        const targetElement = document.querySelector(window.location.hash);
        if (targetElement) {
            setTimeout(() => {
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 300);
        }
    }

});
