import React from "react";
import useSEO from "../components/useSEO.js";
import CTAButtons from "../components/CTAButtons.jsx";

export default function About() {
  useSEO(
    "About THS Systems | Home-Based IT Services in Chidambaram",
    "THS Systems is a home-based IT services provider supporting homes, students, institutions, and businesses in Chidambaram and nearby areas."
  );

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">About Us</span>
        <h1>About THS Systems</h1>
        <p style={{ maxWidth: 720 }}>
          THS Systems is a home-based IT services provider supporting homes, students, educational
          institutions, and small businesses in Chidambaram and nearby areas.
        </p>
        <p style={{ maxWidth: 720 }}>
          We started with computer and laptop repair, and have grown into a broader IT solutions
          provider — covering networking, cloud, servers, storage, cybersecurity, website development,
          and final-year academic project guidance.
        </p>

        <h2 style={{ marginTop: 40 }}>Our Approach</h2>
        <p style={{ maxWidth: 720 }}>
          We believe good IT support is practical, honest, and easy to reach. Whether it's a laptop that
          won't start, a home network that keeps dropping, or a student who needs guidance on a
          final-year project, we focus on solving the actual problem — not selling unnecessary services.
        </p>

        <div className="grid grid-2" style={{ marginTop: 32 }}>
          <div className="card">
            <h3>Our Service Model</h3>
            <ul className="check-list">
              <li>Doorstep support, where offered, for hands-on issues</li>
              <li>Remote technical support for issues that don't require an in-person visit</li>
              <li>Direct communication by phone and WhatsApp — no long call centers or ticket queues</li>
            </ul>
          </div>
          <div className="card">
            <h3>Who We Work With</h3>
            <p>Home users, students, educational institutions, and small businesses across Chidambaram and nearby areas.</p>
          </div>
        </div>

        <div style={{ marginTop: 40 }}>
          <CTAButtons />
        </div>
      </div>
    </section>
  );
}
