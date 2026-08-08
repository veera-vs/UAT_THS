import React from "react";
import { Link } from "react-router-dom";
import { site } from "../siteConfig.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4>{site.name}</h4>
          <p>{site.slogan}</p>
          <p>Home-based IT services for {site.serviceArea}.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p><Link to="/services">Services</Link></p>
          <p><Link to="/final-year-projects">Final Year Projects</Link></p>
          <p><Link to="/contact">Contact</Link></p>
          <p><Link to="/privacy-policy">Privacy Policy</Link></p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href={`tel:${site.phoneTel}`}>{site.phone}</a></p>
          <p><a href={site.whatsappLink}>WhatsApp: {site.whatsapp}</a></p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p>{site.serviceArea}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.name}. All rights reserved.</span>
        <span>Website domain: {site.domain}</span>
      </div>
    </footer>
  );
}
