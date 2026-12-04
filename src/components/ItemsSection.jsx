import React from "react";

const items = [
  {
    number: "01",
    name: "The Sunday Vessel",
    category: "Hand-finished stoneware",
    className: "item-art--vessel",
    mark: "◯",
  },
  {
    number: "02",
    name: "Soft Form Throw",
    category: "Recycled cotton blend",
    className: "item-art--throw",
    mark: "〰",
  },
  {
    number: "03",
    name: "Daily Ritual Tray",
    category: "Responsibly sourced oak",
    className: "item-art--tray",
    mark: "○",
  },
];

export default function ItemsSection() {
  return (
    <section className="items section-wrap" id="items">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The collection</p>
          <h2>Keep what <em>feels right.</em></h2>
        </div>
        <span className="section-count">A few of our favorites</span>
      </div>
      <div className="item-grid">
        {items.map((item) => (
          <article className="item-card" key={item.number}>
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
        ))}
      </div>
    </section>
  );
}
