const apikey = "bef8b5e67a88de1fcf08b50cf5040687";

const weatherDataEle = document.querySelector(".weather-data");
const cityNameEle = document.querySelector("#city-name");
const formEle = document.querySelector("form");
const imgIcon = document.querySelector(".icon");
const errorMessageEle = document.querySelector(".error-message"); // Make sure this element exists for error messages

formEle.addEventListener("submit", (e) => {
    e.preventDefault();
    const cityValue = cityNameEle.value;
    getWeatherdata(cityValue);
});

async function getWeatherdata(cityValue) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        const temprature = Math.floor(data.main.temp);
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;

        const details = [
            `Feels Like: ${Math.floor(data.main.feels_like)}°C`,
            `Humidity: ${data.main.humidity}%`,
            `Wind Speed: ${data.wind.speed} m/s`
        ];

        // Show weather data on the page
        weatherDataEle.querySelector(".temp").textContent = `${temprature}°C`;
        weatherDataEle.querySelector(".desc").textContent = `${description}`;
        imgIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="" srcset="">`;

        weatherDataEle.querySelector(".details").innerHTML = details.map((detail) => {
            return `<div>${detail}</div>`;
        }).join("");

        // Clear any previous error messages
        if (errorMessageEle) {
            errorMessageEle.textContent = "";
        }

    } catch (err) {
        console.error(err);

        // Display error message
        if (errorMessageEle) {
            errorMessageEle.textContent = err.message || "Something went wrong!";
        }
    }
}