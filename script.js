/**
 * Mezban Data Configuration and UI Rendering
 * Dynamic and fully editable arrays for easy updates
 */

const mezbanData = {
    // Hotel Data Array
    hotels: [
        {
            id: 1,
            name: "Islamabad Serena Hotel",
            image: "https://images.unsplash.com/photo-1542314831-c6a4d14d8342?q=80&w=2070&auto=format&fit=crop",
            location: "G-5, Islamabad",
            price: "Rs. 65,000 / night",
            amenities: ["Free WiFi", "Swimming Pool", "Spa", "Breakfast Included"],
            type: "Luxury"
        },
        {
            id: 2,
            name: "Pearl Continental",
            image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop",
            location: "The Mall, Rawalpindi",
            price: "Rs. 45,000 / night",
            amenities: ["Gym", "Fine Dining", "Business Center", "Airport Transfer"],
            type: "Premium"
        },
        {
            id: 3,
            name: "Ramada by Wyndham",
            image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
            location: "Club Road, Islamabad",
            price: "Rs. 35,000 / night",
            amenities: ["Lake View", "Free Parking", "Dining", "Lounge"],
            type: "Deluxe"
        },
        {
            id: 4,
            name: "The Centaurus Suites",
            image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop",
            location: "F-8 / G-8, Islamabad",
            price: "Rs. 50,000 / night",
            amenities: ["Mall Access", "City View", "Kitchenette", "Premium Security"],
            type: "Suites"
        }
    ],

    // Tourist Spots Data Array
    touristSpots: [
        {
            id: 1,
            name: "Faisal Mosque",
            image: "https://images.unsplash.com/photo-1627883526544-24e5a9ee0792?q=80&w=2059&auto=format&fit=crop",
            location: "Sector E-8, Islamabad",
            description: "An architectural marvel nestled at the foothills of Margalla Hills. The largest mosque in Pakistan known for its beautiful contemporary design.",
            routes: ["Pick & Drop available", "Metro Bus Route: 15 mins", "Private Guide"],
            tips: "Dress modestly covering shoulders and knees. Best visited during sunset for spectacular photography."
        },
        {
            id: 2,
            name: "Daman-e-Koh",
            image: "https://images.unsplash.com/photo-1623861875149-fb1d6d3330cb?q=80&w=1964&auto=format&fit=crop",
            location: "Margalla Hills, Islamabad",
            description: "A breathtaking viewing point and hill top garden offering panoramic scenic views of the entire Islamabad city and Rawal Lake.",
            routes: ["Private Cab: Recommended", "Hiking trails from Marghzar Zoo"],
            tips: "Watch out for friendly but mischievous monkeys. Evening time offers an amazing view of the city lights."
        },
        {
            id: 3,
            name: "Rawal Lake",
            image: "https://images.unsplash.com/photo-1707920708688-2ffea63eb134?q=80&w=2070&auto=format&fit=crop",
            location: "Malpur Village, Islamabad",
            description: "An artificial reservoir providing water needs, nestled with beautiful parks perfectly suited for picnics, boating, and enjoying a relaxing evening.",
            routes: ["Accessible via Kashmir Highway", "Local Transport options"],
            tips: "Enjoy the motor boat rides and bird watching. Visit the adjacent Lake View Park for family activities."
        }
    ],

    // Night Stay Facilities Data Array
    facilities: [
        {
            icon: "fa-shield-halved",
            title: "24/7 Premium Security",
            description: "Your safety is our utmost priority. All our recommended stays feature round-the-clock trained security guards, comprehensive CCTV surveillance, and secure electronic access systems."
        },
        {
            icon: "fa-bed",
            title: "Ultimate Comfort",
            description: "Experience luxurious premium bedding, personal climate control, and soundproofing for an uninterrupted, peaceful night's rest to energize you for the next day."
        },
        {
            icon: "fa-utensils",
            title: "Late Night Dining",
            description: "Exclusive access to 24/7 room service and nearby premium culinary spots, ensuring you can enjoy a perfect meal ranging from local delicacies to international cuisine at any hour."
        },
        {
            icon: "fa-car",
            title: "Transport Assistance",
            description: "Forget the hassle of finding rides. We offer on-demand luxury car rentals and highly reliable, secure pick-and-drop services right at your doorstep."
        }
    ]
};

