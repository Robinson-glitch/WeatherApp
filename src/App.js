import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWeatherData = async () => {
    if (!city) return;
    setLoading(true);
    setWeatherData([]);

    try {
      // Simulated API fetch delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock successful data for known cities
      const mockWeatherData = {
        Paris: [
          { day: "Monday", temp: "20°C", condition: "Sunny" },
          { day: "Tuesday", temp: "18°C", condition: "Cloudy" },
          { day: "Wednesday", temp: "19°C", condition: "Rainy" },
          { day: "Thursday", temp: "21°C", condition: "Sunny" },
        ],
        London: [
          { day: "Monday", temp: "15°C", condition: "Rainy" },
          { day: "Tuesday", temp: "14°C", condition: "Cloudy" },
          { day: "Wednesday", temp: "13°C", condition: "Windy" },
          { day: "Thursday", temp: "16°C", condition: "Sunny" },
        ],
        "New York": [
          { day: "Monday", temp: "25°C", condition: "Sunny" },
          { day: "Tuesday", temp: "26°C", condition: "Cloudy" },
          { day: "Wednesday", temp: "24°C", condition: "Rainy" },
          { day: "Thursday", temp: "27°C", condition: "Sunny" },
        ],
      };

      const data = mockWeatherData[city];
      if (!data) throw new Error("City not found");

      setWeatherData(data);
    } catch (error) {
      alert("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px", fontFamily: "Arial" }}>
      <h1>Weather Application</h1>
      <div>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeatherData} style={{ marginLeft: "10px" }}>
          Search
        </button>
      </div>

      {loading && <p>Loading data...</p>}

      {!loading && weatherData.length > 0 && (
        <div className="weather-cards" style={{ marginTop: "20px" }}>
          {weatherData.map((item, index) => (
            <div
              key={index}
              className="weather-card"
              style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                margin: "10px auto",
                width: "200px",
              }}
            >
              <h3>{item.day}</h3>
              <p>Temp: {item.temp}</p>
              <p>Condition: {item.condition}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
