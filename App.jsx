import React, { useState } from "react";
import {
  createId,
  fetchWeatherByCoords,
  getCityCoordinates,
  toggleTemperatureUnit,
} from "./utils";
import WeatherCard from "./WeatherCard";

export default function App() {
  const [cities, setCities] = useState([]);
  const [cityName, setCityName] = useState("");
  const [unit, setUnit] = useState("metric");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const addCity = async (event) => {
    event.preventDefault();
    const name = cityName.trim();
    if (!name) return;

    setIsLoading(true);
    setError("");

    try {
      const { lat, lon } = await getCityCoordinates(name);
      const weather = await fetchWeatherByCoords(lat, lon, unit);

      setCities((currentCities) => {
        if (
          currentCities.some(
            (city) => city.name.toLowerCase() === name.toLowerCase()
          )
        ) {
          return currentCities;
        }
        return [...currentCities, { id: createId(), name, lat, lon, weather }];
      });
      setCityName("");
    } catch (requestError) {
      setError(requestError.message || "Unable to load weather for that city.");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleUnit = () => {
    const newUnit = toggleTemperatureUnit(unit);
    setUnit(newUnit);
    cities.forEach(async (city) => {
      const updatedWeather = await fetchWeatherByCoords(city.lat, city.lon, newUnit);
      setCities((prev) =>
        prev.map((c) => (c.id === city.id ? { ...c, weather: updatedWeather } : c))
      );
    });
  };

  return (
    <div className="app-container">
      <h1>🌤️ Weather Dashboard</h1>
      <form className="input-group" onSubmit={addCity}>
        <input
          type="text"
          value={cityName}
          onChange={(event) => setCityName(event.target.value)}
          placeholder="Enter a city name"
          aria-label="City name"
        />
        <button type="submit" disabled={isLoading || !cityName.trim()}>
          {isLoading ? "Loading..." : "Add City"}
        </button>
        <button type="button" onClick={toggleUnit}>
          Toggle °C/°F
        </button>
      </form>

      {error && (
        <p className="city-not-found" role="alert">
          {error}
        </p>
      )}

      <div className="cards-container">
        {cities.map((city) => (
          <WeatherCard key={city.id} city={city} unit={unit} />
        ))}
      </div>
    </div>
  );
}
