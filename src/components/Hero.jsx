// components/Hero.js
import React from "react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-content">
            <h1>Find Your Perfect Vacation Rental</h1>
            <p>Discover amazing places to stay at any price point</p>
            <div className="search-form">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Destination" />
                </div>
                <div className="form-group">
                  <input type="date" placeholder="Check-in" />
                </div>
                <div className="form-group">
                  <input type="date" placeholder="Check-out" />
                </div>
                <div className="form-group">
                  <select>
                    <option value="">Guests</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4+">4+ Guests</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
