import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (city) {
      navigate(`/weather/${city}`);
    }
  };

  return (
    <div className="container">
      <h1>🇮🇳 India Weather App</h1>

      <input
        type="text"
        placeholder="Enter any city in India (e.g., Bangalore, Delhi)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSearch}>Check Weather</button>
    </div>
  );
}

export default Home;