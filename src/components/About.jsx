// components/About.js
import React from "react";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Our Vacation Rentals</h2>
            <p>
              We provide the best vacation rental experiences with carefully
              selected properties in prime locations. Our team ensures every
              property meets our high standards for comfort, cleanliness, and
              amenities.
            </p>
            <p>
              Whether you're looking for a cozy cabin, a beachfront villa, or a
              city apartment, we have the perfect rental for your next getaway.
            </p>
            <a href="#properties" className="btn-secondary">
              View Properties
            </a>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              alt="Vacation Rental"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
