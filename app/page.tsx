

"use client";

import { useState } from "react";
export default function Home() {

  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">WAQAS.</h2>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
          <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      {/* HOME */}
      <section className="hero" id="home">
        <img
          src="/waqas.jpeg"
          alt="Waqas Najam"
          className="profile-img"
        />

        <p className="welcome">WELCOME TO MY PORTFOLIO</p>
        <h1><span>Waqas Najam</span></h1>
        <h2>I'm a Web Developer</h2>

        <p>
          I create modern and beautiful websites using Next.js
          and web technologies.
        </p>

        <div className="hero-buttons">
          <a href="#about" className="hero-btn primary-btn">About Me</a>
          <a href="#skills" className="hero-btn secondary-btn">My Skills</a>
        </div>

        <a href="#contact" className="btn">Contact Me</a>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            Hello! My name is Waqas Najam. I am a beginner Web
            Developer. I enjoy creating modern, responsive and
            user-friendly websites using Next.js, HTML, CSS and JavaScript.
          </p>
          <p>
            My goal is to become a professional Full Stack Web Developer.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills-container">
          {[
            { name: "HTML", level: "Beginner" },
            { name: "CSS", level: "Beginner" },
            { name: "JavaScript", level: "Learning" },
            { name: "Next.js", level: "Learning" },
            { name: "React", level: "Learning" },
            { name: "WordPress", level: "Learning" },
          ].map((skill) => (
            <div className="skill-card" key={skill.name}>
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div className="skill-progress"></div>
              </div>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <div className="projects-container">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>My personal portfolio website built with Next.js and CSS.</p>
            <span>HTML | CSS | Next.js</span>
          </div>

          <div className="project-card">
            <h3>Online Store</h3>
            <p>A modern online shopping website design.</p>
            <span>WordPress | CSS</span>
          </div>

          <div className="project-card">
            <h3>Web Design</h3>
            <p>Creative and responsive website layouts.</p>
            <span>HTML | CSS</span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>

        <div className="contact-card">
          <p>Let's work together!</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `mailto:wk0320716.com?subject=Portfolio Contact&body=${encodeURIComponent(message)}`;
            }}
          >
            <textarea
              placeholder="Write your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <button type="submit" className="btn">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <h2>WAQAS<span>.</span></h2>

          <p>
            Creating modern digital experiences with creativity and passion.
          </p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Waqas Najam. All Rights Reserved.</p>
          <p>Designed & Built by Waqas</p>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <a
        href="#home"
        className="back-to-top"
        aria-label="Back to top"
        title="Back to Top"
      >
        ↑
      </a>
    </main>
  );
}

