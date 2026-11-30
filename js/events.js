// CAMPUSCONNECT - GOOGLE SHEETS API & CAPITAL KEYS DATA
const API_URL = "https://script.google.com/macros/s/AKfycbwiOlTiz-4QhXeb0wOEln2oXESQ4ELCAsruedxhuHMmEJ9f6VeDdez-q2mdbVIygxI3/exec";

const defaultEvents = [
    {
        id: 1,
        Title: "PCB Designing Workshop",
        Category: "Workshop",
        College: "Kongu Engineering College",
        Date: "December 15, 2026",
        Price: "₹200",
        Image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
    },
    {
        id: 2,
        Title: "National Level Hackathon",
        Category: "Hackathon",
        College: "Engineering Innovation Hub",
        Date: "December 20, 2026",
        Price: "Free",
        Image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=700"
    },
    {
        id: 3,
        Title: "Robotics & IoT Expo",
        Category: "Technical",
        College: "Technology Institute",
        Date: "December 22, 2026",
        Price: "₹150",
        Image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700"
    },
    {
        id: 4,
        Title: "Web Development Bootcamp",
        Category: "Workshop",
        College: "Digital Learning Center",
        Date: "December 25, 2026",
        Price: "Free",
        Image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
    },
    {
        id: 5,
        Title: "Technical Symposium",
        Category: "Technical",
        College: "Campus Technology College",
        Date: "December 28, 2026",
        Price: "₹250",
        Image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700"
    },
    {
        id: 6,
        Title: "College Cultural Fest",
        Category: "Cultural",
        College: "Arts & Science College",
        Date: "December 30, 2026",
        Price: "Free",
        Image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700"
    }
];

async function fetchLiveEvents() {
    if (!API_URL || API_URL.includes("YOUR_GOOGLE_APPS_SCRIPT")) {
        return defaultEvents;
    }
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        return Array.isArray(data) && data.length > 0 ? data : defaultEvents;
    } catch (err) {
        console.error("Failed to fetch events:", err);
        return defaultEvents;
    }
}
