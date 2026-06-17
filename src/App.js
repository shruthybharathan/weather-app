import './App.css';
import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const apiKey = "dccd9e83d32ba5e257ebc2007cea5377";

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
      setWeather(null);
    }

    setLoading(false);
  };

  return (
    <div>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            getWeather();
          }
        }}
      />

      <button onClick={getWeather}>
        Search
      </button>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>

          <p>
            Temperature: {weather.main.temp}°C
          </p>

          <p>
            Feels Like: {weather.main.feels_like}°C
          </p>

          <p>
            Weather: {weather.weather[0].main}
          </p>

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Wind Speed: {weather.wind.speed} m/s
          </p>

          <p>
            Country: {weather.sys.country}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;