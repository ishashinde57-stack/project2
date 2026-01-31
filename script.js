// ===========================================
// API Configuration
// ===========================================

// Replace with your actual OpenWeatherMap API key
const OPENWEATHER_API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Local storage key for recent searches
const RECENT_SEARCHES_KEY = 'weatherRecentSearches';
const MAX_RECENT_SEARCHES = 5;

// ===========================================
// DOM Elements
// ===========================================

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const weatherDisplay = document.getElementById('weatherDisplay');
const loadingSpinner = document.getElementById('loadingSpinner');
const recentSearchesContainer = document.getElementById('recentSearches');
const searchesList = document.getElementById('searchesList');

// Weather display elements
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const description = document.getElementById('description');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');

// Global variable to store map instance
let map;

// ===========================================
// Event Listeners
// ===========================================

// Search button click event
searchBtn.addEventListener('click', handleSearch);

// Enter key press in input field
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Load recent searches when page loads
document.addEventListener('DOMContentLoaded', () => {
    displayRecentSearches();
});

// ===========================================
// Main Search Handler
// ===========================================

/**
 * Handles the search action when user clicks search or presses Enter
 */
function handleSearch() {
    const city = cityInput.value.trim();
    
    // Validate input
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    // Fetch weather data
    fetchWeatherData(city);
}

// ===========================================
// API Functions
// ===========================================

/**
 * Fetches weather data from OpenWeatherMap API
 * @param {string} city - Name of the city to fetch weather for
 */
async function fetchWeatherData(city) {
    // Show loading spinner and hide previous content
    showLoading();
    hideError();
    hideWeatherDisplay();
    
    try {
        // Build API URL with city name and API key
        const url = `${OPENWEATHER_BASE_URL}?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_API_KEY}&units=metric`;
        
        // Make API request
        const response = await fetch(url);
        
        // Check if request was successful
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again later.');
            }
        }
        
        // Parse JSON response
        const data = await response.json();
        
        // Display weather data
        displayWeatherData(data);
        
        // Save to recent searches
        saveRecentSearch(city);
        
        // Initialize Google Map if available
        if (typeof google !== 'undefined') {
            initMap(data.coord.lat, data.coord.lon);
        }
        
    } catch (error) {
        // Show error message to user
        showError(error.message);
    } finally {
        // Hide loading spinner
        hideLoading();
    }
}

// ===========================================
// Display Functions
// ===========================================

/**
 * Displays weather data on the page
 * @param {object} data - Weather data from API
 */
function displayWeatherData(data) {
    // Update city name with country code
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    
    // Update weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;
    
    // Update temperature (rounded to 1 decimal)
    temperature.textContent = `${Math.round(data.main.temp * 10) / 10}°C`;
    
    // Update feels like temperature
    feelsLike.textContent = `${Math.round(data.main.feels_like * 10) / 10}°C`;
    
    // Update humidity
    humidity.textContent = `${data.main.humidity}%`;
    
    // Update weather description (capitalize first letter)
    description.textContent = capitalizeFirstLetter(data.weather[0].description);
    
    // Update wind speed (convert m/s to km/h)
    const windKmh = Math.round(data.wind.speed * 3.6 * 10) / 10;
    windSpeed.textContent = `${windKmh} km/h`;
    
    // Update pressure
    pressure.textContent = `${data.main.pressure} hPa`;
    
    // Show weather display
    showWeatherDisplay();
}

/**
 * Shows the weather display section
 */
function showWeatherDisplay() {
    weatherDisplay.classList.remove('hidden');
}

/**
 * Hides the weather display section
 */
function hideWeatherDisplay() {
    weatherDisplay.classList.add('hidden');
}

/**
 * Shows loading spinner
 */
function showLoading() {
    loadingSpinner.classList.remove('hidden');
}

/**
 * Hides loading spinner
 */
function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

/**
 * Shows error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Hides error message
 */
function hideError() {
    errorMessage.classList.remove('show');
}

// ===========================================
// Google Maps Integration
// ===========================================

/**
 * Initializes Google Map with city coordinates
 * This function is called by the Google Maps API callback
 */
function initMap(lat = 0, lon = 0) {
    // Check if Google Maps is available
    if (typeof google === 'undefined') {
        console.log('Google Maps API not loaded');
        return;
    }
    
    const location = { lat: lat, lng: lon };
    
    // Create map centered on the city
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 10,
        center: location,
        mapTypeControl: true,
        streetViewControl: false,
    });
    
    // Add marker for the city
    new google.maps.Marker({
        position: location,
        map: map,
        title: 'City Location'
    });
}

// ===========================================
// Local Storage Functions
// ===========================================

/**
 * Saves a city to recent searches in local storage
 * @param {string} city - City name to save
 */
function saveRecentSearch(city) {
    // Get existing searches from local storage
    let searches = getRecentSearches();
    
    // Remove city if it already exists (to avoid duplicates)
    searches = searches.filter(item => item.toLowerCase() !== city.toLowerCase());
    
    // Add city to the beginning of the array
    searches.unshift(city);
    
    // Keep only the most recent searches (limit to MAX_RECENT_SEARCHES)
    searches = searches.slice(0, MAX_RECENT_SEARCHES);
    
    // Save back to local storage
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(searches));
    
    // Update display
    displayRecentSearches();
}

/**
 * Gets recent searches from local storage
 * @returns {Array} Array of recent city searches
 */
function getRecentSearches() {
    const searches = localStorage.getItem(RECENT_SEARCHES_KEY);
    return searches ? JSON.parse(searches) : [];
}

/**
 * Displays recent searches on the page
 */
function displayRecentSearches() {
    const searches = getRecentSearches();
    
    // Hide section if no searches
    if (searches.length === 0) {
        recentSearchesContainer.classList.add('hidden');
        return;
    }
    
    // Show section
    recentSearchesContainer.classList.remove('hidden');
    
    // Clear existing tags
    searchesList.innerHTML = '';
    
    // Create clickable tags for each search
    searches.forEach(city => {
        const tag = document.createElement('span');
        tag.className = 'search-tag';
        tag.textContent = city;
        
        // Add click event to search for this city
        tag.addEventListener('click', () => {
            cityInput.value = city;
            handleSearch();
        });
        
        searchesList.appendChild(tag);
    });
}

// ===========================================
// Utility Functions
// ===========================================

/**
 * Capitalizes the first letter of a string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
