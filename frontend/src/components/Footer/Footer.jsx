import React from "react";

import { profile } from "../../data/profile";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href="#home">
        <span className="brand-mark">TP</span>
        <span>{profile.name}</span>
      </a>

      <span>Designed & built with React.js</span>

      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
    </footer>
  );
}

export default Footer;
