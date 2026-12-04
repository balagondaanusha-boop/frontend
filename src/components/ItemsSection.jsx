import React from "react";
import items from "../data/items.js";

export default function ItemsSection() {
  return (
    <section className="items section-wrap" id="items" data-testid="items-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The collection</p>
          <h2 data-testid="items-heading">Keep what <em>feels right.</em></h2>
        </div>
        <span className="section-count">A few of our favorites</span>
      </div>
      <div className="item-grid" data-testid="items-grid">
        {items.map((item) => (
          <a
            className="item-card"
            href={`/items/${item.number}`}
            key={item.number}
            data-testid={`item-link-${item.number}`}
            aria-label={`View details for ${item.name}`}
          >
            <article data-testid={`item-card-${item.number}`}>
              <div className={`item-art ${item.className}`} aria-hidden="true">
                <span className="item-mark">{item.mark}</span>
                <span className="item-number">{item.number}</span>
              </div>
              <div className="item-details">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                </div>
                <span className="item-arrow" aria-hidden="true">↗</span>
              </div>
            </article>
          </a>
        ))}
      </div>
    </section>
  );
}
