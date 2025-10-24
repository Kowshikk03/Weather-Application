const userLocation = document.getElementById("userLocation"),
    converter = document.getElementById("converter"),
    weatherIcon = document.querySelector(".weatherIcon"),
    temperature = document.querySelector(".temperature"),
    feelsLike = document.querySelector(".feelsLike"),
    description = document.querySelector(".description"),
    date = document.querySelector(".date"),
    city = document.querySelector(".city"),
    HValue = document.getElementById("HValue"),
    WValue = document.getElementById("WValue"),
    CValue = document.getElementById("CValue"),
    PValue = document.getElementById("PValue"),
    WDValue = document.getElementById("WDValue"),
    GValue = document.getElementById("GValue"),
    Forecast = document.querySelector(".Forecast");

const API_KEY = "cfefc77b5774094b62896a92d4fa2c8c";
const WEATHER_API_ENDPOINT = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=metric&q=`;
const FORECAST_ENDPOINT = `https://api.openweathermap.org/data/2.5/forecast?appid=${API_KEY}&units=metric&`;

function getWindDirection(deg) {
    const directions = [
        "N", "NNE", "NE", "ENE",
        "E", "ESE", "SE", "SSE",
        "S", "SSW", "SW", "WSW",
        "W", "WNW", "NW", "NNW"
    ];
    const index = Math.round(deg / 22.5) % 16;
    return directions[index];
}

function findUserLocation() {
    fetch(WEATHER_API_ENDPOINT + userLocation.value)
        .then((response) => response.json())
        .then((currentData) => {
            if (currentData.cod != 200) {
                alert(currentData.message);
                return;
            }
            console.log("Current Weather Data:", currentData);

            city.innerHTML = `${currentData.name}, ${currentData.sys.country}`;
            weatherIcon.style.background = `url(https://openweathermap.org/img/wn/${currentData.weather[0].icon}@2x.png) center/contain no-repeat`;

            fetch(FORECAST_ENDPOINT + `lat=${currentData.coord.lat}&lon=${currentData.coord.lon}`)
                .then((response) => response.json())
                .then((forecastData) => {
                    console.log("Forecast Data:", forecastData);

                    const firstForecast = forecastData.list[0];

                    temperature.innerHTML = firstForecast.main.temp + "°C";
                    feelsLike.innerHTML = "Feels like " + firstForecast.main.feels_like + "°C";
                    description.innerHTML = `<i class="fa-solid fa-cloud"></i> &nbsp;${firstForecast.weather[0].description}`;

                    const options = {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                        hour12: true
                    };

                    date.innerHTML = getLongFormateDateTime(
                        firstForecast.dt,
                        forecastData.city.timezone,
                        options
                    );

                    HValue.innerHTML = Math.round(firstForecast.main.humidity) + "<span> %</span>";
                    WValue.innerHTML = Math.round(firstForecast.wind.speed * 3.6) + "<span> kph</span>"; // convert m/s → km/h
                    CValue.innerHTML = Math.round(firstForecast.clouds.all) + "<span> %</span>";
                    PValue.innerHTML = Math.round(firstForecast.main.pressure) + "<span> hPa</span>";
                    WDValue.innerHTML = `${Math.round(firstForecast.wind.deg)}° (${getWindDirection(firstForecast.wind.deg)})`;
                    GValue.innerHTML = firstForecast.main.grnd_level ? firstForecast.main.grnd_level + "<span> hPa</span>" : "N/A";


                })
                .catch((error) => console.error("Error fetching forecast:", error));
        })
        .catch((error) => console.error("Error fetching current weather:", error));
}

function formatUnixTime(dtValue, offset, options = {}) {
    if (typeof dtValue !== "number" || typeof offset !== "number") return "Invalid Date";
    const date = new Date((dtValue + offset) * 1000);
    return date.toLocaleString("en-US", { timeZone: "UTC", ...options });
}

function getLongFormateDateTime(dtValue, offset, options) {
    return formatUnixTime(dtValue, offset, options);
}
