/* =========================================================
   CONTENT
   To change what the site says, edit these lists.
   Icons come from https://icons.getbootstrap.com
   ========================================================= */

const projects = [
    {
        title: "InTIRE Mobile App",
        type: "Capstone Project",
        subtitle: "A mobile app for tire defect inspection using deep learning",
        about: "Helps drivers and vehicle owners spot visible tire defects. It uses deep learning and computer vision to check tire photos and give inspection results.",
        features: ["AI-powered tire defect detection", "Camera-based tire inspection", "Tire condition assessment", "Inspection history", "Maintenance recommendations"],
        tools: ["Kotlin", "Python", "YOLOv8", "CNN", "Flask", "Supabase"],
        link: ""
    },
    {
        title: "InTIRE Website",
        type: "Capstone Project",
        subtitle: "The official website of InTIRE",
        about: "Introduces the InTIRE app, explains its purpose, and shows its key features and the team behind it.",
        features: ["Project background", "App features", "Developer profiles", "App download section"],
        tools: ["Next.js", "JavaScript", "CSS", "HTML"],
        link: ""
    },
    {
        title: "Kasandigan-Hub",
        type: "Academic Project · 2nd Year",
        subtitle: "Final requirement for Information Processing and Techniques, built in my second year of college",
        about: "A central hub for Kasandigan ng Kabataan – Calamba City, with a city map, member ID registration, and records stored in a local database.",
        features: ["Map of Calamba City", "Member ID registration", "Add, edit & delete records (CRUD)", "Local database"],
        tools: ["PHP", "JavaScript", "CSS", "HTML"],
        link: "https://khicia.github.io/proyekto-k-website/"
    },
    {
        title: "Kindr App",
        type: "Web Development Activity",
        subtitle: "An activity in Web Development",
        about: "A donation app with direct payment using PayMaya.",
        features: ["Online donations", "PayMaya payment integration"],
        tools: ["PHP", "JavaScript", "CSS", "HTML"],
        link: "https://khicia.github.io/KindrApp/"
    },
    {
        title: "Explore Canada",
        type: "Web Development Activity",
        subtitle: "An activity in Web Development",
        about: "A website that showcases a dream travel destination: Canada.",
        features: ["Destination showcase", "Interactive pages"],
        tools: ["PHP", "JavaScript", "CSS", "HTML"],
        link: "https://khicia.github.io/explore-canada/"
    },
    {
        title: "ProjectEl",
        type: "Web Development Activity",
        subtitle: "An activity in Web Development",
        about: "A gallery of my friends and the moments we shared.",
        features: ["Photo gallery layout", "Custom design"],
        tools: ["JavaScript", "CSS", "HTML"],
        link: "https://khicia.github.io/projectel/"
    },
    {
        title: "Disney",
        type: "Web Design Project",
        subtitle: "A Disney-themed website",
        about: "A themed website for practicing front-end layout and visual design.",
        features: [],
        tools: ["HTML", "CSS"],
        link: "https://khicia.github.io/fourth/"
    }
];

const schools = [
    { years: "2023 – Present", level: "College", title: "BS Information Technology", school: "Polytechnic University of the Philippines, Sto. Tomas Campus. This is where I lead in the Computer Society and build my capstone, InTIRE.", tags: ["AI & Machine Learning", "Mobile", "Web", "Networking"] },
    { years: "2021 – 2023", level: "Senior High", title: "TVL-ICT: Computer System Servicing", school: "Tanauan Institute Inc." },
    { years: "2017 – 2021", level: "Junior High", title: "Junior High School", school: "Sta. Anastacia San Rafael National High School" },
    { years: "2010 – 2017", level: "Elementary", title: "Elementary", school: "Turbina Elementary School" }
];

const organizations = {
    society: { name: "Computer Society", icon: "bi-code-slash" },
    chorale: { name: "Bagong Himig Batangan", icon: "bi-music-note-beamed" },
    iskonnovators: { name: "Iskonnovators Students Club", icon: "bi-stars" },
    nstp: { name: "National Service Training Program", icon: "bi-person-raised-hand" },
    google: { name: "Google Developer Student Clubs", icon: "bi-globe2" },
    class11: { name: "Class Section · Information Technology 1-1", icon: "bi-mortarboard" },
    class21: { name: "Class Section · Information Technology 2-1", icon: "bi-mortarboard" }
};

