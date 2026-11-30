export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export async function fetchWeatherByCoords(lat, lon, unit = "metric") {
  const apiKey = "demo"; // Replace with your OpenWeather API key
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  const res = await fetch(url);
  const data = await res.json();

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
export const getWeatherLabel = (temperature) => {
    if (temperature < 15) return "Cold";
    if (temperature < 30) return "Mild";
    return "Hot";
  };

// create a function that takes a city name and returns its latitude and longitude using the OpenWeather’s Geocoding API
export async function getCityCoordinates(cityName) {
  const apiKey = "demo"; // Replace with your OpenWeather API key
  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${apiKey}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.length === 0) {
    throw new Error("City not found");
  }

  return {
    lat: data[0].lat,
    lon: data[0].lon
  };
}