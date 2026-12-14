import React, { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";

import { profile } from "../../data/profile";
import { trackEvent } from "../../utils/analytics";
import "./Contact.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to send your message.");
      }

      // Track only successful form submissions.
      trackEvent("contact_form_submit", {
        form_name: "Portfolio Contact Form",
      });

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section contact-section reveal" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <SectionTitle
            eyebrow="05 / GET IN TOUCH"
            title="Let's build something together."
            text="Have an opportunity, project idea, or just want to connect? Feel free to send me a message."
          />

          <div className="contact-details">
            <a href={`mailto:${profile.email}`}>
              <Mail size={17} />
              {profile.email}
            </a>

            <span>
              <MapPin size={17} />
              {profile.location}
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your Name
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
              minLength={2}
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              placeholder="What is this regarding?"
              value={form.subject}
              onChange={handleChange}
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={form.message}
              onChange={handleChange}
              required
              minLength={10}
            />
          </label>

          <button
            type="submit"
            className="button button-primary submit-button"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
            <Send size={16} />
          </button>

          {status.message && (
            <p className={`form-status ${status.type}`}>{status.message}</p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
