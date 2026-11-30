
// CAMPUSCONNECT - MAIN APPLICATION

const eventsGrid = document.getElementById("eventsGrid");
const eventSearch = document.getElementById("eventSearch");
const noEvents = document.getElementById("noEvents");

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
                <img src="${event.image}"
                     alt="${event.title}"
                     loading="lazy">

                <span class="event-badge">
                    ${event.category}
                </span>
            </div>

            <div class="event-info">

                <span class="event-date">
                    📅 ${event.date}
                </span>

                <h3>${event.title}</h3>

                <p class="event-college">
                    📍 ${event.college}
                </p>

                <div class="event-bottom">

                    <span class="event-price">
                        ${event.price}
                    </span>

                    <a href="#"
                       class="event-link"
                       data-event-id="${event.id}">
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

    const filteredEvents = events.filter(event => {

        const matchesSearch =
            event.title.toLowerCase().includes(searchText) ||
            event.college.toLowerCase().includes(searchText) ||
            event.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayEvents(filteredEvents);

}


// CATEGORY BUTTONS

document.querySelectorAll(".category-card")
    .forEach(button => {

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


// INITIALIZE

displayEvents(events);
