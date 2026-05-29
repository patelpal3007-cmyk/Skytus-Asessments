import React from "react";

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Bootstrap",
    "GitHub",
  ];

  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skill-box">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;