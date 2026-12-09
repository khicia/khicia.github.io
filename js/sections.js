async function loadSection(template) {
    const sectionPath = template.dataset.include;

    try {
        const response = await fetch(sectionPath);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        template.innerHTML = await response.text();
        template.replaceWith(template.content);
    } catch (error) {
        console.error(`Unable to load section "${sectionPath}".`, error);
        const message = document.createElement("p");
        message.setAttribute("role", "alert");
        message.textContent = "This section could not be loaded. Please refresh the page.";
        template.replaceWith(message);
    }
}

document.querySelectorAll("template[data-include]").forEach(loadSection);
