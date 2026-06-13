import {
  convertToAmPm,
  convertToDay,
  getFormattedDate,
  celciusToFahrenheit,
  kmToMph,
  mmToInch,
  days,
  weathersIcon,
} from "./util.js";

const weatherContainer = document.querySelector(".weather-grid-container");
const searchInput = document.querySelector(".search-input");
const locationListContainer = document.querySelector(
  ".location-list-container",
);
const formContainer = document.querySelector(".form-container");
const topContainer = document.querySelector(".top-container");
const inputContainer = document.querySelector(".input-container");

const header = document.querySelector(".header-section");
const unitContainer = document.querySelector(".unit-container");
const headerUnitButton = document.querySelector(".header-unit-button");
const height = header.getBoundingClientRect().height;

const switchUnitsBtn = document.querySelector(".switch-multiple-units");

const state = {
  weather: null,
  searchResults: [],
  targetIndex: 0,
  place: null,

  unit: {
    isCelcius: true,
    isKm: true,
    isMm: true,
    system: "metric",
  },
};

const fetchData = async function (url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }
    const data = await response.json();

    return data;
  } catch (err) {
    console.log(err);
    return null;
  }
};

const handleLocationSuccess = async function (position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;
  await renderWeatherByLocation(latitude, longitude);
};

const handleLocationError = function () {
  weatherContainer.innerHTML =
    "<p>Could not get your current location. Please search for a city.</p>";
};

const initWeatherByCurrentLocation = function () {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    handleLocationSuccess,
    handleLocationError,
  );
};

const renderWeatherByLocation = async function (lat, lng, place = null) {
  const weather = await getWeatherData(lat, lng);
  if (!weather) return;
  if (!place) {
    place = await getPlaceName(lat, lng);
  }

  state.weather = weather;
  state.place = place;
  state.targetIndex = 0;

  renderWeather(state);
};

const getWeatherData = async function (lat, lng) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,precipitation,weather_code&timezone=auto`;
  return await fetchData(url);
};

const getPlaceName = async function (lat, lng) {
  const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`;
  const data = await fetchData(url);
  if (!data) return null;

  return {
    city: data.city,
    countryName: data.countryName,
  };
};

initWeatherByCurrentLocation();

const createLocationWeatherMarkup = function (state) {
  const currentDate = getFormattedDate(state.weather.current.time);
  const markup = `<div class="weather-location-container weather-box">
          <div class="location-info">
            <p class="location-name">${state.place.city}, ${state.place.countryName}</p>
            <p class="location-date">${currentDate}</p>
          </div>
          <div class="location-weather-info">
            <img src="${weathersIcon[state.weather.current.weather_code]}" alt="${weathersIcon[state.weather.current.weather_code]}" class="location-weather-icon"/>
            <p class="location-temperature">${state.unit.isCelcius ? Math.floor(state.weather.current.temperature_2m) : celciusToFahrenheit(state.weather.current.temperature_2m)}°</p>
          </div>
          </div>`;
  return markup;
};

const createWeatherDetailMarkup = function (state) {
  const markup = `<div class="weather-detail-container">
            <div class="weather-box detail-flex">
              <p class="detail-heading">Feels like</p>
              <p class="detail-content">${state.unit.isCelcius ? Math.floor(state.weather.current.apparent_temperature) : celciusToFahrenheit(state.weather.current.apparent_temperature)}°</p>
              </div>
            <div class="weather-box detail-flex">
              <p class="detail-heading">Humidity</p>
              <p class="detail-content">${state.weather.current.relative_humidity_2m}${state.weather.current_units.relative_humidity_2m}</p>
            </div>
            <div class="weather-box detail-flex">
              <p class="detail-heading">Wind Speed</p>
              <p class="detail-content">${state.unit.isKm ? state.weather.current.wind_speed_10m + "km/h" : kmToMph(state.weather.current.wind_speed_10m) + "mph"}</p>
            </div>
            <div class="weather-box detail-flex">
              <p class="detail-heading">Precipitation</p>
              <p class="detail-content">${state.unit.isMm ? state.weather.current.precipitation + "mm" : mmToInch(state.weather.current.precipitation) + "in"}</p>
            </div>
          </div>`;
  return markup;
};

const createDailyForecastMarkup = function (state) {
  const markup = `<div class="daily-forecast-container">
            <p class="daily-forecast-heading">Daily forecast</p>
            ${[...Array(7)]
              .map(
                (_, i) => `<div class="weather-box daily-flex">
              <p class="daily-forecast-day">${convertToDay(state.weather.daily.time[i])}</p>
              <img src="${weathersIcon[state.weather.daily.weather_code[i]]}" alt="${weathersIcon[state.weather.daily.weather_code[i]]}"
              class="daily-forecast-icon">
              <div class="daily-temperature-box">
              <p>${state.unit.isCelcius ? state.weather.daily.temperature_2m_max[i] : celciusToFahrenheit(state.weather.daily.temperature_2m_max[i])}°</p>
              <p>${state.unit.isCelcius ? state.weather.daily.temperature_2m_min[i] : celciusToFahrenheit(state.weather.daily.temperature_2m_min[i])}°</p>
              </div>
              </div>`,
              )
              .join("")}
          </div>`;
  return markup;
};

