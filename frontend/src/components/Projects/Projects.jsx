import React from "react";
import { Github, ExternalLink, CheckCircle2 } from "lucide-react";

import { profile } from "../../data/profile";
import { trackEvent } from "../../utils/analytics";
import "./Projects.css";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Projects() {
  return (
    <section className="section projects-section reveal" id="projects">
      <SectionTitle
        eyebrow="03 / SELECTED WORK"
        title="Projects I've built"
        text="Practical applications where I apply my development skills."
      />

      <div className="project-list">
        {profile.projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-index">PROJECT / 0{index + 1}</div>

            <div className="project-main">
              <div>
                <span className="project-type">{project.type}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    onClick={() =>
                      trackEvent("project_click", {
                        project_name: project.title,
                        platform: "GitHub",
                      })
                    }
                  >
                    <Github />
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    onClick={() =>
                      trackEvent("project_click", {
                        project_name: project.title,
                        platform: "Live Demo",
                      })
                    }
                  >
                    <ExternalLink />
                  </a>
                )}
              </div>
            </div>

            <ul className="project-highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <CheckCircle2 size={16} />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="project-stack">
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <p className="project-note">
        More projects and updates will be added as I continue building. Project
        details are managed through <code>src/data/profile.js</code>.
      </p>
    </section>
  );
}

export default Projects;
