import { useState } from "react";
import axios from "axios";
import "./Weather.css";

const API_KEY = "7504a03430ded938c585f7242b22f5f1";

// ✅ Cities List
const cities = [
  "Visakhapatnam ",
  "Tirupati",
  "Vijayawada",
  "Koduru",  
  "Chitvel",
  "Bangalore",
  "Chennai",
  "Coimbatore",
  "Hyderabad",
  "Mumbai",
  "Delhi",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
];

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) return alert("Enter or select a city");

    setLoading(true);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setData(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "City not found");
      setData(null);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1>🌦 Weather App</h1>

      {/* Search Section */}
      <div style={styles.search}>

       

        {/* Dropdown */}
        <select
          style={styles.input}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="">Select City</option>
          {cities.map((c, index) => (
            <option key={index} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Button */}
        <button style={styles.button} onClick={getWeather}>
          Search
        </button>

      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Weather Card */}
      {data && (
        <div style={styles.card}>
          <h2>{data.name}</h2>

          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="weather icon"
          />

          <div className="weather-boxes">

  <div className="box">
    🌡 <p>{data.main.temp} °C</p>
    <span>Temperature</span>
  </div>

  <div className="box">
    ☁ <p>{data.weather[0].main}</p>
    <span>Condition</span>
  </div>

  <div className="box">
    💧 <p>{data.main.humidity}%</p>
    <span>Humidity</span>
  </div>

  <div className="box">
    🌬 <p>{data.wind.speed} m/s</p>
    <span>Wind</span>
  </div>

</div>
        </div>
      )}
    </div>
  );
}

export default Weather;

// ✅ Styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },

  search: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    width: "180px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 15px",
    cursor: "pointer",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },

  card: {
    margin: "auto",
    width: "260px",
    padding: "20px",
    borderRadius: "10px",
    background: "#f3f3f3",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  },
};