import React from "react";

export default function AboutSection() {
  return (
    <section className="about section-wrap" id="about">
      <p className="eyebrow">A little about us</p>
      <div className="about-content">
        <h2>Good design should feel like <em>coming home.</em></h2>
        <div className="about-copy">
          <p>
            We believe the things we live with matter. That is why we look for
            honest materials, useful forms, and details that make the everyday
            feel a little more special.
          </p>
          <a className="text-link" href="#contact">
            Get to know us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="values-row">
        <span>Made to be used</span>
        <span>Chosen with care</span>
        <span>Here for the long run</span>
      </div>
    </section>
  );
}
