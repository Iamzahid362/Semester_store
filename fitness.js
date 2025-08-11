import { productData } from './data.js';

/**
 * Creates an HTML element for a single product card with improved alignment.
 */
function createProductCard(product) {
    const card = document.createElement('div');
    // Added 'product-card' class to work with CSS for uniform height
    card.className = 'bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden product-card';
    
    card.innerHTML = `
        <!-- Image with fixed height and object-contain to ensure the full image is visible -->
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-contain p-4 product-image">
        <!-- Product info container with 'flex-grow: 1' to push the button down -->
        <div class="p-4 product-info">
            <!-- Title with line-clamp to handle different lengths gracefully -->
            <h4 class="font-semibold text-lg text-gray-900 line-clamp-2">${product.name}</h4>
            <p class="text-gray-500 text-sm mt-1 mb-2">₹${product.price}</p>
        </div>
        <a href="${product.link}" target="_blank" class="block w-full text-center bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300">
            Buy Now
        </a>
    `;
    return card;
}

/**
 * Renders a grid of product cards into a specified container.
 */
function renderGrid(data, containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = '';
        data.forEach(product => {
            const card = createProductCard(product);
            container.appendChild(card);
        });
    }
}

/**
 * Initializes search functionality for the fitness page.
 */
function initializePageSearch() {
    const searchInput = document.getElementById('search-input');
    const fitnessSection = document.getElementById('fitness-section');
    const searchResultsSection = document.getElementById('search-results');
    const resultsContainer = document.getElementById('results-container');
    const noResultsMessage = document.getElementById('no-results-message');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();

        if (searchTerm === '') {
            // If search is cleared, show the original fitness grid and hide search results
            fitnessSection.classList.remove('hidden');
            searchResultsSection.classList.add('hidden');
            return;
        }

        const filteredProducts = productData.fitness.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );

        // Hide the original fitness grid and show the search results section
        fitnessSection.classList.add('hidden');
        searchResultsSection.classList.remove('hidden');

        if (filteredProducts.length > 0) {
            noResultsMessage.classList.add('hidden');
            renderGrid(filteredProducts, 'results-container');
        } else {
            resultsContainer.innerHTML = '';
            noResultsMessage.classList.remove('hidden');
        }
    });
}

/**
 * Initializes the toggle functionality for the mobile navigation menu.
 */
function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mainNav = document.getElementById('main-nav');

    if (mobileMenuButton && mainNav) {
        mobileMenuButton.addEventListener('click', () => {
            mainNav.classList.toggle('hidden');
        });
    }
}

// Main execution block when the page has loaded
document.addEventListener('DOMContentLoaded', () => {
    // Set up the responsive mobile menu
    initializeMobileMenu();
    
    // Display all fitness initially
    renderGrid(productData.fitness, 'fitness-grid');
    
    // Activate the search functionality for the page
    initializePageSearch();
});
