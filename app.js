const button = document.getElementById("fetchBtn");
const output = document.getElementById("output");
const citySelect = document.getElementById("city");

button.addEventListener("click", async function () {
    const coordinates = citySelect.value.split(",");
    const latitude = coordinates[0];
    const longitude = coordinates[1];

    output.textContent = "Loading weather...";

    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast-invalid?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m`
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();
        const weather = data.current;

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
        output.textContent = "Error fetching weather: " + error.message;
    }
});