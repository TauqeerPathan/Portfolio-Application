import React from "react";
import { Quote, MessageSquareQuote } from "lucide-react";

import { profile } from "../../data/profile";
import "./Testimonials.css";

function Testimonials() {
  const testimonials = profile.testimonials || [];

  return (
    <section className="section testimonials-section reveal" id="testimonials">
      <div className="section-title">
        <span className="eyebrow">FEEDBACK & RECOMMENDATIONS</span>
        <h2>Testimonials</h2>
        <p>
          Feedback and recommendations from people I've worked and learned with.
        </p>
      </div>

      {testimonials.length > 0 ? (
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={index}>
              <div className="testimonial-quote-icon">
                <Quote size={25} />
              </div>

              <p className="testimonial-message">"{item.message}"</p>

              <div className="testimonial-divider" />

              <div className="testimonial-person">
                <div className="testimonial-avatar">
                  {item.name?.charAt(0)?.toUpperCase() || "?"}
                </div>

                <div>
                  <h3>{item.name}</h3>
                  <p>{item.role}</p>
                  <span>{item.organization}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="testimonials-empty">
          <MessageSquareQuote size={28} />
          <h3>Recommendations Coming Soon</h3>
          <p>
            Genuine feedback from mentors and collaborators will be shared here.
          </p>
        </div>
      )}
    </section>
  );
}

export default Testimonials;
