import React, { useState } from "react";
import SiteNavigation from "./SiteNavigation.jsx";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="/home" onClick={closeMenu} aria-label="Form and Field home">
        form<span>&</span>field
      </a>
      <SiteNavigation open={menuOpen} onNavigate={closeMenu} />
      <button
        className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
