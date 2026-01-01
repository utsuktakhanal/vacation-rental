// components/Services.js
import React from "react";

const Services = () => {
  const services = [
    {
      icon: "🏠",
      title: "Luxury Properties",
      description:
        "Premium accommodations with top-tier amenities and services.",
    },
    {
      icon: "💰",
      title: "Best Prices",
      description: "Competitive pricing with no hidden fees or extra charges.",
    },
    {
      icon: "⭐",
      title: "Verified Reviews",
      description: "Real guest reviews to help you make the right choice.",
    },
    {
      icon: "🔒",
      title: "Secure Booking",
      description: "Safe and secure payment processing for your peace of mind.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>What we offer to make your vacation perfect</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
