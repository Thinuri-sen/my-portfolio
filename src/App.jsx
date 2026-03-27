import React from 'react';
import './App.css';

const App = () => {
  const projects = [
    {
      title: "E-Channeling System",
      stack: "Java, HTML, CSS, MySQL",
      description:
        "A web-based appointment management platform with secure authentication, role-based dashboards for doctors and patients, and real-time scheduling.",
      github: "https://github.com/Thinuri-sen",
      icon: "fas fa-hospital-user"
    },
    {
      title: "Tour Management System",
      stack: "MongoDB, Express.js, React, Node.js",
      description:
        "Full-stack responsive application for managing outdoor adventures, tour bookings, dynamic itineraries, and admin panel for real-time updates.",
      github: "https://github.com/Thinuri-sen",
      icon: "fas fa-tree"
    },
    {
      title: "Factory Management System",
      stack: "MongoDB, Express.js, React, Node.js",
      description:
        "Comprehensive solution for overseeing machinery, employee shifts, inventory, and automated task allocation — increasing operational efficiency.",
      github: "https://github.com/Thinuri-sen",
      icon: "fas fa-industry"
    },
  ];

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo-area">
          <div className="logo-icon">TJ</div>
          <span className="logo-text">Thinuri Jayakody</span>
        </div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-image-wrapper">
            <div className="profile-image-container">
              <img
                src="/profile.png"
                alt="Thinuri Jayakody"
                className="profile-image"
              />
              <div className="profile-image-glow"></div>
            </div>
          </div>

          <div className="hero-text">
            <div className="badge-group">
              <span className="tag-modern">
                <i className="fas fa-graduation-cap"></i> IT Undergraduate @ SLIIT
              </span>
              <span className="tag-modern">
                <i className="fab fa-react"></i> MERN Stack Developer
              </span>
            </div>

            <h1>
              Building digital
              <br />
              solutions with <span className="hero-highlight">precision</span> & purpose
            </h1>

            <div className="hero-description">
              I'm Thinuri Jayakody — a passionate full-stack developer specializing in building scalable web applications,
              clean architectures, and intuitive user experiences.
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                <i className="fas fa-arrow-down"></i> View Projects
              </a>

              <a href="/ThinuriCV.pdf" download className="btn btn-outline">
                <i className="fas fa-download"></i> Download CV
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-card">
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm currently pursuing a BSc (Hons) in Information Technology at <strong>SLIIT</strong>,
              with a strong focus on modern web development and software engineering principles.
            </p>

            <p>
              With expertise in the MERN stack and a keen eye for UI/UX, I transform complex requirements into
              efficient, scalable applications. My approach combines clean code practices with user-centric design.
            </p>

            <div className="skills-list">
              <span><i className="fab fa-react"></i> React.js</span>
              <span><i className="fab fa-node-js"></i> Node.js</span>
              <span><i className="fas fa-database"></i> MongoDB</span>
              <span><i className="fas fa-code"></i> REST APIs</span>
              <span><i className="fas fa-palette"></i> UI/UX Design</span>
              <span><i className="fas fa-chart-line"></i> Agile Methodology</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <h2 className="section-title">Featured Projects</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <div className="project-icon">
                <i className={project.icon}></i>
              </div>
              <h3>{project.title}</h3>
              <div className="stack">{project.stack}</div>
              <p>{project.description}</p>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="github-link"
              >
                View on GitHub <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section-card">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p><i className="fas fa-envelope"></i> thinurijayakody@gmail.com</p>
            <p><i className="fas fa-phone-alt"></i> +94 71 062 1975</p>
            <p><i className="fab fa-github"></i> github.com/Thinuri-sen</p>
            <p><i className="fab fa-linkedin"></i> linkedin.com/in/thinuri-jayakody</p>

            <div className="social-links">
              <a href="https://github.com/Thinuri-sen" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/thinuri-jayakody" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          <form
            action="https://formsubmit.co/thinurijayakody@gmail.com"
            method="POST"
            className="contact-form"
          >
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_subject" value="New Portfolio Message from Thinuri's site" />
            <input type="hidden" name="_next" value="http://localhost:5173/" />

            <div className="form-group">
              <input type="text" name="name" placeholder="Full name" required />
            </div>

            <div className="form-group">
              <input type="email" name="email" placeholder="Email address" required />
            </div>

            <div className="form-group">
              <textarea name="message" placeholder="Your message" rows="4" required></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              <i className="fas fa-paper-plane"></i> Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Thinuri Jayakody — Built with <i className="fas fa-heart"></i> React
        </p>
      </footer>
    </div>
  );
};

export default App;