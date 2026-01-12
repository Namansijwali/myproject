import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import portfolioData from "./data/portfolioData";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const { personal, skills, projects, education, certifications } = portfolioData;

  // scroll maintainence ke liye
  useEffect(() => {
    const handleScroll = () => {
      const homeSection = document.getElementById('home');
      const projectsSection = document.getElementById('projects');
      const skillsSection = document.getElementById('skills');
      const contactSection = document.getElementById('contact');
      
      const scrollPosition = window.scrollY + 100;
      
      if (contactSection && scrollPosition >= contactSection.offsetTop) {
        setActiveSection('contact');
      } else if (skillsSection && scrollPosition >= skillsSection.offsetTop) {
        setActiveSection('skills');
      } else if (projectsSection && scrollPosition >= projectsSection.offsetTop) {
        setActiveSection('projects');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <div className="app">
      {/* Navigation - Blue underline scroll se update hoga */}
      <nav className="navbar">
        <div className="nav-logo" onClick={() => {
          setActiveSection("home");
          document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
        }}>
          <span className="logo-text">Naman</span>
        </div>
        <div className="nav-links">
          <button
            className={`nav-link ${activeSection === "home" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("home");
              document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Home
          </button>
          
          <button
            className={`nav-link ${activeSection === "projects" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("projects");
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Projects
          </button>
          
          <button
            className={`nav-link ${activeSection === "skills" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("skills");
              document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Skills
          </button>
          
          <button
            className={`nav-link ${activeSection === "contact" ? "active" : ""}`}
            onClick={() => {
              setActiveSection("contact");
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero">
        <div className="container">
        <div style={{
  textAlign: 'center', 
  marginBottom: '1rem',  // ✅ YEH CHANGE KARO: 2rem se 1rem
  marginTop: '20px'      // ✅ YEH ADD KARO: Top se thoda space
}}>
  <div style={{
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '4px solid #4285F4',
    margin: '0 auto',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
  }}>
    <img 
      src="/images/Naman.jpeg" 
      alt="Naman Sijwali"
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }}
    />
  </div>
</div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-content center-content"
          >
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">{personal.name}</h1>
            <h2 className="hero-title">{personal.title}</h2>
            <p className="hero-bio">{personal.bio}</p>
            
            <div className="hero-buttons">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                onClick={() => {
                  setActiveSection("projects");
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View My Work
              </motion.button>
              <motion.a
                href="/resume.pdf" 
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">My recent work and experiments</p>
          </div>
          
          {projects.length > 0 ? (
            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="project-card"
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <motion.a
                      href={project.link}
                      whileHover={{ x: 5 }}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project →
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="empty-projects">
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="empty-state"
              >
                <div className="empty-icon">🚀</div>
                <h3>Projects Coming Soon</h3>
                <p>Add your projects in portfolioData.js file</p>
                <p className="empty-hint">
                  Edit <code>src/data/portfolioData.js</code> to add your projects
                </p>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">Tools and technologies I work with</p>
          </div>
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="skill-card"
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3 className="skill-name">{skill.name}</h3>
                <div className="skill-level">
                  <div className="skill-bar">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="skill-progress"
                    />
                  </div>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="section education">
        <div className="container">
          <div className="education-grid">
            <div className="education-section">
              <h3 className="subsection-title">Education</h3>
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="education-card"
                >
                  <h4>{edu.degree}</h4>
                  <p className="institution">{edu.institution}</p>
                  <p className="year">{edu.year}</p>
                  {edu.details && (
                    <ul className="details-list">
                      {edu.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="cert-section">
              <h3 className="subsection-title">Certifications</h3>
              {certifications.length > 0 ? (
                certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="cert-card"
                  >
                    <h4>{cert.name}</h4>
                    <p className="issuer">{cert.issuer}</p>
                    <span className="cert-year">{cert.year}</span>
                  </motion.div>
                ))
              ) : (
                <div className="cert-card">
                  <p>Add your certifications in portfolioData.js</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Let's work together</p>
          </div>
          
          <div className="contact-grid">
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ scale: 1.05 }}
              className="contact-card"
            >
              <div className="contact-icon">📧</div>
              <div className="contact-info">
                <p className="contact-label">Email</p>
                <p className="contact-value">{personal.email}</p>
              </div>
            </motion.a>
            
            <motion.a
              href={`tel:${personal.phone}`}
              whileHover={{ scale: 1.05 }}
              className="contact-card"
            >
              <div className="contact-icon">📱</div>
              <div className="contact-info">
                <p className="contact-label">Phone</p>
                <p className="contact-value">{personal.phone}</p>
              </div>
            </motion.a>
            
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div className="contact-info">
                <p className="contact-label">Location</p>
                <p className="contact-value">{personal.location}</p>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            {personal.github && (
              <motion.a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="social-link"
              >
                GitHub
              </motion.a>
            )}
            {personal.linkedin && (
              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="social-link"
              >
                LinkedIn
              </motion.a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p className="footer-note">Built with React & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}

export default App;