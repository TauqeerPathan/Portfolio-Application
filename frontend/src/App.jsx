import { useState } from "react";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
  GraduationCap,
  BriefcaseBusiness,
  Terminal,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { profile } from "./data/profile";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });

  const nav = ["About", "Skills", "Projects", "Education", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  async function submitContact(e) {
    e.preventDefault();
    setStatus({ type: "loading", text: "Sending your message..." });
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(data.message || "Could not send message.");
      setStatus({
        type: "success",
        text: "Message sent successfully. Thank you!",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        text: `${err.message} You can also contact me directly by email.`,
      });
    }
  }

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">TP</span>
          <span>{profile.name}</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>
          <div className="hero-content">
            <div className="availability">
              <span className="pulse"></span> OPEN TO OPPORTUNITIES
            </div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>
              {profile.name.split(" ")[0]}{" "}
              <span>{profile.name.split(" ").slice(1).join(" ")}</span>
            </h1>
            <h2>
              Building the web, <span>one solution at a time.</span>
            </h2>
            <p className="hero-description">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-outline" href="#contact">
                Get in touch <Mail size={16} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={15} />
                {profile.location}
              </span>
              <span>
                <Code2 size={15} />
                Java · Spring Boot · React
              </span>
            </div>
          </div>
          <div className="hero-card">
            <div className="terminal-top">
              <span></span>
              <span></span>
              <span></span>
              <small>developer.java</small>
            </div>
            <div className="code-window">
              <p>
                <span className="code-purple">public class</span>{" "}
                <span className="code-blue">Developer</span> {"{"}
              </p>
              <p className="indent">
                <span className="code-purple">String</span> role ={" "}
                <span className="code-green">"Full Stack"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">String</span> backend ={" "}
                <span className="code-green">"Spring Boot"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">String</span> frontend ={" "}
                <span className="code-green">"React.js"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">String</span> database ={" "}
                <span className="code-green">"MySQL"</span>;
              </p>
              <p className="indent">
                <span className="code-purple">boolean</span> learning ={" "}
                <span className="code-orange">true</span>;
              </p>
              <p>{"}"}</p>
              <div className="terminal-status">
                <span className="pulse"></span> Always learning. Always
                building.
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            <ArrowDown size={16} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section about-section" id="about">
          <SectionTitle
            eyebrow="01 / ABOUT ME"
            title="A little about my journey"
            text="Focused on learning, building and growing as a software developer."
          />
          <div className="about-grid">
            <div className="about-copy">
              <h3>
                Turning ideas into <span>working applications.</span>
              </h3>
              <p>{profile.summary}</p>
              <p>
                I enjoy understanding how applications work end-to-end — from
                designing a clean user interface to creating REST APIs and
                managing data in a relational database. I am continuously
                strengthening my development and problem-solving skills.
              </p>
              <div className="social-links">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <Code2 />
                <strong>Java</strong>
                <span>Backend development</span>
              </div>
              <div className="stat-card">
                <Terminal />
                <strong>React.js</strong>
                <span>Frontend development</span>
              </div>
              <div className="stat-card">
                <Database />
                <strong>Oracle</strong>
                <span>Data management</span>
              </div>
              <div className="stat-card">
                <Database />
                <strong>MySQL</strong>
                <span>Data management</span>
              </div>
              <div className="stat-card">
                <GraduationCap />
                <strong>MCA</strong>
                <span>Currently pursuing</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionTitle
            eyebrow="02 / TECH STACK"
            title="Tools I work with"
            text="Technologies and concepts I have been learning and applying in projects."
          />
          <div className="skills-grid">
            {profile.skills.map((group, i) => (
              <article className="skill-card" key={group.group}>
                <div className="skill-number">0{i + 1}</div>
                <h3>{group.group}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <SectionTitle
            eyebrow="03 / SELECTED WORK"
            title="Projects & practice"
            text="A look at the applications I have worked on and the technologies behind them."
          />
          <div className="project-list">
            {profile.projects.map((project, i) => (
              <article className="project-card" key={project.title}>
                <div className="project-index">PROJECT / 0{i + 1}</div>
                <div className="project-main">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                    >
                      <Github />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live demo"
                      >
                        <ExternalLink />
                      </a>
                    )}
                  </div>
                </div>
                <ul className="project-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>
                      <CheckCircle2 size={15} />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="project-stack">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="project-note">
            Add your verified GitHub repository and live-demo links in{" "}
            <code>src/data/profile.js</code>.
          </p>
        </section>

        <section className="section education-section" id="education">
          <SectionTitle
            eyebrow="04 / BACKGROUND"
            title="Education & training"
            text="My academic journey and professional learning."
          />
          <div className="timeline">
            {profile.education.map((item, i) => (
              <div className="timeline-item" key={item.qualification}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                  <span className="result">{item.result}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="training-card">
            <div className="training-icon">
              <BriefcaseBusiness />
            </div>
            <div>
              <span className="eyebrow">PROFESSIONAL TRAINING</span>
              {profile.training.map((t) => (
                <div key={t.title}>
                  <h3>{t.title}</h3>
                  <p>
                    {t.organization} · {t.period}
                  </p>
                  <p>{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="contact-copy">
              <span className="eyebrow">05 / CONTACT</span>
              <h2>
                Have an opportunity
                <br />
                or an idea? <span>Let's connect.</span>
              </h2>
              <p>
                I'm interested in entry-level Java Full Stack Developer and
                Software Engineer opportunities. Feel free to reach out.
              </p>
              <div className="contact-details">
                <a href={`mailto:${profile.email}`}>
                  <Mail size={17} />
                  {profile.email}
                </a>
                <span>
                  <MapPin size={17} />
                  {profile.location}
                </span>
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <label>
                Your name
                <input
                  required
                  minLength="2"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                />
              </label>
              <label>
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Subject
                <input
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="What is this about?"
                />
              </label>
              <label>
                Message
                <textarea
                  required
                  minLength="10"
                  rows="4"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message..."
                />
              </label>
              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "Sending..." : "Send message"}{" "}
                <Send size={16} />
              </button>
              {status.text && (
                <p className={`form-status ${status.type}`} role="status">
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">TP</span>
          <span>{profile.name}</span>
        </a>
        <span>Designed & built with React.js</span>
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </>
  );
}

export default App;