// Newest year first. Each year opens its own carousel of roles.
const roleYears = [
    {
        year: "2026 – Present",
        roles: [
            { org: "society", years: "Present", title: "Board of Director", text: "Helps set the society’s direction and approves its major plans and programs." },
            { org: "society", years: "Present", title: "Educational and Research Committee Overseer", text: "Oversees the team that runs the society’s learning sessions and research activities." },
            { org: "society", years: "Present", title: "Lab Operations and Maintenance Committee Overseer", text: "Oversees the team that keeps the IT laboratories running and well maintained." },
            { org: "chorale", years: "2026 – 2027", title: "Treasurer", text: "Manages the chorale’s funds, budget, and financial records." }
        ]
    },
    {
        year: "2025 – 2026",
        roles: [
            { org: "society", years: "2025 – 2026", title: "President", text: "Led the officers and set the direction for every Computer Society program and event." },
            { org: "chorale", years: "2025 – 2026", title: "Assistant Secretary", text: "Supported the secretary with records, attendance, and official letters." }
        ]
    },
    {
        year: "2024 – 2025",
        roles: [
            { org: "society", years: "2024 – 2025", title: "Secretary", text: "Kept the minutes, records, and official letters of the society." },
            { org: "society", years: "2024 – 2025", title: "Documentation and Report Committee Head", text: "Led the team that documented events and wrote activity reports." },
            { org: "society", years: "2024 – 2025", title: "Publications Committee Overseer", text: "Oversaw the society’s printed and online publications." },
            { org: "society", years: "2024 – 2025", title: "Social Media Committee Overseer", text: "Oversaw the society’s social media pages and posting schedule." },
            { org: "society", years: "2024 – 2025", title: "Media and Documentation Committee Overseer", text: "Oversaw photo and video coverage of society events." },
            { org: "class21", years: "2024 – 2025", title: "Board of Director", text: "Helped the class officers plan activities and make decisions for the section." },
            { org: "chorale", years: "2024 – 2025", title: "Secretary", text: "Kept the chorale’s records, attendance, and official letters." },
            { org: "iskonnovators", years: "2024 – 2026", title: "Events and Logistics Committee Member", text: "Helps plan and run student tech workshops and competitions." }
        ]
    },
    {
        year: "2023 – 2024",
        roles: [
            { org: "society", years: "2023 – 2024", title: "Public Relations Officer", text: "As a first-year officer, handled announcements and kept members informed." },
            { org: "society", years: "2023 – 2024", title: "Design Committee Overseer", text: "Oversaw the look of the society’s publications and event visuals." },
            { org: "society", years: "2023 – 2024", title: "Publications Committee Overseer", text: "Oversaw the planning and release of the society’s publications." },
            { org: "society", years: "2023 – 2024", title: "Social Media Committee Overseer", text: "Oversaw content and posting on the society’s social media pages." },
            { org: "class11", years: "2023 – 2024", title: "Class President", text: "Led my first-year section and represented it in student activities." },
            { org: "nstp", years: "2023 – 2024", title: "Creative Design Committee Assistant Head", text: "Helped lead the team that made visuals for community service programs." },
            { org: "google", years: "2023 – 2024", title: "Member", text: "Joined workshops and events on Google developer technologies." },
            { org: "chorale", years: "2023 – 2027", title: "Member, Soprano Line", text: "Sings in the soprano line of the university chorale." }
        ]
    }
];

