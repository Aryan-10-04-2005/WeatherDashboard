// Replace with your actual OpenWeatherMap API key
// Get one free at https://home.openweathermap.org/users/sign_up
const API_KEY = 'YOUR_API_KEY_HERE'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const errorMessage = document.getElementById('error-message');
const loadingContainer = document.getElementById('loading');
const weatherCard = document.getElementById('weather-card');
const historyList = document.getElementById('history-list');

// Weather Data Elements
const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('weather-description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');

// Theme & Time Elements
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const datetimeEl = document.getElementById('datetime');

// State
let searchHistory = JSON.parse(localStorage.getItem('weatherHistory')) || [];

// Initialize App
function init() {
    initTheme();
    updateClock();
    setInterval(updateClock, 1000);
    renderHistory();
    
    // Load last searched city if available
    if (searchHistory.length > 0) {
        fetchWeather(searchHistory[0]);
    }
}

// Fetch Weather Data
async function fetchWeather(city) {
    if (!city) return;
    
    // Show Loading
    weatherCard.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loadingContainer.classList.remove('hidden');

    try {
        if(API_KEY === 'YOUR_API_KEY_HERE') {
            throw new Error("Please replace 'YOUR_API_KEY_HERE' in script.js with your actual OpenWeatherMap API key.");
        }

        const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            } else if (response.status === 401) {
                throw new Error('Invalid API Key. Please check your OpenWeatherMap API key.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again later.');
            }
        }

        const data = await response.json();
        updateUI(data);
        saveToHistory(data.name);

    } catch (error) {
        showError(error.message);
    } finally {
        loadingContainer.classList.add('hidden');
    }
}

// Update UI with Weather Data
function updateUI(data) {
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    temperatureEl.textContent = Math.round(data.main.temp);
    descriptionEl.textContent = data.weather[0].description;
    humidityEl.textContent = `${data.main.humidity}%`;
    windSpeedEl.textContent = `${data.wind.speed} m/s`;
    
    // Use OpenWeatherMap icons
    const iconCode = data.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    weatherIconEl.alt = data.weather[0].description;

    weatherCard.classList.remove('hidden');
}

// Show Error Message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherCard.classList.add('hidden');
}

// Save to Local Storage History
function saveToHistory(city) {
    // Remove if already exists to move it to the top
    searchHistory = searchHistory.filter(item => item.toLowerCase() !== city.toLowerCase());
    
    // Add to beginning
    searchHistory.unshift(city);
    
    // Keep only last 5
    if (searchHistory.length > 5) {
        searchHistory.pop();
    }
    
    localStorage.setItem('weatherHistory', JSON.stringify(searchHistory));
    renderHistory();
}

// Render History List
function renderHistory() {
    historyList.innerHTML = '';
    
    if (searchHistory.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No recent searches';
        li.style.color = 'var(--text-secondary)';
        li.style.fontSize = '0.85rem';
        historyList.appendChild(li);
        return;
    }

    searchHistory.forEach(city => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.textContent = city;
        li.addEventListener('click', () => {
            cityInput.value = city;
            fetchWeather(city);
        });
        historyList.appendChild(li);
    });
}

// Theme Handling
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        moonIcon.classList.add('hidden');
        sunIcon.classList.remove('hidden');
    }
}

function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        moonIcon.classList.add('hidden');
        sunIcon.classList.remove('hidden');
    }
}

// Live Clock
function updateClock() {
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    datetimeEl.textContent = now.toLocaleDateString('en-US', options);
}

// Event Listeners
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
        cityInput.value = ''; // clear input
    }
});

themeToggleBtn.addEventListener('click', toggleTheme);

// Boot
init();
