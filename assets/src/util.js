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
  0: "./assets/images/icon-sunny.webp",
  1: "./assets/images/icon-partly-cloudy.webp",
  2: "./assets/images/icon-partly-cloudy.webp",
  3: "./assets/images/icon-partly-cloudy.webp",
  45: "./assets/images/icon-fog.webp",
  48: "./assets/images/icon-fog.webp",
  51: "./assets/images/icon-drizzle.webp",
  53: "./assets/images/icon-drizzle.webp",
  55: "./assets/images/icon-drizzle.webp",
  56: "./assets/images/icon-drizzle.webp",
  57: "./assets/images/icon-drizzle.webp",
  61: "./assets/images/icon-rain.webp",
  63: "./assets/images/icon-rain.webp",
  65: "./assets/images/icon-rain.webp",
  66: "./assets/images/icon-storm.webp",
  67: "./assets/images/icon-storm.webp",
  71: "./assets/images/icon-snow.webp",
  73: "./assets/images/icon-snow.webp",
  75: "./assets/images/icon-snow.webp",
  77: "./assets/images/icon-snow.webp",
  80: "./assets/images/icon-rain.webp",
  81: "./assets/images/icon-rain.webp",
  82: "./assets/images/icon-rain.webp",
  85: "./assets/images/icon-snow.webp",
  86: "./assets/images/icon-snow.webp",
  95: "./assets/images/icon-storm.webp",
  96: "./assets/images/icon-storm.webp",
  99: "./assets/images/icon-storm.webp",
};
