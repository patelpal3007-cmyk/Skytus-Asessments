import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        throw new Error("City not found. Try another city.");
      }

      const place = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true&hourly=relativehumidity_2m,surface_pressure,visibility`
      );

      const data = await weatherRes.json();

      setWeather({
        city: place.name,
        country: place.country,
        state: place.admin1,
        temp: data.current_weather.temperature,
        wind: data.current_weather.windspeed,
        direction: data.current_weather.winddirection,
        time: data.current_weather.time,
        humidity: data.hourly.relativehumidity_2m[0],
        pressure: data.hourly.surface_pressure[0],
        visibility: Math.round(data.hourly.visibility[0] / 1000),
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="overlay">
        <h1>Weather App 🌤️</h1>
        <p>Search any city and view real-time weather</p>

        <div className="main-card">
          <div className="search-box">
            <span>📍</span>
            <input
              type="text"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && getWeather()}
            />
            <button onClick={getWeather}>🔍 Search</button>
          </div>

          {loading && <h2 className="loading">Loading weather... ⏳</h2>}
          {error && <h2 className="error">{error}</h2>}

          {weather && (
            <div className="weather-box">
              <div className="top">
                <div>
                  <h2>{weather.city} 🇮🇳</h2>
                  <p>📍 {weather.state}, {weather.country}</p>
                  <h3>{weather.temp}°C 🌤️</h3>
                  <h4>Partly Cloudy ☁️</h4>
                </div>

                <div className="big-icon">⛅</div>
              </div>

              <div className="info-grid">
                <div className="info-card">
                  <span>💨</span>
                  <h4>Wind</h4>
                  <p>{weather.wind} km/h</p>
                </div>

                <div className="info-card">
                  <span>💧</span>
                  <h4>Humidity</h4>
                  <p>{weather.humidity}%</p>
                </div>

                <div className="info-card">
                  <span>🧭</span>
                  <h4>Pressure</h4>
                  <p>{weather.pressure} hPa</p>
                </div>

                <div className="info-card">
                  <span>👁️</span>
                  <h4>Visibility</h4>
                  <p>{weather.visibility} km</p>
                </div>
              </div>

              <div className="bottom">
                🔄 Updated: {weather.time}
              </div>

              <div className="message">
                😎 Perfect day to step out and enjoy the weather! 🌿
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;