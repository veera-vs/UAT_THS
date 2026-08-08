import React from "react";
import { Link } from "react-router-dom";
import useSEO from "../components/useSEO.js";
import CTAButtons from "../components/CTAButtons.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { site } from "../siteConfig.js";

const services = [
  { icon: "💻", title: "Computer & Laptop Repair", description: "Fast, reliable repair and troubleshooting for desktops and laptops." },
  { icon: "🖥️", title: "Software & OS Support", description: "Installation, updates, and support for Windows and Linux systems." },
  { icon: "☁️", title: "Cloud Solutions", description: "Setup and support for cloud storage, backup, and business tools." },
  { icon: "🗄️", title: "Servers & Storage", description: "Server installation, management, and storage solutions for homes and businesses." },
  { icon: "📶", title: "Networking & Wi-Fi", description: "Home and office network setup, Wi-Fi configuration, and troubleshooting." },
  { icon: "🔒", title: "Cybersecurity Support", description: "Practical protection against common threats and vulnerabilities." },
  { icon: "🌐", title: "Website Development", description: "Simple, professional websites for local businesses." },
  { icon: "🛠️", title: "Remote IT Support", description: "Technical help without a home visit, when the issue allows it." },
  { icon: "💾", title: "Backup & Recovery", description: "Protect your files and recover data when things go wrong." },
  { icon: "🎓", title: "Final Year Projects", description: "Guidance for Python, Java, Web, IoT, and AI/ML academic projects." }
];

const trustPoints = [
  "Local, home-based service you can actually reach",
  "Practical, honest technical advice — no upselling",
  "Remote support available when a visit isn't necessary",
  "Doorstep support where offered",
  "Customer-focused, not just ticket-focused"
];

const audiences = [
  { title: "Home Users", desc: "Repairs, software, Wi-Fi, backup, everyday troubleshooting." },
  { title: "Students", desc: "Final-year project guidance and documentation support." },
  { title: "Educational Institutions", desc: "IT support, networking, systems maintenance." },
  { title: "Small Businesses", desc: "Servers, storage, networking, cloud, cybersecurity, websites." }
];

export default function Home() {
  useSEO(
    "THS Systems | IT Services & Computer Repair in Chidambaram",
    "THS Systems provides complete IT solutions in Chidambaram and nearby areas: computer & laptop repair, networking, cloud, cybersecurity, and final-year project guidance."
  );

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">IT Services in Chidambaram</span>
          <h1>{site.name}</h1>
          <p className="lead">
            {site.slogan} Home-based IT services for {site.serviceArea} — computer & laptop repair,
            networking, cloud, cybersecurity, and final-year project guidance, from a team that shows up
            and follows through.
          </p>
          <CTAButtons />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">What We Do</span>
          <h2>Complete IT Solutions, Not Just Repairs</h2>
          <div className="grid grid-3" style={{ marginTop: 28 }}>
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid grid-2" style={{ alignItems: "center" }}>
          <div>
            <span className="eyebrow">Why THS Systems</span>
            <h2>Support That Actually Solves the Problem</h2>
            <ul className="check-list">
              {trustPoints.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">Who We Serve</span>
            <div className="grid grid-2">
              {audiences.map((a) => (
                <div className="card" key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: "center" }}>
          <div>
            <span className="eyebrow">For Students</span>
            <h2>Final-Year Project Guidance</h2>
            <p>
              Practical support for Python, Java, Web Development, IoT, and AI/Machine Learning academic
              projects — from planning to documentation to viva preparation.
            </p>
            <Link to="/final-year-projects" className="btn btn-secondary">
              View Project Support →
            </Link>
          </div>
          <div className="card">
            <h3>Technologies We Support</h3>
            <ul className="check-list">
              <li>Python</li>
              <li>Java</li>
              <li>Web Development</li>
              <li>IoT (Internet of Things)</li>
              <li>AI / Machine Learning</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Need IT support today?</h2>
            <p style={{ color: "#e6dcdd" }}>Call, WhatsApp, or send a message — we usually respond quickly.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href={`tel:${site.phoneTel}`}>Call Now</a>
              <a className="btn btn-secondary" style={{ color: "#fff", borderColor: "#fff" }} href={site.whatsappLink}>
                Chat on WhatsApp
              </a>
              <Link className="btn btn-ghost" to="/contact">Send a Message</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
