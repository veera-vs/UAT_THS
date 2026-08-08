import React, { useState } from "react";
import useSEO from "../components/useSEO.js";
import { site } from "../siteConfig.js";

// This form posts to a trusted third-party form service (e.g. Formspree,
// Web3Forms, or Google Forms) so no backend or API secret is needed on
// THS Systems' side. Replace FORM_ENDPOINT with the real endpoint once
// an account is created — see README.md "Contact form setup".
const FORM_ENDPOINT = "[FORM ENDPOINT URL]";

const initialState = { name: "", contact: "", service: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.contact.trim()) {
    errors.contact = "Please enter a phone number or email.";
  }
  if (!values.message.trim()) errors.message = "Please describe what you need help with.";
  return errors;
}

export default function Contact() {
  useSEO(
    "Contact THS Systems | IT Support in Chidambaram",
    "Contact THS Systems by phone, WhatsApp, or the enquiry form for IT support in Chidambaram and nearby areas."
  );

  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "sending" | "success" | "error"

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (FORM_ENDPOINT.startsWith("[")) {
      // Endpoint not configured yet — this keeps the form usable in
      // localhost testing without a real backend.
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values)
      });
      if (res.ok) {
        setStatus("success");
        setValues(initialState);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section">
      <div className="container grid grid-2" style={{ alignItems: "flex-start" }}>
        <div>
          <span className="eyebrow">Contact</span>
          <h1>Get in Touch</h1>
          <p style={{ maxWidth: 480 }}>
            THS Systems serves {site.serviceArea}. Reach out by phone, WhatsApp, or the form.
          </p>

          <div className="card" style={{ marginTop: 20 }}>
            <p><strong>Phone:</strong> <a href={`tel:${site.phoneTel}`}>{site.phone}</a></p>
            <p><strong>WhatsApp:</strong> <a href={site.whatsappLink}>{site.whatsapp}</a></p>
            <p><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p style={{ marginBottom: 0 }}><strong>Service Area:</strong> {site.serviceArea}</p>
          </div>

          <div className="cta-row">
            <a className="btn btn-primary" href={`tel:${site.phoneTel}`}>Call Now</a>
            <a className="btn btn-secondary" href={site.whatsappLink}>Chat on WhatsApp</a>
          </div>

          <div className="card" style={{ marginTop: 24 }}>
            <h3>Our Service Area</h3>
            {site.mapsEmbedSrc.startsWith("[") ? (
              <p className="placeholder-note">
                [GOOGLE MAPS LINK] — embed a Google Map centered on Chidambaram here. Do not pin a
                precise home address unless the business chooses to make it public.
              </p>
            ) : (
              <iframe
                title="THS Systems service area map"
                src={site.mapsEmbedSrc}
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: 8 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>

        <div className="card">
          <h2>Send a Message</h2>

          {status === "success" && (
            <div className="form-status success" role="status">
              Thanks — your message has been sent. We'll get back to you shortly.
            </div>
          )}
          {status === "error" && (
            <div className="form-status error" role="alert">
              {FORM_ENDPOINT.startsWith("[")
                ? "The contact form isn't connected to a form service yet. See README.md for setup, or use Call / WhatsApp instead."
                : "Something went wrong sending your message. Please try again, or use Call / WhatsApp instead."}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" type="text" value={values.name} onChange={handleChange} aria-invalid={!!errors.name} />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact">Phone or Email *</label>
              <input id="contact" name="contact" type="text" value={values.contact} onChange={handleChange} aria-invalid={!!errors.contact} />
              {errors.contact && <span className="form-error">{errors.contact}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="service">Service Needed</label>
              <select id="service" name="service" value={values.service} onChange={handleChange}>
                <option value="">Select a service (optional)</option>
                <option>Computer & Laptop Repair</option>
                <option>Networking & Wi-Fi</option>
                <option>Cloud / Servers / Storage</option>
                <option>Cybersecurity</option>
                <option>Website Development</option>
                <option>Remote IT Support</option>
                <option>Final Year Project Guidance</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange} aria-invalid={!!errors.message} />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
