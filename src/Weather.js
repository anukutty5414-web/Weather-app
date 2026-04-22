import React, { useState } from "react";
import axios from "axios";


function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const getWeather = async () => {
    const apiKey = "e0cebdb779c0b653b0f0a61754b9ae8e";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const res = await axios.get(url);
      setData(res.data);
    } catch (error) {
      alert("City not found");
    }
  };

  return (
    <div className="container">
      <div className="weather-card">
        <h2>🌦 Weather App</h2>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={getWeather}>🔍</button>
        </div>

        {data && (
          <div>
            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <h1 className="temp">{data.main.temp}°C</h1>
            <h2 className="city">{data.name}</h2>
            <p>{data.weather[0].main}</p>

            <div className="details">
              <span>💧 {data.main.humidity}%</span>
              <span>🌬 {data.wind.speed} km/h</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;