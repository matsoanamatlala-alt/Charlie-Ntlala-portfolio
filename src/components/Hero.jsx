import React from "react";
import "./Hero.css";
import myImage from "./assets/charlie.jpg"; // Make sure your image is in src/assets/

function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact-form");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I’m Charlie Ntlala</h1>
          <p>
            I teach practical IT classes — from Computer Basics to Web Development —
            designed to help you grow and succeed.
          </p>
          <button className="hero-button" onClick={scrollToContact}>
            Book a Class
          </button>
        </div>
        <div className="hero-image">
          <img src={myImage} alt="Charlie Ntlala" />
          <div className="hero-shape"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
