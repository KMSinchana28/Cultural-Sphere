import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles.css";

const Trip = () => {
  const { country, city } = useParams();
  const navigate = useNavigate();

  const [image, setImage] = useState("");
  const [summary, setSummary] = useState("");
  const [weather, setWeather] = useState(null);
  const [places, setPlaces] = useState([]);
  const [currency, setCurrency] = useState("");
  const [visaTip, setVisaTip] = useState("");
  const [coords, setCoords] = useState(null);
  const [wikiUrl, setWikiUrl] = useState("");

  const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
  const WEATHER_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const GEOAPIFY_KEY = import.meta.env.VITE_GEOAPIFY_KEY;

  useEffect(() => {
    fetch(`https://api.unsplash.com/search/photos?query=${city}+travel&client_id=${UNSPLASH_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.results?.length > 0) {
          setImage(data.results[0].urls.regular);
        }
      });
  }, [city]);

  useEffect(() => {
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`)
      .then((res) => res.json())
      .then((data) => {
        setSummary(data.extract || "No summary available.");
        setWikiUrl(data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(city)}`);
      });
  }, [city]);

  useEffect(() => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${WEATHER_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.cod === 200) setWeather(data);
      });
  }, [city]);

  useEffect(() => {
    fetch(`https://nominatim.openstreetmap.org/search?city=${city}&format=json`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) setCoords({ lat: data[0].lat, lon: data[0].lon });
      });
  }, [city]);

  useEffect(() => {
    if (!coords) return;
    fetch(`https://api.geoapify.com/v2/places?categories=tourism.sights&filter=circle:${coords.lon},${coords.lat},5000&limit=10&apiKey=${GEOAPIFY_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        const names = data.features?.map((f) => f.properties.name).filter(Boolean);
        setPlaces(names?.length ? names : ["Database doesn't have the town registered."]);
      });
  }, [coords]);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(country)}?fullText=true`)
      .then((res) => res.json())
      .then((data) => {
        const info = data[0];
        const currs = Object.values(info.currencies || {}).map((c) => `${c.name} (${c.symbol})`);
        setCurrency(currs.join(", "));
      });
  }, [country]);

  useEffect(() => {
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/Travel_to_${encodeURIComponent(country)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.extract) setVisaTip(data.extract);
      });
  }, [country]);

  return (
    <div className="page-container">
      <h1>🧳 Trip to {city}, {country}</h1>

      {image && <img src={image} alt={city} className="header-image" />}

      <section>
        <h2>📖 About {city}</h2>
        <p>{summary}</p>
        {wikiUrl && (
          <a href={wikiUrl} target="_blank" rel="noopener noreferrer">
            Read more on Wikipedia →
          </a>
        )}
      </section>

      {weather && (
        <section>
          <h2>🌦️ Current Weather</h2>
          <p><strong>Temperature:</strong> {weather.main.temp} °C</p>
          <p><strong>Condition:</strong> {weather.weather[0].description}</p>
          <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
          <p><strong>Wind:</strong> {weather.wind.speed} m/s</p>
        </section>
      )}

      {currency && (
        <section>
          <h2>💱 Local Currency</h2>
          <p>{currency}</p>
        </section>
      )}

      <section>
        <h2>📍 Top Places to Visit</h2>
        <ul>
          {places.map((place, index) => <li key={index}>• {place}</li>)}
        </ul>
      </section>

      <div style={{ textAlign: "center" }}>
        <button onClick={() => navigate("/explore")} className="primary-button">
          🔙 Back to Selection
        </button>
      </div>
    </div>
  );
};

export default Trip;
