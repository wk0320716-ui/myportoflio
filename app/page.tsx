

"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Scene3D from "./components/Scene";

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    { name: "HTML", level: "Beginner" },
    { name: "CSS", level: "Beginner" },
    { name: "JavaScript", level: "Learning" },
    { name: "Next.js", level: "Learning" },
    { name: "React", level: "Learning" },
    { name: "WordPress", level: "Learning" },
  ];

  return (
    <main>
      {/* NAVBAR */}
      <motion.nav
        className="navbar"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 className="logo" whileHover={{ scale: 1.08 }}>
          WAQAS.
        </motion.h2>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map(
            (item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              </motion.li>
            )
          )}
        </ul>
      </motion.nav>

      {/* HOME */}
      <section className="hero" id="home">
        <motion.img
          src="/waqas.jpeg"
          alt="Waqas Najam"
          className="profile-img"
          initial={{ opacity: 0, scale: 0.65, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 2 }}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Scene3D />
        </motion.div>

        <motion.p
          className="welcome"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          WELCOME TO MY PORTFOLIO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span>Waqas Najam</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          I'm a Web Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          I create modern and beautiful websites using Next.js
          and web technologies.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <a href="#about" className="hero-btn primary-btn">About Me</a>
          <a href="#skills" className="hero-btn secondary-btn">My Skills</a>
        </motion.div>

        <motion.a
          href="#contact"
          className="btn"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Me
        </motion.a>
      </section>

      {/* ABOUT */}
      <motion.section
        id="about"
        className="section"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 variants={reveal}>About Me</motion.h2>

        <motion.div className="about-content" variants={reveal}>
          <p>
            Hello! My name is Waqas Najam. I am a beginner Web
            Developer. I enjoy creating modern, responsive and
            user-friendly websites using Next.js, HTML, CSS and JavaScript.
          </p>
          <p>
            My goal is to become a professional Full Stack Web Developer.
          </p>
        </motion.div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={reveal}
      >
        <motion.h2 variants={reveal}>My Skills</motion.h2>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div className="skill-progress"></div>
              </div>
              <p>{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={reveal}
      >
        <motion.h2 variants={reveal}>My Projects</motion.h2>

        <div className="projects-container">
          {[
            {
              title: "Portfolio Website",
              description:
                "My personal portfolio website built with Next.js and CSS.",
              tools: "HTML | CSS | Next.js",
            },
            {
              title: "Online Store",
              description: "A modern online shopping website design.",
              tools: "WordPress | CSS",
            },
            {
              title: "Web Design",
              description: "Creative and responsive website layouts.",
              tools: "HTML | CSS",
            },
          ].map((project, index) => (
            <motion.div
              className="project-card"
              key={project.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span>{project.tools}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reveal}
      >
        <motion.h2 variants={reveal}>Contact Me</motion.h2>

        <motion.div className="contact-card" variants={reveal}>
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

            <motion.button
              type="submit"
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.section>

      {/* FOOTER */}
      <motion.footer
        className="footer"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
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
      </motion.footer>

      {/* BACK TO TOP */}
      <motion.a
        href="#home"
        className="back-to-top"
        aria-label="Back to top"
        title="Back to Top"
        whileHover={{ scale: 1.15, y: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        ↑
      </motion.a>
    </main>
  );
}
