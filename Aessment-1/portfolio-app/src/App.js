import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  const projects = [
    {
      title: "E-Commerce Website",
      description: "Online shopping React app",
    },
    {
      title: "Weather App",
      description: "Weather checking application",
    },
  ];

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects projects={projects} />
      <Contact />
    </div>
  );
}

export default App;

