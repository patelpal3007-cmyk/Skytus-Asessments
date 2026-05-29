import React from "react";

function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      desc: "Responsive shopping website built with React featuring product filtering, cart and checkout UI.",
      tech: ["React", "Redux", "Tailwind"],
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Weather App",
      desc: "Real-time weather application using OpenWeather API with city search and forecast.",
      tech: ["React", "API", "CSS"],
      image:
        "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Todo App",
      desc: "Task management app with add, edit, delete and local storage support.",
      tech: ["React", "LocalStorage", "JavaScript"],
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="project-title">
        <span>MY WORK</span>
        <h2>Projects</h2>
        <p>Here are some of the projects I've built.</p>
      </div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <div className="tech-stack">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

              <div className="project-buttons">
                <button className="live-btn">Live Demo</button>

                <button className="github-btn">GitHub</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;