// link: a certificate URL, "none" when there is no e-certificate, or "" to show nothing
const credentials = [
    { group: "Awards", icon: "bi-award", label: "Award", title: "Exemplary Leadership Award", from: "Polytechnic University of the Philippines Sto. Tomas · Sep 22, 2026", link: "none" },
    { group: "Awards", icon: "bi-patch-check", label: "Award", title: "Campus DEVCON Summit", from: "Certificate of Recognition", link: "" },
    { group: "Awards", icon: "bi-trophy", label: "Competition", title: "Hack the Future", from: "Participant · Smart Batangas Province Hackathon", link: "" },
    { group: "Awards", icon: "bi-people", label: "Fellowship", title: "BAGANI Fellowship", from: "Applicant · Youth leadership program, Development Academy of the Philippines", link: "" },
    { group: "Courses & certifications", icon: "bi-cloud", label: "Course · AWS", title: "Getting Started with AWS Cloud Essentials", from: "AWS Training & Certification · Jun 14, 2026", link: "https://drive.google.com/file/d/1nmLETQiz5CL-Z_XtX8xJmx7_HgQv12kF/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-cloud", label: "Course · AWS", title: "AWS Certified Cloud Practitioner: Official Practice Question Set", from: "AWS Training & Certification · Jun 14, 2026", link: "https://drive.google.com/file/d/1Z2j_awfSxuwucOrlQzttR0MI0UVpMi9k/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-cpu", label: "Course · AWS", title: "Introduction to Generative AI: Art of the Possible", from: "AWS Training & Certification · Jun 14, 2026", link: "https://drive.google.com/file/d/1HlB6ZM8dDCWZEvoVJCp6CjRWG4TwQnkE/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-file-earmark-check", label: "Certification", title: "Lean Six Sigma White Belt", from: "AskLex PH · Aug 31, 2025", link: "https://drive.google.com/file/d/1uq3Gra5HuVyMLurYPDME0gZ9toyCvi-Y/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-journal-check", label: "Training", title: "Agile Scrum 101", from: "AskLex PH Academy · May 16, 2024", link: "https://drive.google.com/file/d/1IjbOT6HsTMTOVDEXhbpcT_pe4CZGGdQI/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-journal-check", label: "Training", title: "The Shortest Path to Project Management", from: "AskLex PH · May 16, 2024", link: "https://drive.google.com/file/d/14-rm2_FXXiDK9zfJwG0y1Pzw2dEZxO35/view?usp=sharing" },
    { group: "Courses & certifications", icon: "bi-journal-check", label: "Training", title: "Mastering E-Learning Dynamics with AI-Driven LMS Integration", from: "AskLex PH · May 6, 2024", link: "https://drive.google.com/file/d/1IbCChthHauqg5snUCBAE2JH8w3HtAhH3/view?usp=sharing" },
    { group: "Seminars & workshops", icon: "bi-cpu", label: "Workshop", title: "From Algorithms to Intelligence: Your Journey into AI & ML", from: "Polytechnic University of the Philippines · Engr. Marife A. Rosales · Dec 5, 2025", link: "https://drive.google.com/file/d/1UppP0MoSZwBWG7D3G_3CWh5WdpUdPICP/view?usp=sharing" },
    { group: "Seminars & workshops", icon: "bi-globe-asia-australia", label: "Summit", title: "SEA Youth Sustainability Summit 2024", from: "Kuala Lumpur, Malaysia · Aug 10, 2024", link: "https://drive.google.com/file/d/14-rm2_FXXiDK9zfJwG0y1Pzw2dEZxO35/view?usp=sharing" },
    { group: "Seminars & workshops", icon: "bi-megaphone", label: "Seminar", title: "AI Awareness Campaign through Hour of Code", from: "AI Ready ASEAN · ASEAN Foundation & Google.org", link: "https://drive.google.com/file/d/1-vthB1UfN5TR3v8iZQwwkh_5WnAILiX5/view?usp=sharing" },
    { group: "Volunteer & service", icon: "bi-building-check", label: "Service", title: "BSIT CHED Accreditation", from: "Polytechnic University of the Philippines Sto. Tomas · Sep 22, 2026", link: "none" },
    { group: "Volunteer & service", icon: "bi-building-check", label: "Service", title: "Talisay Campus CHED Accreditation", from: "Polytechnic University of the Philippines Talisay & Talisay local government · Nov 6–7, 2025", link: "none" },
    { group: "Volunteer & service", icon: "bi-person-raised-hand", label: "Volunteer", title: "Career Quest: Laying the Ground for Career Preparedness", from: "Career Development Usher · Polytechnic University of the Philippines Sto. Tomas, Class of 2024", link: "https://drive.google.com/file/d/1diRtTgvsURhzlDbRQ5w7CmXkHfWjQ0Fb/view?usp=sharing" },
    { group: "Sports", icon: "bi-dribbble", label: "Sports", title: "Basketball", from: "Campus sports event", link: "https://drive.google.com/file/d/1rsOcDVUX8ASY6uqiFEw2CiKODIJV4tGr/view?usp=sharing" },
    { group: "Sports", icon: "bi-megaphone", label: "Sports", title: "Bench Yell", from: "Campus cheering event", link: "https://drive.google.com/file/d/1WDvT9PBIqfsRZ4gGDbDaQYsIqEFRZtnh/view?usp=sharing" }
];

const credentialGroups = ["All", "Awards", "Courses & certifications", "Seminars & workshops", "Volunteer & service", "Sports"];

