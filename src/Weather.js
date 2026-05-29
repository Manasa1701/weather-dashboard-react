import { useState } from "react";

const API_KEY = "YOUR_API_KEY_HERE";

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);

    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div className="weather-container">

      <div className="search">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">⚠️ {error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>{weather.weather[0].description}</p>

          <div className="grid">
            <div>🌡️ {weather.main.temp} °C</div>
            <div>💧 {weather.main.humidity} %</div>
            <div>🌬️ {weather.wind.speed} m/s</div>
          </div>
        </div>
      )}

    </div>
  );
}