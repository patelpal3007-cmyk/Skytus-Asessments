import React from "react";

function Hero({ search, setSearch }) {
  return (
    <div className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Buy Your Dream Car</h1>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by brand, model"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;