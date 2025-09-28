import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-content">
        <h1>🌏 Welcome to Cultural Sphere</h1>
        <p>
          Discover cultures, plan trips, and learn about cities around the world.
        </p>
        <button className="primary-button" onClick={() => navigate("/explore")}>
          Start Exploring →
        </button>
      </div>
    </div>
  );
};

export default Home;