const nowItems = [
    { icon: "bi-people", text: "Board of Director, Computer Society · Present" },
    { icon: "bi-phone", text: "Building InTIRE, an AI tire inspection app" },
    { icon: "bi-award", text: "Exemplary Leadership Award · 2026" }
];

const tools = ["Python", "Java", "JavaScript", "SQL", "Kotlin", "PyTorch", "OpenCV", "AWS", "Cisco", "Git", "Figma"];


/* =========================================================
   SMALL HELPERS
   ========================================================= */

// Turns a list of words into small labels, e.g. ["HTML", "CSS"]
function makeChips(words) {
    let html = "";
    for (let i = 0; i < words.length; i++) {
        html += `<span class="chip">${words[i]}</span>`;
    }
    return html;
}

// Adds a zero in front of single numbers: 3 becomes "03"
function twoDigits(number) {
    if (number < 10) {
        return "0" + number;
    }
    return "" + number;
}

// Counts every role across all years
let totalRoles = 0;
for (let i = 0; i < roleYears.length; i++) {
    totalRoles += roleYears[i].roles.length;
}


/* =========================================================
   PAGES
   Only one page shows at a time. The address (#projects,
   #education, ...) decides which one.
   ========================================================= */

const pageNames = ["home", "projects", "education", "leadership", "credentials"];
let currentPage = "";

function showPage() {
    let name = location.hash.replace("#", "");

    // "#contact" is not a page: stay where we are and let the browser scroll down
    if (!pageNames.includes(name)) {
        if (currentPage !== "") {
            return;
        }
        name = "home";
    }
    currentPage = name;

    for (let i = 0; i < pageNames.length; i++) {
        const page = document.getElementById("page-" + pageNames[i]);
        if (pageNames[i] === name) {
            page.classList.remove("d-none");
        } else {
            page.classList.add("d-none");
        }
    }

    const links = document.querySelectorAll(".nav-pill .nav-link");
    for (let i = 0; i < links.length; i++) {
        if (links[i].getAttribute("href") === "#" + name) {
            links[i].classList.add("active");
        } else {
            links[i].classList.remove("active");
        }
    }

    window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPage);


/* =========================================================
   HOME
   ========================================================= */

const overview = [
    { icon: "bi-code-slash", label: "Projects", number: projects.length, text: "Projects in AI, mobile & web", link: "#projects", action: "Browse projects" },
    { icon: "bi-mortarboard", label: "Education", number: "BSIT", text: "Polytechnic University of the Philippines · 2023 – Present", link: "#education", action: "See my path" },
    { icon: "bi-people", label: "Leadership", number: totalRoles, text: "Roles across 5 student organizations", link: "#leadership", action: "View roles" },
    { icon: "bi-award", label: "Credentials", number: credentials.length, text: "Awards, trainings & events", link: "#credentials", action: "View credentials" }
];

let overviewHTML = "";
for (let i = 0; i < overview.length; i++) {
    const item = overview[i];
    overviewHTML += `
        <div class="col-sm-6 col-lg-3">
            <a class="box d-flex flex-column text-decoration-none text-body" href="${item.link}">
                <div class="d-flex justify-content-between align-items-start mb-4">
                    <span class="badge-icon"><i class="bi ${item.icon}"></i></span>
                    <span class="eyebrow text-dim">${twoDigits(i + 1)}</span>
                </div>
                <p class="eyebrow mb-1">${item.label}</p>
                <div class="big-number">${item.number}</div>
                <p class="text-muted-soft small mb-4">${item.text}</p>
                <span class="mt-auto small fw-medium">${item.action} <i class="bi bi-arrow-right"></i></span>
            </a>
        </div>`;
}
document.getElementById("overviewList").innerHTML = overviewHTML;

let nowHTML = "";
for (let i = 0; i < nowItems.length; i++) {
    nowHTML += `<span><i class="bi ${nowItems[i].icon} me-2"></i>${nowItems[i].text}</span>`;
}
document.getElementById("nowList").innerHTML = nowHTML;

let toolHTML = "";
for (let i = 0; i < tools.length; i++) {
    toolHTML += `<span class="tool">${tools[i]}</span>`;
}
document.getElementById("toolList").innerHTML = toolHTML;


/* =========================================================
   PROJECTS CAROUSEL
   One card sits in the middle, with the cards before and after
   it on each side. Clicking the middle card flips it between
   the live preview and the details.
   ========================================================= */

