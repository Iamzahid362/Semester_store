import { productData } from './data.js';

/**
 * Creates an HTML element for a single product card with improved alignment.
 */
function createProductCard(product) {
    const card = document.createElement('div');
    // Added 'flex flex-col' to make the card a flex container
    card.className = 'bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-contain p-4">
        <!-- Added a wrapper div with 'flex-grow' to push the button to the bottom -->
        <div class="p-4 flex flex-col flex-grow">
            <div class="flex-grow">
                <h4 class="font-semibold text-lg text-gray-900">${product.name}</h4>
                <p class="text-gray-500 text-sm mt-1 mb-2">${product.price}</p>
            </div>
            <a href="${product.link}" target="_blank" class="block w-full text-center bg-blue-500 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 mt-4">
                Buy Now
            </a>
        </div>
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
 * Initializes search functionality for the electronics page.
 */
function initializePageSearch() {
    const searchInput = document.getElementById('search-input');
    const electronicsSection = document.getElementById('electronics-section');
    const searchResultsSection = document.getElementById('search-results');
    const resultsContainer = document.getElementById('results-container');
    const noResultsMessage = document.getElementById('no-results-message');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();

        if (searchTerm === '') {
            // If search is cleared, show the original electronics grid and hide search results
            electronicsSection.classList.remove('hidden');
            searchResultsSection.classList.add('hidden');
            return;
        }

        const filteredelectronics = productData.electronics.filter(book => 
            book.name.toLowerCase().includes(searchTerm)
        );

        // Hide the original electronics grid and show the search results section
        electronicsSection.classList.add('hidden');
        searchResultsSection.classList.remove('hidden');

        if (filteredelectronics.length > 0) {
            noResultsMessage.classList.add('hidden');
            renderGrid(filteredelectronics, 'results-container');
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
    
    // Display all electronics initially
    renderGrid(productData.electronics, 'electronics-grid');
    
    // Activate the search functionality for the page
    initializePageSearch();
});