/**
 * Render functions to dynamically inject HTML
 */

// Function to render Premium Hotels
function renderHotels() {
    const container = document.getElementById('hotels-container');
    if (!container) return;
    
    container.innerHTML = ''; // clear existing

    mezbanData.hotels.forEach(hotel => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Map amenities to HTML tags
        const amenitiesHTML = hotel.amenities.map(amenity => 
            `<span class="amenity-tag"><i class="fas fa-check-circle" style="color: var(--primary); margin-right: 6px;"></i>${amenity}</span>`
        ).join('');

        card.innerHTML = `
            <div class="card-img">
                <div class="card-price-tag">${hotel.price}</div>
                <img src="${hotel.image}" loading="lazy" alt="${hotel.name} Image">
            </div>
            <div class="card-content">
                <h3 class="card-title">${hotel.name}</h3>
                <div class="card-location"><i class="fas fa-map-marker-alt"></i> ${hotel.location} • ${hotel.type}</div>
                <div class="card-amenities">
                    ${amenitiesHTML}
                </div>
                <button class="btn-primary" style="width: 100%; margin-top: auto;">Book Now</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Function to render Tourist Guidance & Routes
function renderTouristSpots() {
    const container = document.getElementById('spots-container');
    if (!container) return;
    
    container.innerHTML = ''; // clear existing

    mezbanData.touristSpots.forEach(spot => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Map routes to HTML tags
        const routesHTML = spot.routes.map(route => 
            `<span class="route-tag"><i class="fas fa-route" style="color: var(--primary); margin-right: 6px;"></i>${route}</span>`
        ).join('');

        card.innerHTML = `
            <div class="card-img">
                <img src="${spot.image}" loading="lazy" alt="${spot.name} Image">
            </div>
            <div class="card-content">
                <h3 class="card-title">${spot.name}</h3>
                <div class="card-location"><i class="fas fa-map-marker-alt"></i> ${spot.location}</div>
                <p style="color: #cbd5e1; font-size: 0.95rem; margin-bottom: 20px; line-height: 1.6;">${spot.description}</p>
                <div class="card-route-info">
                    ${routesHTML}
                </div>
                <div class="travel-tip">
                    <strong><i class="fas fa-lightbulb" style="color: var(--primary); margin-right: 5px;"></i> Travel Tip:</strong> ${spot.tips}
                </div>
                <button class="btn-primary" style="width: 100%; background: rgba(212, 175, 55, 0.1); border: 1px solid var(--primary); color: #fff; margin-top: auto;">Request Guide & Transport</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Function to render Night Stay Facilities
function renderFacilities() {
    const container = document.getElementById('facilities-container');
    if (!container) return;
    
    container.innerHTML = ''; // clear existing

    mezbanData.facilities.forEach(facility => {
        const card = document.createElement('div');
        card.className = 'facility-card';
        
        card.innerHTML = `
            <i class="fas ${facility.icon} facility-icon"></i>
            <h3 class="facility-title">${facility.title}</h3>
            <p class="facility-desc">${facility.description}</p>
        `;
        container.appendChild(card);
    });
}

/**
 * UI Interactions
 */

// Navbar dynamic glassmorphism effect on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(11, 17, 32, 0.9)';
        navbar.style.backdropFilter = 'blur(25px)';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.6)';
        navbar.style.padding = '15px 8%';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.4)';
        navbar.style.backdropFilter = 'blur(16px)';
        navbar.style.boxShadow = 'none';
        navbar.style.padding = '20px 8%';
    }
});

// Mobile menu toggle feature (Placeholder for actual UI slide)
document.querySelector('.mobile-menu-btn').addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(11, 17, 32, 0.95)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        navLinks.style.textAlign = 'center';
    }
});

// Initialize rendering when DOM is securely loaded
document.addEventListener('DOMContentLoaded', () => {
    renderHotels();
    renderTouristSpots();
    renderFacilities();
});
