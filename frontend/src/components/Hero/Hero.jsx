import React from "react";
import { ArrowDown, ArrowUpRight, Code2, Mail, MapPin } from "lucide-react";

import { profile } from "../../data/profile";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero reveal" id="home">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-content">
        <div className="availability">
          <span className="pulse"></span>
          OPEN TO OPPORTUNITIES
        </div>

        <p className="hero-kicker">HELLO, I'M</p>

        <h1>
          {profile.name.split(" ")[0]}{" "}
          <span>{profile.name.split(" ").slice(1).join(" ")}</span>
        </h1>

        <h2>
          Building the web, <span>one solution at a time.</span>
        </h2>

        <p className="hero-description">{profile.summary}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>

          <a className="button button-outline" href="#contact">
            Get in touch <Mail size={16} />
          </a>
        </div>

        <div className="hero-meta">
          <span>
            <MapPin size={15} />
            {profile.location}
          </span>

          <span>
            <Code2 size={15} />
            Java · Spring Boot · React
          </span>
        </div>
      </div>

      <div className="hero-card">
        <div className="terminal-top">
          <span></span>
          <span></span>
          <span></span>
          <small>developer.java</small>
        </div>

        <div className="code-window">
          <p>
            <span className="code-purple">public class</span>{" "}
            <span className="code-blue">Developer</span> {"{"}
          </p>

          <p className="indent">
            <span className="code-purple">String</span> role ={" "}
            <span className="code-green">"Full Stack"</span>;
          </p>

          <p className="indent">
            <span className="code-purple">String</span> backend ={" "}
            <span className="code-green">"Spring Boot"</span>;
          </p>

          <p className="indent">
            <span className="code-purple">String</span> frontend ={" "}
            <span className="code-green">"React.js"</span>;
          </p>

          <p className="indent">
            <span className="code-purple">String</span> database ={" "}
            <span className="code-green">"MySQL"</span>;
          </p>

          <p className="indent">
            <span className="code-purple">boolean</span> learning ={" "}
            <span className="code-orange">true</span>;
          </p>

          <p>{"}"}</p>

          <div className="terminal-status">
            <span className="pulse"></span>
            Always learning. Always building.
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export default Hero;
