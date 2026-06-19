# Real-Time Weather Dashboard

A beautiful, responsive Real-Time Weather Dashboard built with HTML5, CSS3, and Vanilla JavaScript. 
Features include real-time fetching from OpenWeatherMap API, local storage for recent searches and theme preferences, dark mode, and a dynamic real-time clock.

## Features
- Real-time weather data (temperature, condition, humidity, wind speed)
- Search by city name
- Recent search history (saves last 5 searches using Local Storage)
- Dark Mode / Light Mode toggle
- Live ticking clock
- Modern UI with glassmorphism effects and responsive design

## Setup Instructions

1. **Get an API Key**
   - Go to [OpenWeatherMap](https://home.openweathermap.org/users/sign_up) and sign up for a free account.
   - Generate a free API key from your dashboard.

2. **Add API Key to Project**
   - Open `script.js`.
   - On line 3, replace `'YOUR_API_KEY_HERE'` with your actual OpenWeatherMap API key:
     ```javascript
     const API_KEY = 'your_actual_api_key_here';
     ```

3. **Run the Application**
   - Simply open `index.html` in your web browser. 
   - Alternatively, you can use a local development server like Live Server in VS Code.

## Technologies Used
- HTML5
- CSS3 (Custom Properties, Flexbox, Animations)
- Vanilla JavaScript (Fetch API, Local Storage, ES6+)
