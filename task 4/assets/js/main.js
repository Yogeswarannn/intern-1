document.addEventListener('DOMContentLoaded', () => {
    // --- IMPORTANT ---
    // REPLACE 'YOUR_API_KEY' WITH YOUR ACTUAL API KEY FROM A WEATHER PROVIDER
    const apiKey = 'YOUR_API_KEY';
    const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

    const searchForm = document.getElementById('search-form');
    const cityInput = document.getElementById('city-input');
    const weatherDisplay = document.getElementById('weather-display');
    const errorDisplay = document.getElementById('error-display');

    searchForm.addEventListener('submit', e => {
        e.preventDefault();
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    });

    async function fetchWeather(city) {
        // Hide previous results and errors
        weatherDisplay.classList.add('hidden');
        errorDisplay.classList.add('hidden');

        // Check for API key
        if (apiKey === 'YOUR_API_KEY') {
            displayError('Please replace "YOUR_API_KEY" with a valid API key in main.js.');
            return;
        }

        const url = `${apiUrl}?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`City not found or API error (${response.status})`);
            }
            const data = await response.json();
            displayWeather(data);
        } catch (error) {
            displayError(error.message);
        }
    }

    function displayWeather(data) {
        const { name, main, wind, weather } = data;

        document.getElementById('city-name').textContent = name;
        document.getElementById('temperature').textContent = `Temperature: ${main.temp}°C`;
        document.getElementById('humidity').textContent = `Humidity: ${main.humidity}%`;
        document.getElementById('wind-speed').textContent = `Wind Speed: ${wind.speed} m/s`;
        document.getElementById('conditions').textContent = `Conditions: ${weather[0].description}`;

        weatherDisplay.classList.remove('hidden');
    }

    function displayError(message) {
        document.getElementById('error-message').textContent = message;
        errorDisplay.classList.remove('hidden');
    }
});
