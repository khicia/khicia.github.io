function initializeProjectCarousel() {
    const carousel = document.querySelector("[data-project-carousel]");
    if (!carousel) {
        return;
    }

    const slides = Array.from(carousel.querySelectorAll(".project-slide"));
    const previousButton = carousel.querySelector("[data-project-previous]");
    const nextButton = carousel.querySelector("[data-project-next]");
    const position = carousel.querySelector("[data-project-position]");
    const pagination = carousel.querySelector("[data-project-pagination]");
    const drawer = carousel.querySelector("[data-project-drawer]");
    const drawerTitle = carousel.querySelector("[data-project-drawer-title]");
    const drawerContent = carousel.querySelector("[data-project-drawer-content]");

    let activeIndex = 0;
    const paginationButtons = slides.map((slide, index) => {
        const title = slide.querySelector(".project-preview-title").textContent;
        const button = document.createElement("button");
        button.className = "carousel-dot";
        button.type = "button";
        button.setAttribute("aria-label", `Show ${title}`);
        button.addEventListener("click", () => showSlide(index));
        pagination.append(button);
        return button;
    });

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.hidden = !isActive;
            slide.setAttribute("aria-label", `Project ${slideIndex + 1} of ${slides.length}`);
        });
        paginationButtons.forEach((button, buttonIndex) => {
            button.setAttribute("aria-current", buttonIndex === activeIndex ? "true" : "false");
        });
        position.textContent = `${activeIndex + 1} / ${slides.length}`;
    }

    previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

    slides.forEach(slide => {
        slide.querySelector("[data-project-open]").addEventListener("click", () => {
            const details = slide.querySelector(".project-details");
            drawerTitle.textContent = slide.querySelector(".project-preview-title").textContent;
            drawerContent.replaceChildren(details.content.cloneNode(true));
            drawer.showModal();
        });
    });

    carousel.querySelector("[data-project-close]").addEventListener("click", () => drawer.close());
    drawer.addEventListener("click", event => {
        if (event.target === drawer) {
            drawer.close();
        }
    });

    showSlide(activeIndex);
}

document.addEventListener("portfolio:sections-loaded", initializeProjectCarousel, { once: true });
