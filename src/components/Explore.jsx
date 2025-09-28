import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Explore = () => {
  const [countryInput, setCountryInput] = useState("");
  const [countrySuggestions, setCountrySuggestions] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("");
  const [selectedCountryName, setSelectedCountryName] = useState("");

  const [cityInput, setCityInput] = useState("");
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");

  const navigate = useNavigate();

  const headers = {
    "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
    "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
  };

  // 🔍 Fetch countries as user types
  useEffect(() => {
    if (countryInput.length < 2) return;

    const fetchCountries = async () => {
      try {
        const res = await fetch(
          `https://wft-geo-db.p.rapidapi.com/v1/geo/countries?namePrefix=${countryInput}&limit=5`,
          { headers }
        );
        const data = await res.json();
        setCountrySuggestions(data.data || []);
      } catch (err) {
        console.error("❌ Error fetching countries:", err.message);
      }
    };

    fetchCountries();
  }, [countryInput]);

  // 🔍 Fetch cities as user types, only if country selected
  useEffect(() => {
    if (cityInput.length < 2 || !selectedCountryCode) return;

    const fetchCities = async () => {
      try {
        const res = await fetch(
          `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?countryIds=${selectedCountryCode}&namePrefix=${cityInput}&limit=5&sort=-population`,
          { headers }
        );
        const data = await res.json();
        setCitySuggestions(data.data.map((city) => city.name));
      } catch (err) {
        console.error("❌ Error fetching cities:", err.message);
      }
    };

    fetchCities();
  }, [cityInput, selectedCountryCode]);

  const handleNavigate = (option) => {
    if (!selectedCountryName || !selectedCity) {
      alert("Please select both country and city.");
      return;
    }
    navigate(`/country/${selectedCountryName}/${selectedCity}/${option}`);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Select a Country</h2>
      <input
        type="text"
        value={countryInput}
        onChange={(e) => {
          setCountryInput(e.target.value);
          setSelectedCountryCode("");
          setSelectedCountryName("");
          setCityInput("");
          setSelectedCity("");
        }}
        placeholder="Start typing country name..."
        style={{ padding: "10px", width: "250px" }}
      />
      {countrySuggestions.length > 0 && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {countrySuggestions.map((country) => (
            <li
              key={country.code}
              onClick={() => {
                setSelectedCountryCode(country.code);
                setSelectedCountryName(country.name);
                setCountryInput(country.name);
                setCountrySuggestions([]);
              }}
              style={{
                cursor: "pointer",
                background: "#f2f2f2",
                margin: "4px auto",
                width: "250px",
                padding: "6px",
                borderRadius: "5px",
              }}
            >
              {country.name}
            </li>
          ))}
        </ul>
      )}

      {selectedCountryCode && (
        <>
          <h3 style={{ marginTop: "30px" }}>Select a City in {selectedCountryName}</h3>
          <input
            type="text"
            value={cityInput}
            onChange={(e) => {
              setCityInput(e.target.value);
              setSelectedCity("");
            }}
            placeholder="Start typing city name..."
            style={{ padding: "10px", width: "250px" }}
          />
          {citySuggestions.length > 0 && (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {citySuggestions.map((city) => (
                <li
                  key={city}
                  onClick={() => {
                    setSelectedCity(city);
                    setCityInput(city);
                    setCitySuggestions([]);
                  }}
                  style={{
                    cursor: "pointer",
                    background: "#f9f9f9",
                    margin: "4px auto",
                    width: "250px",
                    padding: "6px",
                    borderRadius: "5px",
                  }}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {selectedCountryName && selectedCity && (
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => handleNavigate("trip")}
            style={{
              padding: "10px 20px",
              margin: "10px",
              fontSize: "16px",
              backgroundColor: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Plan a Trip
          </button>
          <button
            onClick={() => handleNavigate("cultural-insights")}
            style={{
              padding: "10px 20px",
              margin: "10px",
              fontSize: "16px",
              backgroundColor: "#2196f3",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Cultural Insights
          </button>
        </div>
      )}
    </div>
  );
};

export default Explore;
