// CAMPUSCONNECT - EVENT DATA & STORAGE SYNC
const defaultEvents = [
    {
        id: 1,
        title: "PCB Designing Workshop",
        category: "Workshop",
        college: "Kongu Engineering College",
        date: "December 15, 2026",
        price: "₹200",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
    },
    {
        id: 2,
        title: "National Level Hackathon",
        category: "Hackathon",
        college: "Engineering Innovation Hub",
        date: "December 20, 2026",
        price: "Free",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=700"
    },
    {
        id: 3,
        title: "Robotics & IoT Expo",
        category: "Technical",
        college: "Technology Institute",
        date: "December 22, 2026",
        price: "₹150",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700"
    },
    {
        id: 4,
        title: "Web Development Bootcamp",
        category: "Workshop",
        college: "Digital Learning Center",
        date: "December 25, 2026",
        price: "Free",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
    },
    {
        id: 5,
        title: "Technical Symposium",
        category: "Technical",
        college: "Campus Technology College",
        date: "December 28, 2026",
        price: "₹250",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700"
    },
    {
        id: 6,
        title: "College Cultural Fest",
        category: "Cultural",
        college: "Arts & Science College",
        date: "December 30, 2026",
        price: "Free",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700"
    }
];

function getAllEvents() {
    const stored = localStorage.getItem("cc_events");
    return stored ? JSON.parse(stored) : defaultEvents;
}

const events = getAllEvents();
