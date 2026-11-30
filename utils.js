export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function toggleTemperatureUnit(unit) {
  return unit === "metric" ? "imperial" : "metric";
}

export async function fetchWeatherByCoords(lat, lon, unit = "metric") {
  const temperatureUnit = unit === "imperial" ? "fahrenheit" : "celsius";
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=${temperatureUnit}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Unable to fetch weather data.");
  }

  const data = await res.json();
  if (!data.current_weather) {
    throw new Error("Weather data is unavailable for that city.");
  }

  //Return a weather object with temp, windSpeed, humidity, description
  return {
    temp: data.current_weather.temperature,
    windSpeed: data.current_weather.windspeed,
    humidity: 60, // demo fallback
    description: "Clear or cloudy", // Simplified
  };
}

// Convert Celsius to Fahrenheit
export function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

// Convert Fahrenheit to Celsius
export function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5/9;
}

// getWeatherLabel function to return a label based on temperature
export const getWeatherLabel = (temperature, unit = "metric") => {
    const celsius = unit === "imperial" ? fahrenheitToCelsius(temperature) : temperature;
    if (celsius < 15) return "Cold ❄️";
    if (celsius < 30) return "Mild 🌤️";
    return "Hot ☀️";
  };

export async function getCityCoordinates(cityName) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Unable to find that city.");
  }

  const data = await res.json();
  const city = data.results?.[0];

  if (!city) {
    throw new Error("City not found");
  }

  return {
    lat: city.latitude,
    lon: city.longitude
  };
}