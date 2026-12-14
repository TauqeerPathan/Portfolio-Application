import React from "react";
import {
  Code2,
  Terminal,
  Database,
  GraduationCap,
  Github,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";

import { profile } from "../../data/profile";
import "./About.css";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section about-section reveal" id="about">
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
            designing a clean user interface to creating REST APIs and managing
            data in a relational database. I am continuously strengthening my
            development and problem-solving skills.
          </p>

          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={17} />
              GitHub
              <ArrowUpRight size={14} />
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={17} />
              LinkedIn
              <ArrowUpRight size={14} />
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
  );
}

export default About;
