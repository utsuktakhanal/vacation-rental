// components/Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Vacation Rental</h3>
            <p>
              Find your perfect getaway with our curated selection of vacation
              rentals worldwide.
            </p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#properties">Properties</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Destinations</h4>
            <ul>
              <li>
                <a href="#properties">Beachfront</a>
              </li>
              <li>
                <a href="#properties">Mountain</a>
              </li>
              <li>
                <a href="#properties">City</a>
              </li>
              <li>
                <a href="#properties">Lakeside</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Subscribe</h4>
            <p>Get the latest deals and property updates</p>
            <form className="subscribe-form">
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Vacation Rental. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
