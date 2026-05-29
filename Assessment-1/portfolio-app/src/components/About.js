import React from "react";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-card">
          <p className="section-tag">GET TO KNOW ME</p>

          <h2>About Me</h2>

          <p className="about-text">
            I am a passionate Frontend React JS Developer focused on creating
            responsive, attractive and user-friendly web applications. I enjoy
            turning ideas into clean, modern and professional websites.
          </p>

          <div className="about-info">
            <div>
              <h3>React JS</h3>
              <p>Frontend Development</p>
            </div>

            <div>
              <h3>UI Design</h3>
              <p>Modern Web Interfaces</p>
            </div>

            <div>
              <h3>Projects</h3>
              <p>Real World Practice</p>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}

export default About;