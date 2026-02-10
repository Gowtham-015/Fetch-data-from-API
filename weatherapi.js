function getWeatherText(code) {
    const weatherMap = {
        0: "Clear Sky ☀️",
        1: "Mainly Clear",
        2: "Partly Cloudy ⛅",
        3: "Overcast ☁️",
        45: "Fog 🌫️",
        48: "Rime Fog",
        51: "Light Drizzle",
        61: "Light Rain 🌧️",
        63: "Moderate Rain",
        65: "Heavy Rain 🌧️",
        71: "Light Snow ❄️",
        73: "Moderate Snow",
        75: "Heavy Snow",
        95: "Thunderstorm ⛈️"
    };

    return weatherMap[code] || "Unknown Weather";
}

async function getWeather() {
    const city = document.getElementById("city").value;
    const output = document.getElementById("output");
    const error = document.getElementById("error");

    output.innerHTML = "";
    error.textContent = "";

    if (city === "") {
        error.textContent = "Please enter a city name";
        return;
    }

    try {
        // Fetch latitude & longitude
        const dataL = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        if (!dataL.ok) throw new Error("City not found");

        const geoData = await dataL.json();
        if (!geoData.results) throw new Error("City not found");

        const { latitude, longitude, name, country } = geoData.results[0];

        // Fetch weather
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        if (!weatherRes.ok) throw new Error("Weather not available");

        const weatherData = await weatherRes.json();
        const weather = weatherData.current_weather;

        output.innerHTML = `
            <h3>${name}, ${country}</h3>
            <p><b>Temperature:</b> ${weather.temperature} °C</p>
            <p><b>Wind Speed:</b> ${weather.windspeed} km/h</p>
            <p><b>Condition:</b> ${getWeatherText(weather.weathercode)}</p>
        `;
    } catch (err) {
        error.textContent = err.message;
    }
}
