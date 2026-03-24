"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#szolgaltatasok", label: "Szolgáltatások" },
    { href: "#rolunk", label: "Rólunk" },
    { href: "#eredmenyek", label: "Eredmények" },
    { href: "#velemenyek", label: "Vélemények" },
    { href: "#csapat", label: "Csapatunk" },
    { href: "#kapcsolat", label: "Kapcsolat" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#" className="navbar-logo">
          <span className="navbar-logo-icon">🦷</span>
          DentArt
        </a>
        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#kapcsolat" className="navbar-cta">
              Időpontfoglalás
            </a>
          </li>
        </ul>
        <button className="mobile-menu-btn" aria-label="Menü">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
