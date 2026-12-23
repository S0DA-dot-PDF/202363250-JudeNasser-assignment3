/* Jude Nasser - 202363250 - SWE 363 Assignment 3
   Sections: theme, contact form, quote API, projects, visit timer */

// ---------- Theme ----------
// No colours in here: this only flips the data-theme attribute, CSS does the rest
const toggle = document.querySelector("#themeToggle");
const root = document.documentElement;

let theme = localStorage.getItem("theme") || "Light";

// Apply the theme
function applyTheme() {
    if (theme === "Dark") {
        root.setAttribute("data-theme", "dark");
    } else {
        root.removeAttribute("data-theme");
    }

    // Update button text
    toggle.textContent = theme === "Dark" ? "Day mode" : "Night mode";
    // Update accessibility attribute
    toggle.setAttribute("aria-pressed", String(theme === "Dark"));
}

// Switch between Light and Dark
toggle.addEventListener("click", () => {
    theme = theme === "Dark" ? "Light" : "Dark";

    localStorage.setItem("theme", theme);

    applyTheme();
});

// ---------- Contact form ----------
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const greetingMessage = document.getElementById("greetingMessage");
const errorMessage = document.getElementById("errorMessage");

// Greet returning users who already have a saved name
const savedName = localStorage.getItem("name");

if (savedName) {
    greetingMessage.textContent = `Welcome back, ${savedName}!`;
    nameInput.value = savedName;
}

// Handle form submission
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear old messages
    errorMessage.textContent = "";
    greetingMessage.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Validate the fields
    if (!name || !email || !message) {
        errorMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailInput.validity.valid) {
        errorMessage.textContent = "Please enter a valid email address.";
        return;
    }

    // Save the name only after successful validation
    localStorage.setItem("name", name);

    // Greet the user immediately
    greetingMessage.textContent = `Welcome, ${name}!`;
});

// ---------- Quote API ----------
const quoteElement = document.getElementById("quote");
const quoteButton = document.getElementById("quoteButton");
quoteButton.addEventListener("click", loadQuote);

async function loadQuote() {
    quoteElement.textContent = "Loading…";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) throw new Error("Bad response");
        const data = await response.json();

        quoteElement.textContent = `"${data.quote}" — ${data.author}`;
    } catch (error) {
        quoteElement.textContent = "Sorry, we couldn't load a quote. Please try again.";
    }
}


// ---------- Projects ----------
// date is "YYYY-MM" so it sorts correctly as text; dateLabel is what the visitor sees
const projects = [
    {
        name: "KFUPM Bachelor",
        description: "I am currently fighting for my degree at KFUPM. I accept all prayers and thoughts.",
        link: "https://youtu.be/kIte0CuJZ5E?si=nR-3APooYGZyGRfh",
        linkText: "You don't know KFUPM?!",
        image: "assets/images/kfupmPicture.png",
        category: "academic",
        date: "2028-05",
        dateLabel: "Expected May 2028"
    },
    {
        name: "Art Portfolio",
        description: "This is a hobby i have had for way too long.",
        link: "https://unleashed-dust-969.notion.site/Jude-s-Portfolio-27073256f5df80afaaacc9c4e485c39f?source=copy_link",
        linkText: "for the CURIOUS",
        image: "assets/images/artPicture.png",
        category: "creative",
        date: "2027-05",
        dateLabel: "Ongoing until May 2027"
    },
    {
        name: "Study Assist",
        description: "A study platform with quizzes, flashcards and live matches. Built by a team of four for SWE 363.",
        link: "https://github.com/S0DA-dot-PDF/SWE-363-Project-Study-Assist-",
        linkText: "See the code",
        image: "assets/images/studyAssist.png",
        category: "web",
        date: "2026-12",
        dateLabel: "December 2026"
    },
    {
        name: "Personal Portfolio",
        description: "The page you are looking at right now, built with plain HTML, CSS and JavaScript.",
        link: "https://github.com/S0DA-dot-PDF/202363250-JudeNasser-assignment3",
        linkText: "See how it works",
        image: "assets/images/portfolio.png",
        category: "web",
        date: "2026-11",
        dateLabel: "November 2026"
    }
];

const projectsContainer = document.querySelector(".projects");
const categoryFilter = document.getElementById("categoryFilter");
const sortOrder = document.getElementById("sortOrder");

// Build one card per project and put them on the page
function renderProjects(list) {
    projectsContainer.innerHTML = "";              // clear the old cards

    list.forEach(function (project) {
        const card = document.createElement("div");
        card.classList.add("projectsCard");

        const name = document.createElement("h2");
        name.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.name;
        image.classList.add("cardPicture");

        const link = document.createElement("a");
        link.href = project.link;
        link.textContent = project.linkText;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const category = document.createElement("p");
        category.textContent = project.category;

        const date = document.createElement("p");
        date.textContent = project.dateLabel;

        card.append(name, description, image, link, category, date);
        projectsContainer.appendChild(card);
    });
}

// Compare two projects using the order chosen in the dropdown
function compareProjects(a, b) {
    if (sortOrder.value === "newest") return b.date.localeCompare(a.date);
    if (sortOrder.value === "oldest") return a.date.localeCompare(b.date);
    if (sortOrder.value === "desc") return b.name.localeCompare(a.name);
    return a.name.localeCompare(b.name);
}

// Filter first, then sort what is left
function updateProjects() {
    const category = categoryFilter.value;

    const visibleProjects = projects.filter(function (project) {
        return category === "all" || project.category === category;
    });

    if (visibleProjects.length === 0) {
        projectsContainer.textContent = "No projects found. Try another category!";
        return;
    }

    renderProjects(visibleProjects.sort(compareProjects));
}

categoryFilter.addEventListener("change", updateProjects);
sortOrder.addEventListener("change", updateProjects);

// ---------- Visit timer ----------
const visitTimer = document.getElementById("visitTimer");
const visitStart = Date.now();

function updateVisitTimer() {
    const totalSeconds = Math.floor((Date.now() - visitStart) / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    // Leave the minutes out until there is at least one
    const time = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    visitTimer.textContent = `You have been here for ${time}.`;
}

// ---------- Start the page ----------
applyTheme();
updateProjects();
updateVisitTimer();
setInterval(updateVisitTimer, 1000);
