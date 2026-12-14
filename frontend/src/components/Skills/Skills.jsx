import React from "react";
import { profile } from "../../data/profile";
import "./Skills.css";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Skills() {
  return (
    <section className="section skills-section reveal" id="skills">
      <SectionTitle
        eyebrow="02 / TECH STACK"
        title="Tools I work with"
        text="Technologies and concepts I have been learning and applying in projects."
      />

      <div className="skills-grid">
        {profile.skills.map((group, index) => (
          <article className="skill-card" key={group.group}>
            <div className="skill-number">0{index + 1}</div>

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
  );
}

export default Skills;
