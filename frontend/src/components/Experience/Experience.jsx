import React from "react";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";
import { profile } from "../../data/profile";
import "./Experience.css";

function Experience() {
  return (
    <section className="section experience-section reveal" id="experience">
      <div className="section-title">
        <span className="eyebrow">04 / EXPERIENCE</span>
        <h2>My professional journey</h2>
        <p>
          My practical learning, technical training, and development journey.
        </p>
      </div>

      <div className="experience-list">
        {profile.training.map((training) => (
          <article className="experience-card" key={training.title}>
            <div className="experience-icon">
              <GraduationCap size={22} />
            </div>

            <div className="experience-content">
              <span className="experience-period">{training.period}</span>

              <h3>{training.title}</h3>

              <h4>{training.organization}</h4>

              <p>{training.description}</p>

              <span className="experience-type">Professional Training</span>
            </div>
          </article>
        ))}

        <article className="experience-card">
          <div className="experience-icon">
            <BriefcaseBusiness size={22} />
          </div>

          <div className="experience-content">
            <span className="experience-period">Present</span>

            <h3>Java Full Stack Developer</h3>

            <h4>Personal Projects & Practical Learning</h4>

            <p>
              Building full-stack applications using Java, Spring Boot,
              React.js, and MySQL while strengthening backend development, REST
              API integration, and database management skills.
            </p>

            <span className="experience-type">Project Experience</span>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Experience;
