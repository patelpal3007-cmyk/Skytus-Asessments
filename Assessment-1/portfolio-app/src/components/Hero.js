import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        {/* LEFT SIDE */}
        <div className="hero-text">

          <p className="intro">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm <span>Patel Pal</span>
          </h1>

          <h2>
            Frontend React Developer
          </h2>

          <p className="hero-description">
            I build responsive, modern and attractive web applications
            using React JS with beautiful UI design and smooth user
            experience.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="hero-image">

          <img
            src="/profile.jpeg"
            alt="Patel Pal"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;