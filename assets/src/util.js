export const convertToAmPm = function (date) {
  const targetDate = new Date(date);
  const ampmTime = targetDate.toLocaleString("en-US", {
    hour: "numeric",
    hour12: true,
  });
  return ampmTime;
};

export const convertToDay = function (date) {
  const targetDate = new Date(date);
  const dayOfWeek = targetDate.getDay();
  return days[dayOfWeek];
};

export const getFormattedDate = function (day) {
  return new Date(day).toLocaleString(undefined, { dateStyle: "full" });
};

export const celciusToFahrenheit = function (celsius) {
  return Math.round(celsius * 1.8 + 32);
};

export const kmToMph = function (kmh) {
  return Math.round(kmh / 1.60934133);
};

export const mmToInch = function (mm) {
  return Math.round(mm / 25.4);
};

export const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const weathersIcon = {
  0: "./assets/img/icon-sunny.webp",
  1: "./assets/img/icon-partly-cloudy.webp",
  2: "./assets/img/icon-partly-cloudy.webp",
  3: "./assets/img/icon-partly-cloudy.webp",
  45: "./assets/img/icon-fog.webp",
  48: "./assets/img/icon-fog.webp",
  51: "./assets/img/icon-drizzle.webp",
  53: "./assets/img/icon-drizzle.webp",
  55: "./assets/img/icon-drizzle.webp",
  56: "./assets/img/icon-drizzle.webp",
  57: "./assets/img/icon-drizzle.webp",
  61: "./assets/img/icon-rain.webp",
  63: "./assets/img/icon-rain.webp",
  65: "./assets/img/icon-rain.webp",
  66: "./assets/img/icon-storm.webp",
  67: "./assets/img/icon-storm.webp",
  71: "./assets/img/icon-snow.webp",
  73: "./assets/img/icon-snow.webp",
  75: "./assets/img/icon-snow.webp",
  77: "./assets/img/icon-snow.webp",
  80: "./assets/img/icon-rain.webp",
  81: "./assets/img/icon-rain.webp",
  82: "./assets/img/icon-rain.webp",
  85: "./assets/img/icon-snow.webp",
  86: "./assets/img/icon-snow.webp",
  95: "./assets/img/icon-storm.webp",
  96: "./assets/img/icon-storm.webp",
  99: "./assets/img/icon-storm.webp",
};
