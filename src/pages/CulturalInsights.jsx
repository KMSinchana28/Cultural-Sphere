import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles.css";

const CulturalInsights = () => {
  const { country, city } = useParams();
  const navigate = useNavigate();

  const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

  const [summary, setSummary] = useState("");
  const [image, setImage] = useState("");
  const [people, setPeople] = useState([]);
  const [cuisines, setCuisines] = useState("");
  const [wikiUrl, setWikiUrl] = useState("");

  // Cultural Summary
  useEffect(() => {
    const fetchSummary = async () => {
      let content = "";
      let url = "";
      try {
        const resCity = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/Culture_of_${encodeURIComponent(city)}`
        );
        if (resCity.ok) {
          const d = await resCity.json();
          content = d.extract;
          url = d.content_urls?.desktop?.page;
        }
      } catch {}
      if (!content) {
        try {
          const resCountry = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/Culture_of_${encodeURIComponent(country)}`
          );
          if (resCountry.ok) {
            const d = await resCountry.json();
            content = d.extract;
            url = d.content_urls?.desktop?.page;
          }
        } catch {}
      }
      setSummary(content || "No cultural summary found.");
      setWikiUrl(url || `https://en.wikipedia.org/wiki/Culture_of_${encodeURIComponent(country)}`);
    };
    fetchSummary();
  }, [city, country]);

  // Unsplash City Image
  useEffect(() => {
    fetch(`https://api.unsplash.com/search/photos?query=${city}+culture&client_id=${UNSPLASH_KEY}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.results?.length) setImage(data.results[0].urls.regular);
      });
  }, [city]);

  // Famous People
  useEffect(() => {
    fetch(
      `https://en.wikipedia.org/w/api.php?origin=*&action=query&list=categorymembers&cmtitle=Category:People_from_${encodeURIComponent(city)}&cmlimit=5&format=json`
    )
      .then((r) => r.json())
      .then((d) => {
        if (d.query?.categorymembers) {
          setPeople(d.query.categorymembers.map((p) => p.title));
        }
      });
  }, [city]);

  // Wikipedia Cuisine section if exists
  useEffect(() => {
    fetch(
      `https://en.wikipedia.org/api/rest_v1/page/mobile-sections/${encodeURIComponent(city)}`
    )
      .then((r) => r.json())
      .then((d) => {
        const cuisineSection = d.sections?.find((s) =>
          /Cuisine|Food/.test(s.line)
        );
        if (cuisineSection) {
          setCuisines(cuisineSection.text);
        }
      });
  }, [city]);

  return (
    <div className="page-container">
      <h1>🎭 Cultural Insights: {city}, {country}</h1>

      {image && (
        <img
          src={image}
          alt={`${city} culture`}
          className="header-image"
        />
      )}

      {summary && (
        <section>
          <h2>Cultural Summary</h2>
          <p>{summary}</p>
          {wikiUrl && (
            <a href={wikiUrl} target="_blank" rel="noopener noreferrer">
              Read more on Wikipedia →
            </a>
          )}
        </section>
      )}

      {cuisines && (
        <section>
          <h2>Local Cuisines</h2>
          <div dangerouslySetInnerHTML={{ __html: cuisines }} />
        </section>
      )}

      {people.length > 0 && (
        <section>
          <h2>Famous People</h2>
          <ul>
            {people.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      )}

      <div style={{ textAlign: "center" }}>
        <button
          onClick={() => navigate("/explore")}
          className="primary-button"
        >
          🔙 Back to Selection
        </button>
      </div>
    </div>
  );
};

export default CulturalInsights;
