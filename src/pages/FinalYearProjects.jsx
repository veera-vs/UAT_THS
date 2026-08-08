import React from "react";
import useSEO from "../components/useSEO.js";
import Button from "../components/Button.jsx";
import { site } from "../siteConfig.js";

const technologies = ["Python", "Java", "Web Development", "IoT (Internet of Things)", "AI / Machine Learning"];
const support = [
  "Project planning and scope guidance",
  "Development assistance",
  "Documentation support",
  "Presentation preparation",
  "Viva / defense preparation"
];

export default function FinalYearProjects() {
  useSEO(
    "Final Year Project Guidance in Chidambaram | THS Systems",
    "THS Systems supports final-year students with project planning, development assistance, documentation, and viva preparation for Python, Java, Web, IoT, and AI/ML projects."
  );

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">For Students</span>
        <h1>Final-Year Project Guidance</h1>
        <p style={{ maxWidth: 700 }}>
          THS Systems supports final-year students working on academic technology projects, with
          guidance across the technologies we support:
        </p>

        <div className="grid grid-3" style={{ marginTop: 20 }}>
          {technologies.map((t) => (
            <div className="card" key={t}>
              <h3>{t}</h3>
            </div>
          ))}
        </div>

        <h2 style={{ marginTop: 40 }}>What We Help With</h2>
        <ul className="check-list" style={{ maxWidth: 600 }}>
          {support.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <h2 style={{ marginTop: 40 }}>Our Approach</h2>
        <p style={{ maxWidth: 700 }}>
          We provide guidance and support to help students complete and understand their own work well.
          We do not complete assessed academic work on a student's behalf, and we do not guarantee
          specific academic outcomes or grades.
        </p>

        <div className="cta-row" style={{ marginTop: 24 }}>
          <Button variant="secondary" href={site.whatsappLink}>Chat on WhatsApp</Button>
          <Button variant="ghost" href="/contact">Request Project Guidance</Button>
        </div>
      </div>
    </section>
  );
}
