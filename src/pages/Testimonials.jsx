import React from "react";
import useSEO from "../components/useSEO.js";

// IMPORTANT: Replace these with real, verifiable customer testimonials
// before publishing. Do not invent quotes — see FRD Section 14/22 and
// the SEO/content requirements against fake reviews.
const testimonials = [
  { name: "[REAL CUSTOMER TESTIMONIALS]", quote: "[Add a genuine quote from an actual customer here.]" },
  { name: "[REAL CUSTOMER TESTIMONIALS]", quote: "[Add a genuine quote from an actual customer here.]" }
];

export default function Testimonials() {
  useSEO(
    "Customer Testimonials | THS Systems",
    "What THS Systems customers say about our IT support and services in Chidambaram."
  );

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Testimonials</span>
        <h1>What Our Customers Say</h1>
        <p className="placeholder-note" style={{ maxWidth: 700, marginBottom: 24 }}>
          This page currently shows placeholder testimonials only. Replace them with genuine customer
          feedback before publishing — do not use fabricated reviews. Consider keeping this page unpublished
          until real testimonials are available.
        </p>

        <div className="grid grid-2">
          {testimonials.map((t, i) => (
            <div className="card" key={i}>
              <p style={{ fontStyle: "italic" }}>&ldquo;{t.quote}&rdquo;</p>
              <h3 style={{ marginTop: 8 }}>{t.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
