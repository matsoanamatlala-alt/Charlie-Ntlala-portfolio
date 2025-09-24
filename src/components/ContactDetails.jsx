import React from "react";
import "./ContactDetails.css";

function ContactDetails() {
  return (
    <section className="contact-details">
      <h2>Get in Touch</h2>
      <div className="details-container">
        <div className="detail-card">
          <h3>Email</h3>
          <a href="mailto:charlie@example.com">sntlala18@gmail.com</a>
        </div>
        <div className="detail-card">
          <h3>Phone / WhatsApp</h3>
          <a href="tel:+26612345678">+266 69256516/59107549</a>
          <a
            href="https://wa.me/+266 69256516/59107549"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
        <div className="detail-card">
          <h3>Facebook</h3>
          <a
            href="https://web.facebook.com/kingdom.tech.Innovations"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit My Page
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactDetails;