document.getElementById("projectCount").textContent = projects.length + " projects across AI, mobile, and web.";

let projectHTML = "";
let dotHTML = "";
for (let i = 0; i < projects.length; i++) {
    const project = projects[i];

    // The top of the card: a live preview of the site, or a note if it has no link yet
    let address = "Not published yet";
    let preview = `<div class="no-preview"><span class="badge-icon"><i class="bi bi-globe2"></i></span>Preview coming soon</div>`;
    let liveTag = "";
    let visitLink = "";
    if (project.link !== "") {
        address = project.link.replace("https://", "");
        preview = `<iframe src="${project.link}" title="${project.title} preview" loading="lazy" sandbox="allow-scripts" tabindex="-1"></iframe>`;
        liveTag = `<span class="live">● LIVE</span>`;
        visitLink = `<a href="${project.link}" target="_blank" rel="noopener" class="small">Visit live site <i class="bi bi-box-arrow-up-right"></i></a>`;
    }

    let featureHTML = "";
    for (let j = 0; j < project.features.length; j++) {
        featureHTML += `<li><i class="bi bi-check-circle-fill me-2"></i>${project.features[j]}</li>`;
    }

    projectHTML += `
        <article class="box project-card" data-number="${i}">
            <div class="browser">
                <div class="browser-bar">
                    <span class="lights">●●●</span>
                    <span class="url">${address}</span>
                    ${liveTag}
                </div>
                <div class="preview">${preview}</div>
                <div class="details">
                    <p class="fw-semibold mb-2" style="color: var(--accent-hi)">${project.subtitle}</p>
                    <p class="text-muted-soft">${project.about}</p>
                    <ul class="list-unstyled">${featureHTML}</ul>
                    ${visitLink}
                </div>
            </div>
            <div class="pt-3 px-1">
                <div class="d-flex justify-content-between">
                    <p class="eyebrow">${project.type}</p>
                    <span class="eyebrow text-dim">${twoDigits(i + 1)} / ${twoDigits(projects.length)}</span>
                </div>
                <h3 class="h4 mb-2">${project.title}</h3>
                <div class="mb-2">${makeChips(project.tools)}</div>
                <p class="card-hint mb-0"><i class="bi bi-hand-index-thumb me-1"></i><span class="hint-text">Click anywhere on the card for details</span></p>
            </div>
        </article>`;

    dotHTML += `<button type="button" aria-label="Show project ${i + 1}" data-number="${i}"></button>`;
}
document.getElementById("projectStage").innerHTML = projectHTML;
document.getElementById("projectDots").innerHTML = dotHTML;

const projectCards = document.querySelectorAll(".project-card");
const projectDots = document.querySelectorAll("#projectDots button");
let currentProject = 0;

function showProject(number) {
    const total = projects.length;

    // Loop around: before the first comes the last, after the last comes the first
    if (number < 0) {
        number = total - 1;
    }
    if (number > total - 1) {
        number = 0;
    }
    currentProject = number;

    let previous = number - 1;
    if (previous < 0) {
        previous = total - 1;
    }
    let next = number + 1;
    if (next > total - 1) {
        next = 0;
    }

    for (let i = 0; i < total; i++) {
        const card = projectCards[i];
        card.classList.remove("is-active", "is-prev", "is-next", "is-open");
        card.querySelector(".hint-text").textContent = "Click anywhere on the card for details";
        projectDots[i].classList.remove("active");

        if (i === number) {
            card.classList.add("is-active");
            projectDots[i].classList.add("active");
        } else if (i === previous) {
            card.classList.add("is-prev");
        } else if (i === next) {
            card.classList.add("is-next");
        }
    }
}

for (let i = 0; i < projectCards.length; i++) {
    projectCards[i].addEventListener("click", function (event) {
        const card = projectCards[i];

        // Let the "Visit live site" link open without flipping the card
        if (event.target.closest("a")) {
            return;
        }

        // A side card moves to the middle; the middle card flips
        if (!card.classList.contains("is-active")) {
            showProject(i);
            return;
        }
        card.classList.toggle("is-open");
        if (card.classList.contains("is-open")) {
            card.querySelector(".hint-text").textContent = "Click the card again to close";
        } else {
            card.querySelector(".hint-text").textContent = "Click anywhere on the card for details";
        }
    });

    projectDots[i].addEventListener("click", function () {
        showProject(i);
    });
}

