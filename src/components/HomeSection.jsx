import React from "react";

export default function HomeSection() {
  return (
    <section className="hero section-wrap" id="home" data-testid="home-section">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Designed with intention</p>
        <h1 data-testid="home-heading">Make room<br />for <em>the good</em> things.</h1>
        <p className="hero-description">
          A considered collection for slower mornings, well-loved spaces, and
          the everyday moments in between.
        </p>
        <a className="button-link" href="/items" data-testid="home-items-link">
          Find your favorites <span aria-hidden="true">↗</span>
        </a>
        <div className="hero-note">
          <span className="note-line" />
          <span>Less, but more meaningful.</span>
        </div>
      </div>
      <div
        className="hero-art"
        role="img"
        aria-label="Sunlit still life of a vase and a leafy branch"
        data-testid="home-hero-art"
      >
        <div className="sun-disc" />
        <div className="art-shadow" />
        <div className="branch branch--one" />
        <div className="branch branch--two" />
        <div className="branch branch--three" />
        <div className="leaf leaf--one" />
        <div className="leaf leaf--two" />
        <div className="leaf leaf--three" />
        <div className="leaf leaf--four" />
        <div className="vase">
          <div className="vase-neck" />
        </div>
        <span className="art-caption">Objects for the everyday</span>
        <span className="art-index">01 / 04</span>
      </div>
    </section>
  );
}
