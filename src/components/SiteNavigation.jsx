import React from "react";

const links = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Items", href: "/items" },
  { label: "Contact", href: "/contact" },
];

export default function SiteNavigation({ open, onNavigate }) {
  return (
    <nav
      className={`site-navigation${open ? " site-navigation--open" : ""}`}
      id="primary-navigation"
      aria-label="Main navigation"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          data-testid={`navigation-${link.label.toLowerCase()}-link`}
        >
          {link.label}
        </a>
      ))}
      <a
        className="navigation-cta"
        href="/items"
        onClick={onNavigate}
        data-testid="navigation-items-cta"
      >
        Explore the collection <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
