import React from "react";
import { Link } from "react-router-dom";
import useSEO from "../components/useSEO.js";

export default function NotFound() {
  useSEO("Page Not Found | THS Systems", "The page you are looking for could not be found.");

  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or may have moved.</p>
        <Link className="btn btn-primary" to="/">Back to Home</Link>
      </div>
    </section>
  );
}
