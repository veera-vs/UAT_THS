import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "./Button.jsx";
import { site } from "../siteConfig.js";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/final-year-projects", label: "Final Year Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" }
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">TS</span>
          <span>
            {site.name}
            <span className="tagline">{site.slogan}</span>
          </span>
        </NavLink>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav aria-label="Primary">
          <ul id="primary-navigation" className={`nav-links ${open ? "open" : ""}`}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-cta">
          <Button variant="primary" href={`tel:${site.phoneTel}`} ariaLabel="Call THS Systems">
            Call Now
          </Button>
        </div>
      </div>
    </header>
  );
}