document.getElementById("projectPrev").addEventListener("click", function () {
    showProject(currentProject - 1);
});
document.getElementById("projectNext").addEventListener("click", function () {
    showProject(currentProject + 1);
});

showProject(0);


/* =========================================================
   EDUCATION
   The first school is the current one and gets the big card.
   ========================================================= */

const current = schools[0];
document.getElementById("currentSchool").innerHTML = `
    <div class="box p-4 p-lg-5">
        <div class="row g-4 align-items-center">
            <div class="col-lg-7">
                <div class="d-flex align-items-center gap-3 mb-3">
                    <span class="step">01</span>
                    <span class="eyebrow mb-0">${current.years} · ${current.level}</span>
                </div>
                <h3 class="h2">${current.title}</h3>
                <p class="text-muted-soft">${current.school}</p>
                <div>${makeChips(current.tags)}</div>
            </div>
            <div class="col-lg-5">
                <div class="rings"><span class="badge-icon"><i class="bi bi-mortarboard"></i></span></div>
            </div>
        </div>
    </div>`;

let schoolHTML = "";
for (let i = 1; i < schools.length; i++) {
    const school = schools[i];
    schoolHTML += `
        <div class="col-md-4">
            <div class="box">
                <div class="d-flex align-items-center gap-3 mb-3">
                    <span class="step">${twoDigits(i + 1)}</span>
                    <span class="eyebrow text-dim mb-0">${school.years}</span>
                </div>
                <h3 class="h5">${school.title}</h3>
                <p class="text-muted-soft small mb-0">${school.school}</p>
            </div>
        </div>`;
}
document.getElementById("schoolList").innerHTML = schoolHTML;


/* =========================================================
   LEADERSHIP
   The timeline runs from oldest (left) to newest (right).
   Picking a year fills the carousel with that year's roles.
   ========================================================= */

document.getElementById("roleCount").textContent = totalRoles + " roles across 5 organizations, from 2023 to the present.";

// Build the year buttons, starting from the oldest year (the end of the list)
let yearHTML = "";
for (let i = roleYears.length - 1; i >= 0; i--) {
    const count = roleYears[i].roles.length;
    yearHTML += `
        <button class="year" type="button" data-number="${i}">
            <span class="dot"></span>
            <strong>${roleYears[i].year}</strong>
            <small>${count} ${count === 1 ? "role" : "roles"}</small>
        </button>`;
}
document.getElementById("yearList").innerHTML = yearHTML;

const yearButtons = document.querySelectorAll(".year");
const roleTrack = document.getElementById("roleTrack");
const roleDots = document.getElementById("roleDots");

function showYear(number) {
    const roles = roleYears[number].roles;

    let roleHTML = "";
    let dotsHTML = "";
    for (let i = 0; i < roles.length; i++) {
        const role = roles[i];
        const org = organizations[role.org];
        roleHTML += `
            <article class="box role-card">
                <div class="d-flex align-items-center gap-2 mb-4">
                    <span class="tile-icon"><i class="bi ${org.icon}"></i></span>
                    <span class="small text-muted-soft fw-medium">${org.name}</span>
                </div>
                <div>
                    <span class="year-tag mb-2">${role.years}</span>
                    <h3 class="h5 mb-2">${role.title}</h3>
                    <p class="text-muted-soft small mb-0">${role.text}</p>
                </div>
            </article>`;
        dotsHTML += `<button type="button" aria-label="Show role ${i + 1}" data-number="${i}"></button>`;
    }
    roleTrack.innerHTML = roleHTML;
    roleDots.innerHTML = dotsHTML;
    roleTrack.scrollLeft = 0;

    for (let i = 0; i < yearButtons.length; i++) {
        if (yearButtons[i].dataset.number == number) {
            yearButtons[i].classList.add("active");
        } else {
            yearButtons[i].classList.remove("active");
        }
    }

    const dots = roleDots.querySelectorAll("button");
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
            roleTrack.scrollLeft = i * cardStep();
        });
    }
    markRoleDot();
}

// How far one card is from the next (card width + the gap between them)
function cardStep() {
    const firstCard = roleTrack.querySelector(".role-card");
    return firstCard.offsetWidth + 24;
}

function atStart() {
    return roleTrack.scrollLeft < 5;
}

function atEnd() {
    return roleTrack.scrollLeft + roleTrack.clientWidth > roleTrack.scrollWidth - 5;
}

