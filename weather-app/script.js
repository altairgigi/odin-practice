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
  const apiURL = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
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
         location: {name}} = data;

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";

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

  weatherCard.appendChild(cityDisplay);
  weatherCard.appendChild(tempDisplay);
  weatherCard.appendChild(humDisplay);
  weatherCard.appendChild(windDisplay);
  weatherCard.appendChild(iconDisplay);
  weatherCard.appendChild(weatherDisplay);
};

function displayError(error = null) {
  const errorDisplay = document.createElement("p");
  
  errorDisplay.textContent = error || "Enter a city";
  errorDisplay.classList.add("error");

  weatherCard.textContent = "";
  weatherCard.style.display = "flex";
  weatherCard.appendChild(errorDisplay);
}