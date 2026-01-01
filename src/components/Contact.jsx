// components/Contact.js
import React from "react";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Contact Us</h2>
            <p>
              Have questions about our properties or need help with your
              booking? Get in touch with our team.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <h3>Email</h3>
                <p>info@vacationrental.com</p>
              </div>
              <div className="contact-item">
                <h3>Phone</h3>
                <p>+977 9800000000</p>
              </div>
              <div className="contact-item">
                <h3>Office Hours</h3>
                <p>Monday - Friday: 9am - 6pm</p>
                <p>Saturday: 10am - 4pm</p>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
