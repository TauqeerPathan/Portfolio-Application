import React from "react";
import { BriefcaseBusiness } from "lucide-react";

import { profile } from "../../data/profile";
import "./Education.css";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}\</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Education() {
  return (
    <section className="section education-section reveal" id="education">
      <SectionTitle
        eyebrow="04 / BACKGROUND"
        title="Education & training"
        text="My academic journey and professional learning."
      />
      <div className="timeline">
        {profile.education.map((item) => (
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

          {profile.training.map((training) => (
            <div key={training.title}>
              <h3>{training.title}</h3>

              <p>
                {training.organization} · {training.period}
              </p>

              <p>{training.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
