import React from "react";
import useSEO from "../components/useSEO.js";

import laptopRepair1 from "../assets/gallery/laptop-repair-1.jpg";
import laptopRepair2 from "../assets/gallery/laptop-repair-2.jpg";
import networkingSetup1 from "../assets/gallery/networking-setup-1.jpg";
import networkingSetup2 from "../assets/gallery/networking-setup-2.jpg";
import studentProject1 from "../assets/gallery/student-project-1.jpg";
import workspaceTeam1 from "../assets/gallery/workspace-team-1.jpg";

const categories = [
  {
    title: "Repair & Hardware Work",
    images: [
      { src: laptopRepair1, alt: "THS Systems technician disassembling a laptop for hardware repair" },
      { src: laptopRepair2, alt: "Close-up of laptop motherboard repair work" }
    ]
  },
  {
    title: "Networking & Setup",
    images: [
      { src: networkingSetup1, alt: "Technician setting up a router and network connection on a laptop" },
      { src: networkingSetup2, alt: "Network router and monitoring dashboard on a desk setup" }
    ]
  },
  {
    title: "Student Project Demonstrations",
    images: [
      { src: studentProject1, alt: "Student working on an electronics and robotics final-year project" }
    ]
  },
  {
    title: "Workspace / Team",
    images: [
      { src: workspaceTeam1, alt: "Project team standing with laptops and documentation at a presentation table" }
    ]
  }
];

export default function Gallery() {
  useSEO(
    "Our Work | THS Systems Photo Gallery",
    "A look at real THS Systems service work, repairs, and student project support in Chidambaram."
  );

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Gallery</span>
        <h1>Our Work</h1>
        <p style={{ maxWidth: 700 }}>
          A look at THS Systems service work, repairs, and project support. Add more photos over
          time as new work is completed — see the note at the bottom of this page for how.
        </p>

        <div className="grid grid-2" style={{ marginTop: 28 }}>
          {categories.map((c) => (
            <div className="card" key={c.title}>
              <div
                className="grid"
                style={{
                  gridTemplateColumns: c.images.length > 1 ? "1fr 1fr" : "1fr",
                  gap: 8,
                  marginBottom: 12
                }}
              >
                {c.images.map((img, i) => (
                  <img
                    key={i}
                    src={img.src}
                    alt={img.alt}
                    style={{
                      height: 160,
                      width: "100%",
                      objectFit: "cover",
                      borderRadius: 8
                    }}
                    loading="lazy"
                  />
                ))}
              </div>
              <h3>{c.title}</h3>
            </div>
          ))}
        </div>

        <p className="placeholder-note" style={{ marginTop: 24 }}>
          To add more photos: drop new image files into src/assets/gallery/, import them at the
          top of this file, and add them to the relevant category's images array. See README.md
          for full details.
        </p>
      </div>
    </section>
  );
}
