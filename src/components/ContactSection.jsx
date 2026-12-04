import React from "react";

export default function ContactSection() {
  return (
    <section className="contact section-wrap" id="contact" data-testid="contact-section">
      <div>
        <p className="eyebrow">Say hello</p>
        <h2 data-testid="contact-heading">Good things start<br />with a <em>conversation.</em></h2>
      </div>
      <div className="contact-note">
        <p>Questions, kind words, or just want to say hi? We would love to hear from you.</p>
        <a
          className="button-link button-link--light"
          href="mailto:hello@formandfield.example"
          data-testid="contact-email"
        >
          hello@formandfield.example <span aria-hidden="true">↗</span>
        </a>
      </div>
      <span className="contact-spark" aria-hidden="true">✳</span>
    </section>
  );
}
