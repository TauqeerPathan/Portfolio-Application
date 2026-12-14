import React from "react";
import { Award, ExternalLink } from "lucide-react";

import { profile } from "../../data/profile";
import "./Certifications.css";

function Certifications() {
  return (
    <section
      className="section certifications-section reveal"
      id="certifications"
    >
      <div className="section-title">
        <span className="eyebrow">07 / CERTIFICATIONS</span>

        <h2>Learning and certifications</h2>

        <p>
          Professional training and learning experiences that support my journey
          as a Java Full Stack Developer.
        </p>
      </div>

      <div className="certifications-grid">
        {profile.certifications.map((certification, index) => (
          <article className="certification-card" key={certification.title}>
            <div className="certification-top">
              <div className="certification-icon">
                <Award size={24} />
              </div>

              <span className="certification-number">0{index + 1}</span>
            </div>

            <span className="certification-period">{certification.period}</span>

            <h3>{certification.title}</h3>

            <h4>{certification.organization}</h4>

            <p>{certification.description}</p>

            {certification.credentialUrl && (
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="credential-link"
              >
                View Credential
                <ExternalLink size={14} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
