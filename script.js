// Data for the 14 Fixers (Remains the same)
const fixerData = [
    { name: "John 'The Plunger' Doe", specialization: "Plumbing", address: "123 Water St, Cityville", rating: 4.8 },
    { name: "Sarah 'Sparky' Miller", specialization: "Electrical", address: "456 Volt Ave, Electron Town", rating: 4.9 },
    { name: "Mike 'The Frame' Johnson", specialization: "Carpentry", address: "789 Wood Ln, Hammerburg", rating: 4.5 },
    { name: "Anna 'Code' Li", specialization: "IT Support", address: "101 Binary Rd, Silicon Valley", rating: 5.0 },
    { name: "David 'HVAC-Man' Brown", specialization: "HVAC/AC Repair", address: "202 Cold Pkwy, Climate City", rating: 4.7 },
    { name: "Lisa 'The Auto' Garcia", specialization: "Mechanics", address: "303 Wrench St, Gear Town", rating: 4.4 },
    { name: "Chris 'The Tile' Wilson", specialization: "Flooring/Tiling", address: "404 Grout Blvd, Tileland", rating: 4.6 },
    { name: "Maria 'The Clean' Lopez", specialization: "Deep Cleaning", address: "505 Scrub Way, Shine City", rating: 4.9 },
    { name: "Kevin 'The Roof' Chen", specialization: "Roofing", address: "606 Peak Dr, Summit View", rating: 4.3 },
    { name: "Emily 'The Brush' Davis", specialization: "Painting", address: "707 Hue Cir, Color County", rating: 4.8 },
    { name: "Robert 'Appliance' King", specialization: "Appliance Repair", address: "808 Fridge Ln, Whitegoods", rating: 4.7 },
    { name: "Jessica 'Garden' Hall", specialization: "Landscaping", address: "909 Green Belt, Flora Town", rating: 4.5 },
    { name: "Tom 'The Lock' Adams", specialization: "Locksmith", address: "111 Key Ave, Security Heights", rating: 5.0 },
    { name: "Nicole 'The Mesh' Scott", specialization: "Networking", address: "222 Router Pl, Connect City", rating: 4.6 }
];

const container = document.getElementById('fixer-cards-container');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('fixerSearchInput');


// Helper function to get the appropriate icon (copied from previous)
function getIconClass(specialization) {
    switch(specialization.split('/')[0].trim()) {
        case 'Plumbing': return 'fas fa-faucet';
        case 'Electrical': return 'fas fa-bolt';
        case 'Carpentry': return 'fas fa-hammer';
        case 'IT Support': return 'fas fa-laptop-code';
        case 'HVAC': return 'fas fa-snowflake';
        case 'Mechanics': return 'fas fa-car-side';
        case 'Flooring': return 'fas fa-tile';
        case 'Deep Cleaning': return 'fas fa-broom';
        case 'Roofing': return 'fas fa-house-chimney';
        case 'Painting': return 'fas fa-paint-roller';
        case 'Appliance Repair': return 'fas fa-lightbulb';
        case 'Landscaping': return 'fas fa-tree';
        case 'Locksmith': return 'fas fa-key';
        case 'Networking': return 'fas fa-server';
        default: return 'fas fa-tools';
    }
}

// Function to generate the HTML for a single fixer card (copied from previous)
function createFixerCard(fixer) {
    const iconClass = getIconClass(fixer.specialization);
    
    return `
        <div class="col">
            <div class="card fixer-card h-100 shadow-sm">
                <div class="card-header-custom">
                    ${fixer.specialization} <span class="badge bg-success float-end"><i class="fas fa-star"></i> ${fixer.rating}</span>
                </div>
                <div class="card-body">
                    <h5 class="card-title fw-bold text-primary">${fixer.name}</h5>
                    <p class="card-text text-muted">
                        <i class="${iconClass} me-2"></i> Specialized Service
                    </p>
                    <hr>
                    <p class="card-text">
                        <i class="fas fa-map-marker-alt me-2"></i> **Address:** ${fixer.address}
                    </p>
                    <a href="#" class="btn btn-primary btn-sm mt-2 w-100">Contact Now</a>
                </div>
            </div>
        </div>
    `;
}

// --- NEW/UPDATED CORE FUNCTIONALITY ---

/**
 * Renders the fixer cards based on the provided array of data.
 * @param {Array} dataToRender - The array of fixer objects to display.
 */
function renderCards(dataToRender) {
    container.innerHTML = ''; // Clear existing cards
    
    if (dataToRender.length === 0) {
        // Display a message if no fixers are found
        container.innerHTML = `
            <div class="col-12 text-center my-5">
                <i class="fas fa-exclamation-circle text-warning fa-3x mb-3"></i>
                <h3 class="text-muted">No fixers found matching your search criteria.</h3>
                <p>Try searching for a different specialization or name.</p>
            </div>
        `;
        return;
    }

    // Populate the container with new cards
    dataToRender.forEach(fixer => {
        container.innerHTML += createFixerCard(fixer);
    });
}

// Event listener for the search form submission
searchForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing on form submit
    
    // Get and sanitize the search term
    const searchTerm = searchInput.value.toLowerCase().trim();

    // Filter the original data
    const filteredFixers = fixerData.filter(fixer => {
        // Combine all searchable fields into a single string for easy searching
        const searchableText = `${fixer.name} ${fixer.specialization} ${fixer.address}`.toLowerCase();
        
        // Return true if the search term is found anywhere in the searchable text
        return searchableText.includes(searchTerm);
    });

    // Render the filtered results
    renderCards(filteredFixers);
});


// Initial call to render all cards when the page loads
document.addEventListener('DOMContentLoaded', () => {
    renderCards(fixerData);
});