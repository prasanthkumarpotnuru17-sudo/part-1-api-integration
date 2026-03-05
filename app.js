const API_KEY = '03c68a8d19b25cb243e3434536f533bf'; 

function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    axios.get(url)
        .then(response => {
            console.log("Weather Data:", response.data);
            displayWeather(response.data);
        })
        .catch(error => {
            console.error("Error fetching weather:", error);
            document.getElementById('city-name').innerText = "City not found";
        });
}

function displayWeather(data) {
    document.getElementById('city-name').innerText = data.name;
    document.getElementById('temp').innerText = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').innerText = data.weather[0].description;
    
    const iconCode = data.weather[0].icon;
    document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// Start with a default city
fetchWeather('London');