import React from "react";
import Button from "./Button.jsx";
import { site } from "../siteConfig.js";

export default function CTAButtons({ showRequestSupport = true }) {
  return (
    <div className="cta-row">
      <Button variant="primary" href={`tel:${site.phoneTel}`} ariaLabel="Call THS Systems now">
        Call Now
      </Button>
      <Button variant="secondary" href={site.whatsappLink} ariaLabel="Chat with THS Systems on WhatsApp">
        Chat on WhatsApp
      </Button>
      {showRequestSupport && (
        <Button variant="ghost" href="/contact" ariaLabel="Go to contact page to request IT support">
          Request IT Support
        </Button>
      )}
    </div>
  );
}
