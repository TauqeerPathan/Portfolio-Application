import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "../../data/profile";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "About",
    "Expertise",
    "Skills",
    "Projects",
    "Experience",
    "Education",
    "Certifications",
    // "Achievements",
    "GitHub",
    "Resume",
    "Contact",
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}>
        <span className="brand-mark">TP</span>
        <span>{profile.name}</span>
      </a>

      <button
        className="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={menuOpen ? "nav open" : "nav"}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
            {item}
          </a>
        ))}

        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

export default Header;
