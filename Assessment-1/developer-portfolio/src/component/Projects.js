import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Responsive portfolio using ReactJS"
    },
    {
      title: "Weather App",
      description: "Weather application using API"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;