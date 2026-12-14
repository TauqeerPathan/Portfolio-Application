import React from "react";
import { Coffee, Server, Globe, Database, Code2, Layers } from "lucide-react";

import "./TechnicalExpertise.css";

const expertise = [
  {
    icon: Coffee,
    category: "Programming",
    title: "Java Development",
    description:
      "Understanding Java fundamentals and object-oriented programming concepts.",
    topics: [
      "Core Java",
      "OOP Concepts",
      "Collections",
      "Exception Handling",
      "Multithreading",
      "JDBC",
    ],
  },
  {
    icon: Server,
    category: "Backend Development",
    title: "Spring Ecosystem",
    description:
      "Developing backend applications and RESTful services using Java technologies.",
    topics: [
      "Spring Boot",
      "Spring MVC",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
    ],
  },
  {
    icon: Globe,
    category: "Frontend Development",
    title: "Web Development",
    description:
      "Building responsive and interactive user interfaces for web applications.",
    topics: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    icon: Database,
    category: "Database Management",
    title: "Data Management",
    description:
      "Working with relational databases, SQL queries, and application data.",
    topics: ["MySQL", "SQL", "Database Design", "Joins", "CRUD Operations"],
  },
  {
    icon: Code2,
    category: "Development Practices",
    title: "Programming Practices",
    description:
      "Applying programming fundamentals to write structured and maintainable code.",
    topics: ["Git", "GitHub", "Debugging", "OOP Principles", "Problem Solving"],
  },
  {
    icon: Layers,
    category: "Software Architecture",
    title: "Application Architecture",
    description:
      "Understanding how different application components communicate and work together.",
    topics: [
      "MVC Architecture",
      "Microservices Concepts",
      "Client-Server Architecture",
      "API Integration",
    ],
  },
];

function TechnicalExpertise() {
  return (
    <section className="section expertise-section reveal" id="expertise">
      <div className="section-title">
        <span className="eyebrow">02 / TECHNICAL EXPERTISE</span>

        <h2>What I know and work with</h2>

        <p>
          My technical knowledge across programming, backend development,
          frontend technologies, databases, and software architecture.
        </p>
      </div>

      <div className="expertise-grid">
        {expertise.map((item, index) => {
          const Icon = item.icon;

          return (
            <article className="expertise-card" key={item.title}>
              <div className="expertise-card-top">
                <div className="expertise-icon">
                  <Icon size={23} />
                </div>

                <span className="expertise-number">0{index + 1}</span>
              </div>

              <span className="expertise-category">{item.category}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="expertise-topics">
                {item.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TechnicalExpertise;
