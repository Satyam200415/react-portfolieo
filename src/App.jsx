import React from "react";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#resume">Resume</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

function App() {
  return (
    <div>
      <Navbar />

      <section id="about">
        <h2>About Me</h2>
        <p>
          I am a React Developer passionate about building modern and responsive web applications.
        </p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul>
          <li>Weather Dashboard</li>
          <li>Shopping Cart App</li>
          <li>Movie Search App</li>
        </ul>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <p>React, JavaScript, HTML, CSS</p>
      </section>

      <section id="resume">
        <h2>Resume</h2>
        <a href="#">Download Resume</a>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: example@email.com</p>
      </section>
    </div>
  );
}
export default App;