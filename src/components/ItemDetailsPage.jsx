import React from "react";

export default function ItemDetailsPage({ item }) {
  return (
    <section className="item-detail section-wrap" data-testid="item-detail-page">
      <a
        className="text-link item-detail-back"
        href="/items"
        data-testid="item-detail-back-link"
      >
        ← Back to the collection
      </a>
      <div className="item-detail-content">
        <div
          className={`item-art item-detail-art ${item.className}`}
          aria-hidden="true"
          data-testid="item-detail-art"
        >
          <span className="item-mark">{item.mark}</span>
          <span className="item-number">{item.number}</span>
        </div>
        <div className="item-detail-copy">
          <p className="eyebrow" data-testid="item-detail-number">
            Item {item.number}
          </p>
          <h1 data-testid="item-detail-name">{item.name}</h1>
          <p className="item-detail-category" data-testid="item-detail-category">
            {item.category}
          </p>
          <p className="item-detail-description" data-testid="item-detail-description">
            {item.description}
          </p>
        </div>
      </div>
    </section>
  );
}