// Highlight the dot of the card at the left edge (or the last dot at the very end)
function markRoleDot() {
    const dots = roleDots.querySelectorAll("button");
    let active = Math.round(roleTrack.scrollLeft / cardStep());
    if (atEnd()) {
        active = dots.length - 1;
    }
    for (let i = 0; i < dots.length; i++) {
        if (i === active) {
            dots[i].classList.add("active");
        } else {
            dots[i].classList.remove("active");
        }
    }
}

for (let i = 0; i < yearButtons.length; i++) {
    yearButtons[i].addEventListener("click", function () {
        showYear(Number(yearButtons[i].dataset.number));
    });
}

// The arrows loop: past the last card goes back to the first, and the other way round
document.getElementById("roleNext").addEventListener("click", function () {
    if (atEnd()) {
        roleTrack.scrollLeft = 0;
    } else {
        roleTrack.scrollLeft += cardStep();
    }
});
document.getElementById("rolePrev").addEventListener("click", function () {
    if (atStart()) {
        roleTrack.scrollLeft = roleTrack.scrollWidth;
    } else {
        roleTrack.scrollLeft -= cardStep();
    }
});
roleTrack.addEventListener("scroll", markRoleDot);

showYear(0);


/* =========================================================
   CREDENTIALS
   The buttons on top show only one group at a time.
   ========================================================= */

document.getElementById("credentialCount").textContent = credentials.length + " credentials from AWS, AskLex PH, the Polytechnic University of the Philippines, and more.";

let filterHTML = "";
for (let i = 0; i < credentialGroups.length; i++) {
    const group = credentialGroups[i];

    // Count how many credentials belong to this group
    let count = 0;
    for (let j = 0; j < credentials.length; j++) {
        if (group === "All" || credentials[j].group === group) {
            count++;
        }
    }
    filterHTML += `<button type="button" data-group="${group}">${group}<small>${count}</small></button>`;
}
document.getElementById("filterList").innerHTML = filterHTML;

const filterButtons = document.querySelectorAll("#filterList button");

function showCredentials(group) {
    let html = "";
    for (let i = 0; i < credentials.length; i++) {
        const item = credentials[i];
        if (group !== "All" && item.group !== group) {
            continue;
        }

        let status = "";
        if (item.link === "none") {
            status = `<span class="small text-dim">No e-certificate</span>`;
        } else if (item.link !== "") {
            status = `<a href="${item.link}" target="_blank" rel="noopener">View certificate <i class="bi bi-box-arrow-up-right"></i></a>`;
        }

        html += `
            <div class="col-md-6 col-lg-4">
                <div class="box credential">
                    <div class="d-flex gap-3">
                        <span class="tile-icon"><i class="bi ${item.icon}"></i></span>
                        <div>
                            <p class="eyebrow mb-1">${item.label}</p>
                            <h3 class="h6 mb-1">${item.title}</h3>
                            <p class="small text-muted-soft mb-0">${item.from}</p>
                        </div>
                    </div>
                    <div>${status}</div>
                </div>
            </div>`;
    }
    document.getElementById("credentialList").innerHTML = html;

    for (let i = 0; i < filterButtons.length; i++) {
        if (filterButtons[i].dataset.group === group) {
            filterButtons[i].classList.add("active");
        } else {
            filterButtons[i].classList.remove("active");
        }
    }
}

for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
        showCredentials(filterButtons[i].dataset.group);
    });
}

showCredentials("All");


/* =========================================================
   LIGHT / DARK MODE
   ========================================================= */

const themeButtons = document.querySelectorAll(".theme-switch button");

function setTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    for (let i = 0; i < themeButtons.length; i++) {
        if (themeButtons[i].dataset.theme === theme) {
            themeButtons[i].classList.add("active");
        } else {
            themeButtons[i].classList.remove("active");
        }
    }
    localStorage.setItem("theme", theme);
}

for (let i = 0; i < themeButtons.length; i++) {
    themeButtons[i].addEventListener("click", function () {
        setTheme(themeButtons[i].dataset.theme);
    });
}

setTheme(localStorage.getItem("theme") || "dark");


/* =========================================================
   MOBILE MENU
   Close the menu after a link is tapped.
   ========================================================= */

const menu = document.getElementById("mainNav");
const menuLinks = menu.querySelectorAll(".nav-link");
for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    });
}

showPage();
