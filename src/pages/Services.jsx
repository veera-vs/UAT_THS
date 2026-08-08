import React from "react";
import useSEO from "../components/useSEO.js";
import CTAButtons from "../components/CTAButtons.jsx";

const services = [
  { title: "Computer & Laptop Repair", desc: "Diagnosis and repair for desktops and laptops — hardware issues, slow performance, boot problems, and more." },
  { title: "Software & Operating System Support", desc: "Installation, configuration, and troubleshooting for Windows and Linux, plus general software support." },
  { title: "Cloud Solutions", desc: "Setup and guidance for cloud storage, backup, and productivity tools suited to home and small-business needs." },
  { title: "Servers & Storage", desc: "Installation and management of servers and storage systems for small businesses and institutions." },
  { title: "Networking & Wi-Fi Configuration", desc: "Setup, optimization, and troubleshooting for home and office networks and Wi-Fi coverage." },
  { title: "Cybersecurity Support", desc: "Practical steps to protect your devices and data from common security threats." },
  { title: "Website Development", desc: "Simple, professional websites for local businesses that need an online presence." },
  { title: "Remote IT Support", desc: "Technical support delivered remotely for issues that don't require a physical visit." },
  { title: "Data Backup & Recovery", desc: "Backup solutions to protect your files, and recovery support when data is lost." },
  { title: "IT Infrastructure Support", desc: "Ongoing technical support for small offices and institutions that rely on multiple systems." },
  { title: "Final-Year Academic Project Guidance", desc: "Support for Python, Java, Web Development, IoT, and AI/Machine Learning student projects. See the Final Year Projects page for details." }
];

export default function Services() {
  useSEO(
    "IT Services in Chidambaram | THS Systems",
    "Complete IT solutions from THS Systems: computer & laptop repair, networking, cloud, servers, storage, cybersecurity, website development, and more."
  );

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Services</span>
        <h1>Our Services</h1>
        <p style={{ maxWidth: 700 }}>THS Systems offers complete IT solutions for homes, students, institutions, and businesses.</p>

        <div className="grid grid-2" style={{ marginTop: 32 }}>
          {services.map((s) => (
            <div className="card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <p className="placeholder-note" style={{ marginTop: 24 }}>
          Note: only list CCTV installation/support here if THS Systems actually offers it.
        </p>

        <div style={{ marginTop: 32 }}>
          <CTAButtons />
        </div>
      </div>
    </section>
  );
}
