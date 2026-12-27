

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">WAQAS.</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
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
          <p>My goal is to become a professional Full Stack Web Developer.</p>
        </div>
      </section>

      {/* SKILLS - ONLY ONE */}
      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="skills-container">
          <div className="skill-card">HTML</div>
          <div className="skill-card">CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">Next.js</div>
          <div className="skill-card">React</div>
          <div className="skill-card">WordPress</div>
        </div>
      </section>

      {/* PROJECTS - ONLY ONE */}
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

      {/* CONTACT - ONLY ONE */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <div className="contact-card">
          <p>Let's work together!</p>
          <p>Email: waqas@example.com</p>
          <a href="mailto:waqas@example.com" className="btn">
            Send Me Email
          </a>
        </div>
      </section>

      {/* FOOTER - ONLY ONE */}
      <footer className="footer">
        <h2>WAQAS.</h2>
        <p>Designed & Built by Waqas Najam</p>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="copyright">© 2026 Waqas Najam. All Rights Reserved.</p>
      </footer>

      <a href="#home" className="back-to-top">↑</a>
    </main>
  );
}
