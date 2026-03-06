const API_KEY = '03c68a8d19b25cb243e3434536f533bf';

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

async function fetchWeather(city){

    showLoading();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try{

        const response = await axios.get(url);

        console.log(response.data);

        displayWeather(response.data);

    }catch(error){

        console.error(error);

        showError("City not found. Please try again.");

    }
}

function displayWeather(data){

    document.getElementById('city-name').innerText = data.name;

    document.getElementById('temp').innerText =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById('description').innerText =
        data.weather[0].description;

    const iconCode = data.weather[0].icon;

    document.getElementById('weather-icon').src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function showLoading(){

    document.getElementById("city-name").innerText = "Loading...";
    document.getElementById("temp").innerText = "";
    document.getElementById("description").innerText = "";
}

function showError(message){

    document.getElementById("city-name").innerText = message;
    document.getElementById("temp").innerText = "";
    document.getElementById("description").innerText = "";
}

searchBtn.addEventListener("click", function(){

    const city = cityInput.value.trim();

    if(!city){
        showError("Please enter a city name");
        return;
    }

    fetchWeather(city);
});

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        const city = cityInput.value.trim();

        if(city){
            fetchWeather(city);
        }
    }
});