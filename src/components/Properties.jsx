// components/Properties.js
import React from "react";

const Properties = () => {
  const properties = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "Beach Villa",
      location: "Chitwan",
      price: 2999,
      rating: 4.9,
      reviews: 127,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "Mountain Cabin",
      location: "Mustang",
      price: 1899,
      rating: 4.7,
      reviews: 89,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "City Apartment",
      location: "Kathmandu",
      price: 1599,
      rating: 4.8,
      reviews: 203,
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      title: "Lakeside Retreat",
      location: "Pokhara",
      price: 2499,
      rating: 4.9,
      reviews: 156,
    },
  ];

  return (
    <section className="properties" id="properties">
      <div className="container">
        <div className="section-header">
          <h2>Featured Properties</h2>
          <p>Handpicked rentals for your next vacation</p>
        </div>
        <div className="properties-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>
              <div className="property-image">
                <img src={property.image} alt={property.title} />
                <div className="property-price">Rs.{property.price}/night</div>
              </div>
              <div className="property-info">
                <h3>{property.title}</h3>
                <p className="property-location">{property.location}</p>
                <div className="property-rating">
                  <span className="stars">
                    {"★".repeat(Math.floor(property.rating))}
                  </span>
                  <span className="rating-value">{property.rating}</span>
                  <span className="reviews">({property.reviews} reviews)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="properties-cta">
          <a href="#properties" className="btn-primary">
            View All Properties
          </a>
        </div>
      </div>
    </section>
  );
};

export default Properties;
