import React from "react";

/**
 * Reusable CTA button.
 * variant: "primary" | "secondary" | "ghost"
 * as: "a" | "button" (renders an anchor for tel/mailto/wa.me links)
 */
export default function Button({ children, variant = "primary", href, onClick, type = "button", ariaLabel }) {
  const className = `btn btn-${variant}`;
  if (href) {
    return (
      <a className={className} href={href} onClick={onClick} aria-label={ariaLabel} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <button className={className} onClick={onClick} type={type} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
