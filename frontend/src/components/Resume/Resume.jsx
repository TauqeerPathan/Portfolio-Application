import React from "react";
import { FileText, Download, ExternalLink, ArrowUpRight } from "lucide-react";

import { trackEvent } from "../../utils/analytics";
import "./Resume.css";

function Resume() {
  const resumePath = "/resume.pdf";

  return (
    <section className="section resume-section reveal" id="resume">
      <div className="resume-container">
        <div className="resume-content">
          <span className="eyebrow">MY PROFESSIONAL PROFILE</span>

          <h2>
            Interested in my
            <span> professional journey?</span>
          </h2>

          <p>
            Explore my resume to learn more about my education, technical
            skills, training, projects, and experience as an aspiring Java Full
            Stack Developer.
          </p>

          <div className="resume-actions">
            <a
              href={resumePath}
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
              onClick={() =>
                trackEvent("resume_view", {
                  file_name: "Tauqeer_Pathan_Resume.pdf",
                })
              }
            >
              <ExternalLink size={16} />
              View Resume
            </a>

            <a
              href={resumePath}
              download="Tauqeer_Pathan_Resume.pdf"
              className="button button-outline"
              onClick={() =>
                trackEvent("resume_download", {
                  file_name: "Tauqeer_Pathan_Resume.pdf",
                })
              }
            >
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>

        <div className="resume-visual">
          <div className="resume-document">
            <div className="resume-document-icon">
              <FileText size={38} />
            </div>

            <span className="resume-document-label">CURRICULUM VITAE</span>

            <h3>Tauqeer Pathan</h3>

            <p>Java Full Stack Developer</p>

            <div className="resume-line resume-line-long" />
            <div className="resume-line resume-line-medium" />
            <div className="resume-line resume-line-short" />

            <div className="resume-document-footer">
              <span>PROFESSIONAL RESUME</span>
              <ArrowUpRight size={17} />
            </div>
          </div>

          <div className="resume-decoration resume-decoration-one" />
          <div className="resume-decoration resume-decoration-two" />
        </div>
      </div>
    </section>
  );
}

export default Resume;
