import React from "react";
import { Trophy, GraduationCap, Award, ArrowUpRight } from "lucide-react";

import { profile } from "../../data/profile";
import "./Achievements.css";

const icons = {
  Education: GraduationCap,
  "Professional Development": Award,
  Achievement: Trophy,
};

function Achievements() {
  const achievements = profile.achievements || [];

  return (
    <section className="section achievements-section reveal" id="achievements">
      <div className="section-title">
        <span className="eyebrow">MILESTONES & RECOGNITION</span>
        <h2>Achievements</h2>
        <p>
          A collection of my academic milestones, professional development, and
          learning accomplishments.
        </p>
      </div>

      {achievements.length > 0 ? (
        <div className="achievements-grid">
          {achievements.map((item, index) => {
            const Icon = icons[item.category] || Trophy;

            return (
              <article className="achievement-card" key={index}>
                <div className="achievement-top">
                  <div className="achievement-icon">
                    <Icon size={22} />
                  </div>

                  <span className="achievement-year">{item.year}</span>
                </div>

                <span className="achievement-category">{item.category}</span>

                <h3>{item.title}</h3>

                <h4>{item.organization}</h4>

                <p>{item.description}</p>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="achievement-link"
                  >
                    View Credential <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <p className="achievement-empty">Achievements will be added here.</p>
      )}
    </section>
  );
}

export default Achievements;
