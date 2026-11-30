// CAMPUSCONNECT - MAIN APPLICATION (GOOGLE SHEETS LIVE SYNC)

const eventsGrid = document.getElementById("eventsGrid");
const eventSearch = document.getElementById("eventSearch");
const noEvents = document.getElementById("noEvents");

let allEvents = [];
let selectedCategory = "All";

// DISPLAY EVENTS
function displayEvents(data) {
    eventsGrid.innerHTML = "";

    if (data.length === 0) {
        noEvents.hidden = false;
        return;
    }

    noEvents.hidden = true;

    data.forEach(event => {
        const card = document.createElement("article");
        card.className = "event-card";

        card.innerHTML = `
            <div class="event-image">
                <img src="${event.Image}"
                     alt="${event.Title}"
                     loading="lazy">

                <span class="event-badge">
                    ${event.Category}
                </span>
            </div>

            <div class="event-info">
                <span class="event-date">
                    📅 ${event.Date}
                </span>

                <h3>${event.Title}</h3>

                <p class="event-college">
                    📍 ${event.College}
                </p>

                <div class="event-bottom">
                    <span class="event-price">
                        ${event.Price}
                    </span>

                    <a href="event-details.html?id=${event.id}" class="event-link">
                        View Details →
                    </a>
                </div>
            </div>
        `;

        eventsGrid.appendChild(card);
    });
}

// SEARCH AND FILTER
function filterEvents() {
    const searchText = eventSearch.value
        .toLowerCase()
        .trim();

    const filteredEvents = allEvents.filter(event => {
        const matchesSearch =
            String(event.Title).toLowerCase().includes(searchText) ||
            String(event.College).toLowerCase().includes(searchText) ||
            String(event.Category).toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            event.Category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filteredEvents);
}

// CATEGORY BUTTONS
document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-card")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        filterEvents();
    });
});

// SEARCH INPUT
eventSearch.addEventListener("input", filterEvents);

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// INITIALIZE LIVE DATA FROM GOOGLE SHEETS
async function initHome() {
    eventsGrid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; color:#788398;'>Loading events...</p>";
    allEvents = await fetchLiveEvents();
    displayEvents(allEvents);
}

initHome();
