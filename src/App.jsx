import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // Fetch current weather data from OpenWeatherMap
  const handleSearch = async () => {
    setError("");
    setWeather(null);
    if (!city) {
      setError("Please enter a city name.");
      return;
    }
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${apiKey}&units=metric`
      );
      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeather({
        name: data.name,
        temp: Math.round(data.main.temp),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        icon: data.weather[0].icon,
        description: data.weather[0].description,
      });
    } catch (err) {
      setError(err.message || "Failed to fetch weather data.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-blue-500 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Weather Dashboard
        </h1>
        <SearchBar value={city} onChange={setCity} onSubmit={handleSearch} />
        <ErrorMessage message={error} />
        <WeatherCard weather={weather} />
      </div>
    </div>
  );
}
