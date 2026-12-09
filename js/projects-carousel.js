function initializeProjectCarousel() {
    const carousel = document.querySelector("[data-project-carousel]");
    if (!carousel) {
        return;
    }

    const track = carousel.querySelector("#project-carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".project-slide"));
    const previousButton = carousel.querySelector("[data-project-previous]");
    const nextButton = carousel.querySelector("[data-project-next]");
    const drawer = carousel.querySelector("[data-project-drawer]");
    const drawerTitle = carousel.querySelector("[data-project-drawer-title]");
    const drawerContent = carousel.querySelector("[data-project-drawer-content]");

    function updateControls() {
        previousButton.disabled = track.scrollLeft <= 1;
        nextButton.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
    }

    function scrollProjects(direction) {
        const slideStyles = window.getComputedStyle(track);
        const gap = parseFloat(slideStyles.columnGap || slideStyles.gap) || 0;
        const distance = slides[0].getBoundingClientRect().width + gap;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollBy({ left: direction * distance, behavior: reducedMotion ? "auto" : "smooth" });
    }

    previousButton.addEventListener("click", () => scrollProjects(-1));
    nextButton.addEventListener("click", () => scrollProjects(1));
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);

    slides.forEach(slide => {
        slide.querySelector("[data-project-open]").addEventListener("click", () => {
            const details = slide.querySelector(".project-details");
            drawerTitle.textContent = slide.querySelector(".project-preview-title").textContent;
            drawerContent.replaceChildren(details.content.cloneNode(true));
            drawer.showModal();
        });
    });

    updateControls();
    carousel.querySelector("[data-project-close]").addEventListener("click", () => drawer.close());
    drawer.addEventListener("click", event => {
        if (event.target === drawer) {
            drawer.close();
        }
    });

}

document.addEventListener("portfolio:sections-loaded", initializeProjectCarousel, { once: true });
