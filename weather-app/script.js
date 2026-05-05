const weatherForm = document.querySelector(".weather-form");
const weatherInput = document.querySelector(".weather-input");
const weatherCard = document.querySelector(".weather-card");
const apiKey = "f50797a83d17467e908134255260305";

weatherForm.addEventListener("submit", async event => {
  event.preventDefault();
  const city = weatherInput.value;

  if(city) {
    try {
      const weatherData = await getWeather(city);
      displayWeather(weatherData);
    } 
    catch(error) {
      console.error(error);
      displayError(error);
    }
  }
  else {
    displayError();
  }
});

async function getWeather(city) {
  const apiURL = `http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`;
  const response = await fetch(apiURL);
  console.log(response);

  if(!response.ok) {
    throw new Error("Could not fetch weather data"); 
  }

  return await response.json();
};

function displayWeather(data) {
  console.log(data);

  const {current: {condition: {icon, text}, humidity, temp_c, wind_mph, wind_dir},
         forecast: {forecastday: [, {day: {avgtemp_c: tomorrowTemp, condition: {text: tomorrowText, icon: tomorrowIcon}}}, 
                                    {day: {avgtemp_c: dayafterTemp, condition: {text: dayafterText, icon: dayafterIcon}}}]}, 
         location: {name}} = data;

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";

  const currentWeather = document.createElement("div");
  currentWeather.classList.add("current");
  weatherCard.appendChild(currentWeather);

  const cityDisplay = document.createElement("p");
  const tempDisplay = document.createElement("p");
  const humDisplay = document.createElement("p");
  const windDisplay = document.createElement("p")
  const iconDisplay = document.createElement("img");
  const weatherDisplay = document.createElement("p");

  cityDisplay.textContent = name;
  cityDisplay.classList.add("city");

  tempDisplay.textContent = `${temp_c}°C`;
  tempDisplay.classList.add("temp");

  humDisplay.textContent = `Humidity: ${humidity}%`;
  humDisplay.classList.add("hum");

  windDisplay.textContent = `Wind at ${wind_mph}kn from ${wind_dir}`;
  windDisplay.classList.add("wind");

  iconDisplay.src = icon;
  iconDisplay.classList.add("icon");

  weatherDisplay.textContent = text;
  weatherDisplay.classList.add("weather");

  currentWeather.appendChild(cityDisplay);
  currentWeather.appendChild(tempDisplay);
  currentWeather.appendChild(humDisplay);
  currentWeather.appendChild(windDisplay);
  currentWeather.appendChild(iconDisplay);
  currentWeather.appendChild(weatherDisplay);

  const divider = document.createElement("div");
  divider.classList.add("divider");
  weatherCard.appendChild(divider);

  const forecastWeather = document.createElement("div");
  forecastWeather.classList.add("forecast");
  weatherCard.appendChild(forecastWeather);

  const tomorrowForecast = document.createElement("div");
  tomorrowForecast.classList.add("tomorrow");
  forecastWeather.appendChild(tomorrowForecast);
  
  const tomorrowDisplay = document.createElement("p");
  const tomorrowTempDisplay = document.createElement("p");
  const tomorrowIconDisplay = document.createElement("img");
  const tomorrowWeatherDisplay = document.createElement("p");
  
  tomorrowDisplay.textContent = "Tomorrow";
  tomorrowDisplay.classList.add("day");

  tomorrowTempDisplay.textContent = `${tomorrowTemp}°C`;
  tomorrowTempDisplay.classList.add("temp");

  tomorrowIconDisplay.src = tomorrowIcon;
  tomorrowIconDisplay.classList.add("icon");

  tomorrowWeatherDisplay.textContent = tomorrowText;
  tomorrowWeatherDisplay.classList.add("weather");

  tomorrowForecast.appendChild(tomorrowDisplay);
  tomorrowForecast.appendChild(tomorrowTempDisplay);
  tomorrowForecast.appendChild(tomorrowIconDisplay);
  tomorrowForecast.appendChild(tomorrowWeatherDisplay);

  const dayAfterForecast = document.createElement("div");
  dayAfterForecast.classList.add("day-after");
  forecastWeather.appendChild(dayAfterForecast);

  const dayAfterDisplay = document.createElement("p");
  const dayAfterTempDisplay = document.createElement("p");
  const dayAfterIconDisplay = document.createElement("img");
  const dayAfterWeatherDisplay = document.createElement("p");
  
  dayAfterDisplay.textContent = "Day After";
  dayAfterDisplay.classList.add("day");

  dayAfterTempDisplay.textContent = `${dayafterTemp}°C`;
  dayAfterTempDisplay.classList.add("temp");
  
  dayAfterIconDisplay.src = dayafterIcon;
  dayAfterIconDisplay.classList.add("icon");

  dayAfterWeatherDisplay.textContent = dayafterText;
  dayAfterWeatherDisplay.classList.add("weather");

  dayAfterForecast.appendChild(dayAfterDisplay);
  dayAfterForecast.appendChild(dayAfterTempDisplay);
  dayAfterForecast.appendChild(dayAfterIconDisplay);
  dayAfterForecast.appendChild(dayAfterWeatherDisplay);
};

function displayError(error = null) {
  const errorDisplay = document.createElement("p");
  
  errorDisplay.textContent = error || "Enter a city";
  errorDisplay.classList.add("error");

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";
  weatherCard.appendChild(errorDisplay);
}