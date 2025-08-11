// Import the product data from our separate data file
import { productData } from './data.js';

// Function to create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    // Added 'product-card' class to work with CSS for uniform height
    card.className = 'bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden product-card flex flex-col justify-between';

    card.innerHTML = `
        <!-- Image with fixed height and object-contain to ensure the full image is visible -->
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-contain p-4 product-image">
        <!-- Product info container with 'flex-grow: 1' to push the button down -->
        <div class="p-4 product-info flex flex-col flex-grow">
            <!-- Title with line-clamp to handle different lengths gracefully -->
            <h4 class="font-semibold text-lg text-gray-900 line-clamp-2">${product.name}</h4>
            <p class="text-gray-500 text-sm mt-1 mb-2">₹${product.price}</p>
        </div>
        <a href="${product.link}" class="block w-full text-center bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300">
            Buy Now
        </a>
    `;
    return card;
}

// Function to render products in a grid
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

// Search functionality
const searchInput = document.getElementById('search-input');
const searchResultsSection = document.getElementById('search-results');
const resultsContainer = document.getElementById('results-container');
const noResultsMessage = document.getElementById('no-results-message');
const mainSections = document.querySelectorAll('main > section:not(#search-results)');

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm === '') {
        searchResultsSection.classList.add('hidden');
        mainSections.forEach(section => section.classList.remove('hidden'));
        return;
    }

    const allProducts = Object.values(productData).flat();
    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    resultsContainer.innerHTML = '';
    if (filteredProducts.length > 0) {
        mainSections.forEach(section => section.classList.add('hidden'));
        searchResultsSection.classList.remove('hidden');
        noResultsMessage.classList.add('hidden');
        filteredProducts.forEach(product => {
            resultsContainer.appendChild(createProductCard(product));
        });
    } else {
        mainSections.forEach(section => section.classList.add('hidden'));
        searchResultsSection.classList.remove('hidden');
        noResultsMessage.classList.remove('hidden');
    }
}

// Event listener for dynamic filtering as the user types
searchInput.addEventListener('input', performSearch);

// Event listener for hitting Enter to scroll
searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        performSearch();
        searchResultsSection.scrollIntoView({ behavior: 'smooth' });
    }
});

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

    // Render all the product grids on page load
    renderGrid(productData.featured.slice(0, 4), 'featured-grid');
    renderGrid(productData.books.slice(0, 4), 'books-grid');
    renderGrid(productData.electronics.slice(0, 4), 'electronics-grid');
    renderGrid(productData.stationery.slice(0, 4), 'stationery-grid');
    renderGrid(productData.fitness.slice(0, 4), 'fitness-grid');
});
