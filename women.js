import { productData } from './data.js';

/**
 * Creates an HTML element for a single product card with improved alignment.
 */
function createProductCard(product) {
    const card = document.createElement('div');
    // Use flexbox to ensure consistent card height and alignment
    card.className = 'bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col';
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-contain p-4">
        <!-- This wrapper div will grow to fill available space, pushing the button down -->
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
 * Initializes search functionality for the women's clothes page.
 */
function initializePageSearch() {
    const searchInput = document.getElementById('search-input');
    const womenSection = document.getElementById('women-section');
    const searchResultsSection = document.getElementById('search-results');
    const resultsContainer = document.getElementById('results-container');
    const noResultsMessage = document.getElementById('no-results-message');

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();

        if (searchTerm === '') {
            womenSection.classList.remove('hidden');
            searchResultsSection.classList.add('hidden');
            return;
        }

        const filteredProducts = productData.women.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );

        womenSection.classList.add('hidden');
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
    initializeMobileMenu();
    renderGrid(productData.women, 'women-grid');
    initializePageSearch();
});
