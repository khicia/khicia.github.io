function initializeProjectCarousel() {
    const carousel = document.querySelector("[data-project-carousel]");
    if (!carousel) {
        return;
    }

    const track = carousel.querySelector("#project-carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".project-slide"));
    const previousButton = carousel.querySelector("[data-project-previous]");
    const nextButton = carousel.querySelector("[data-project-next]");
    const indicators = carousel.querySelector("[data-project-indicators]");
    const drawer = carousel.querySelector("[data-project-drawer]");
    const drawerTitle = carousel.querySelector("[data-project-drawer-title]");
    const drawerContent = carousel.querySelector("[data-project-drawer-content]");

    if (!track || !slides.length) {
        return;
    }

    const indicatorButtons = slides.map((slide, index) => {
        const title = slide.querySelector(".project-preview-title").textContent;
        const button = document.createElement("button");
        button.className = "carousel-indicator";
        button.type = "button";
        button.setAttribute("aria-label", `Show ${title}`);
        button.setAttribute("aria-controls", track.id);
        button.addEventListener("click", () => scrollToSlide(index));
        indicators.append(button);
        return button;
    });

    function getCenteredSlideIndex() {
        const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
        return slides.reduce((closestIndex, slide, index) => {
            const closestSlide = slides[closestIndex];
            const closestDistance = Math.abs(
                closestSlide.getBoundingClientRect().left + closestSlide.offsetWidth / 2 - trackCenter
            );
            const slideDistance = Math.abs(
                slide.getBoundingClientRect().left + slide.offsetWidth / 2 - trackCenter
            );
            return slideDistance < closestDistance ? index : closestIndex;
        }, 0);
    }

    function updateControls() {
        const atStart = track.scrollLeft <= 1;
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
        const activeIndex = atStart ? 0 : atEnd ? slides.length - 1 : getCenteredSlideIndex();

        previousButton.disabled = atStart;
        nextButton.disabled = atEnd;
        indicatorButtons.forEach((button, index) => {
            button.setAttribute("aria-current", index === activeIndex ? "true" : "false");
        });
    }

    function scrollToSlide(index) {
        const slide = slides[index];
        const slideLeft = slide.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
        const left = slideLeft - (track.clientWidth - slide.offsetWidth) / 2;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollTo({ left: Math.max(0, left), behavior: reducedMotion ? "auto" : "smooth" });
    }

    previousButton.addEventListener("click", () => scrollToSlide(Math.max(0, getCenteredSlideIndex() - 1)));
    nextButton.addEventListener("click", () => scrollToSlide(Math.min(slides.length - 1, getCenteredSlideIndex() + 1)));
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
