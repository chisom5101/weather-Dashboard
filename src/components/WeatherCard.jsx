import humidityImg from "../assets/humidity.png";
import windImg from "../assets/wind.png";

export default function WeatherCard({ weather }) {
  if (!weather) return null;
  console.log("WeatherCard props:", weather);
  return (
    <div className="bg-white bg-opacity-10 rounded-lg p-6 shadow-md flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-2">{weather.name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
        alt={weather.description}
      />
      <div className="text-lg mb-1 capitalize">{weather.description}</div>
      <div className="text-4xl font-bold mb-2">{weather.temp}&deg;C</div>
      <div className="flex items-center gap-3 mb-2">
        <img src={humidityImg} alt="Humidity" className="w-10 h-10" />
        <span className="text-lg font-medium">
          Humidity: {weather.humidity}%
        </span>
      </div>
      <div className="flex items-center gap-3 mb-2">
        <img src={windImg} alt="Wind" className="w-10 h-10" />
        <span className="text-lg font-medium">Wind: {weather.wind} km/h</span>
      </div>
    </div>
  );
}
