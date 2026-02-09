const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const weatherCard = document.querySelector("#weatherCard");
const errorMsg = document.querySelector("#errorMsg");

const cityName = document.querySelector("#cityName");
const condition = document.querySelector("#condition");
const temp = document.querySelector("#temp");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");

const API_KEY = "0fe8d010b0b1c3bdb8d67512cad8a88a"; // OpenWeather API key

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  errorMsg.textContent = "";
  weatherCard.classList.add("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    cityName.textContent = data.name;
    condition.textContent = data.weather[0].description;
    temp.textContent = `${Math.round(data.main.temp)} °C`;
    humidity.textContent = `${data.main.humidity} %`;
    wind.textContent = `${data.wind.speed} m/s`;

    weatherCard.classList.remove("hidden");
  } catch (error) {
    errorMsg.textContent = "Please enter a valid city name.";
  }
}
