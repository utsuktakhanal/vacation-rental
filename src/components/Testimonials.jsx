// components/Testimonials.js
import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Karki",
      location: "Lalitpur, Nepal",
      text: "The beach villa was absolutely stunning! The photos don't do it justice. We had an amazing family vacation.",
      rating: 5,
    },
    {
      id: 2,
      name: "Rajesh Thapa",
      location: "Bhaktapur, Nepal",
      text: "Booking was seamless and the property exceeded our expectations. Will definitely use this service again!",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Davis",
      location: "Portland",
      text: "The mountain cabin was the perfect getaway. Cozy, clean, and in a beautiful location. Highly recommended!",
      rating: 4,
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>What Our Guests Say</h2>
          <p>Real reviews from real guests</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div className="testimonial-card" key={testimonial.id}>
              <div className="testimonial-rating">
                {"★".repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
