import React, { useState } from "react";
import "./WeatherApp.css";

function App() {
  const [city, setCity] = useState("valsad");

  return (
    <div className="app">
      <div className="weather-card">
        <h1>Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
          />
          <button>Search</button>
        </div>

        <div className="weather-icon">☀️</div>

        <h2>Valsad</h2>
        <h3>33.27 °C</h3>

        <div className="info">
          <div className="info-box">
            <span>🌤️</span>
            <p>Clear</p>
            <small>Condition</small>
          </div>

          <div className="info-box">
            <span>💧</span>
            <p>55%</p>
            <small>Humidity</small>
          </div>

          <div className="info-box">
            <span>🌬️</span>
            <p>5.52 km/h</p>
            <small>Wind</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;