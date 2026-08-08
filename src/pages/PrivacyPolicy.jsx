import React from "react";
import useSEO from "../components/useSEO.js";
import { site } from "../siteConfig.js";

export default function PrivacyPolicy() {
  useSEO("Privacy Policy | THS Systems", "How THS Systems collects, uses, and protects information submitted through this website.");

  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Privacy Policy</span>
        <h1>Privacy Policy</h1>
        <p style={{ maxWidth: 700 }}>
          This page explains, in plain terms, what information {site.name} collects through this website
          and how it is used. Replace this placeholder text with a policy that accurately reflects your
          actual data practices before publishing.
        </p>

        <h2 style={{ marginTop: 32 }}>Information We Collect</h2>
        <p style={{ maxWidth: 700 }}>
          If you use the contact form on this website, we collect the information you submit — such as
          your name, phone number, and message — solely to respond to your enquiry.
        </p>

        <h2 style={{ marginTop: 32 }}>How We Use Information</h2>
        <p style={{ maxWidth: 700 }}>
          Information submitted through this website is used only to respond to service enquiries. We do
          not sell or share your information with third parties for marketing purposes.
        </p>

        <h2 style={{ marginTop: 32 }}>Contact</h2>
        <p style={{ maxWidth: 700 }}>
          Questions about this policy can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <p className="placeholder-note" style={{ marginTop: 24, maxWidth: 700 }}>
          This is a basic starting template, not legal advice. Consider having a professional review your
          final privacy policy, especially once a contact-form backend or analytics tool is added.
        </p>
      </div>
    </section>
  );
}