const createHourlyForecastMarkup = function (state) {
  const markup = `<div class="hourly-forecast-container weather-box">
          <p class="hourly-heading">Hourly Forecast</p>

          <select name="date" id="day-select" class="hourly-select">
            <option value="">--Choose the Day--</option>
            ${state.weather.daily.time.map((date, index) => `<option value="${index}">${convertToDay(date)}</option>`).join("")}
          </select>

          <div class="hourly-scroll-container">
            ${[...Array(24)]
              .map(
                (_, i) => `<div class="weather-box weather-box-hourly">

              <img src="${weathersIcon[state.weather.hourly.weather_code[i + state.targetIndex]]}" alt="${weathersIcon[state.weather.hourly.weather_code[i + state.targetIndex]]}" class="hourly-weather-icon"/>
              <p class="hourly-weather-time">${convertToAmPm(state.weather.hourly.time[i + state.targetIndex])}</p>
              <p class="hourly-weather-temperature">${state.unit.isCelcius ? state.weather.hourly.temperature_2m[i + state.targetIndex] : celciusToFahrenheit(state.weather.hourly.temperature_2m[i + state.targetIndex])}°</p>
              </div>`,
              )
              .join("")}
          </div>
          </div>`;
  return markup;
};

const renderWeather = function (state) {
  const markup = `${createLocationWeatherMarkup(state)} ${createWeatherDetailMarkup(state)}
      ${createDailyForecastMarkup(state)} ${createHourlyForecastMarkup(state)}`;

  weatherContainer.innerHTML = "";
  weatherContainer.insertAdjacentHTML("beforeend", markup);
};

///////update hourly forecast///////
weatherContainer.addEventListener("change", (e) => {
  const target = e.target;
  if (!target.classList.contains("hourly-select")) return;

  if (target.value === "") return;
  state.targetIndex = +target.value * 24;
  renderWeather(state);
});

///////display or hide unit list///////
unitContainer.style.top = `${height}px`;

headerUnitButton.addEventListener("click", () => {
  unitContainer.classList.toggle("unit-hidden");
  headerUnitButton.classList.toggle("unit-menu-open");
});

///////toggle state and update units display///////

unitContainer.addEventListener("change", (e) => {
  const targetInput = e.target.closest("input");
  if (!targetInput) return;
  const inputValue = targetInput.value;

  if (inputValue === "celcius") state.unit.isCelcius = true;
  if (inputValue === "fahrenheit") state.unit.isCelcius = false;

  if (inputValue === "km/h") state.unit.isKm = true;
  if (inputValue === "mph") state.unit.isKm = false;

  if (inputValue === "millimeter") state.unit.isMm = true;
  if (inputValue === "inches") state.unit.isMm = false;

  renderWeather(state);
});

const setMetricUnits = function () {
  document.getElementById("celsius").checked = true;
  document.getElementById("km/h").checked = true;
  document.getElementById("millimeter").checked = true;

  state.unit.isCelcius = true;
  state.unit.isKm = true;
  state.unit.isMm = true;
};

const setImperialUnits = function () {
  document.getElementById("fahrenheit").checked = true;
  document.getElementById("mph").checked = true;
  document.getElementById("inches").checked = true;

  state.unit.isCelcius = false;
  state.unit.isKm = false;
  state.unit.isMm = false;
};

switchUnitsBtn.addEventListener("click", (e) => {
  if (state.unit.system === "metric") {
    setImperialUnits();
    switchUnitsBtn.textContent = "Switch to Metrics";
    state.unit.system = "imperial";
  } else {
    setMetricUnits();
    switchUnitsBtn.textContent = "Switch to Imperial";
    state.unit.system = "metric";
  }
  renderWeather(state);
});

const findMatch = async function (searchWord) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${searchWord}&count=10&language=en&format=json`;
  state.searchResults = await fetchData(url);
};

const selectCityWeather = async function (state, index = 0) {
  if (!state.searchResults?.results?.length) return;
  const latitude = state.searchResults.results[index].latitude;
  const longitude = state.searchResults.results[index].longitude;

  await renderWeatherByLocation(latitude, longitude, {
    city: state.searchResults.results[index].name,
    countryName: state.searchResults.results[index].country,
  });
};

const renderLocationsList = function (locations = []) {
  const height =
    header.getBoundingClientRect().height +
    topContainer.getBoundingClientRect().height;

  const left = inputContainer.getBoundingClientRect().left;
  const width = inputContainer.getBoundingClientRect().width;
  const offset = 20;

  locationListContainer.style.top = `${height - offset}px`;
  locationListContainer.style.left = `${left}px`;
  locationListContainer.style.width = `${width}px`;
  locationListContainer.style.display = "block";
  locationListContainer.innerHTML = "";

  if (!locations.length) {
    const markup = "No results found";
    locationListContainer.insertAdjacentHTML("beforeend", markup);
    return;
  }

  const markup = `
        <ul>${locations.map((location, index) => `<li><input type="radio" name="location" id="location-${index}" value="${index}"><label for="location-${index}">${location.name}, ${location.country}</label></li>`).join("")}</ul>
        `;

  locationListContainer.insertAdjacentHTML("beforeend", markup);
};

let timer;
searchInput.addEventListener("input", (e) => {
  const searchWord = e.target.value.trim();

  clearTimeout(timer);

  if (!searchWord) {
    locationListContainer.style.display = "none";
    return;
  }

  timer = setTimeout(async () => {
    await findMatch(searchWord);
    renderLocationsList(state.searchResults?.results ?? []);
  }, 500);
});

formContainer.addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedRadio = document.querySelector(
    'input[name="location"]:checked',
  );
  if (!selectedRadio) return;

  const index = +selectedRadio.value;

  selectCityWeather(state, index);
  locationListContainer.style.display = "none";
});
