import React, { useState } from "react";

function Navbar({ toggleTheme }) {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">Pal Patel' Portfolio
        
      </h2>

      <div className={menu ? "nav-links active" : "nav-links"}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="buttons">
        <button className="theme-btn" onClick={toggleTheme}>
          🌙
        </button>

        <button className="menu-btn" onClick={() => setMenu(!menu)}>
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;