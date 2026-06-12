import React from "react";

function Header() {
  return (
    <header className="navbar">
      <div className="logo">DreamCars</div>

      <nav>
        <a href="#home">Home</a>
        <a href="#cars">Cars</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;