
const citySelect = document.getElementById("city");
const fetchBtn = document.getElementById("fetchBtn");
const output = document.getElementById("output");

async function fetchWeather() {
    try {
        output.textContent = "Loading weather data...";

        const coordinates = citySelect.value.split(",");
        const latitude = coordinates[0];
        const longitude = coordinates[1];

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        const weather = data.current;

feat: update weather integration.
// Feature branch: weather API integration and error handling


// Weather API integration feature branch
        output.innerHTML = `
            <h2>Current Weather</h2>
            <p>Temperature: ${weather.temperature_2m} °C</p>
            <p>Feels Like: ${weather.apparent_temperature} °C</p>
            <p>Humidity: ${weather.relative_humidity_2m}%</p>
            <p>Precipitation: ${weather.precipitation} mm</p>
            <p>Wind Speed: ${weather.wind_speed_10m} km/h</p>
            <p>Weather Code: ${weather.weather_code}</p>
        `;
    } catch (error) {
        output.textContent = `Error fetching weather: ${error.message}`;
        console.error(error);
    }
}

fetchBtn.addEventListener("click", fetchWeather);

