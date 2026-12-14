"use client";

import Link from "next/link";
import { useState } from "react";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" href="/" aria-label="Elmahary Lab home" onClick={closeMenu}>
          <span className="wordmark-mark" aria-hidden="true">E</span>
          <span>Elmahary <span className="wordmark-light">Lab</span></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className={`menu-icon${menuOpen ? " is-open" : ""}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
        <nav
          className={`primary-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <Link href="/#work" onClick={closeMenu}>Work</Link>
          <Link href="/#about" onClick={closeMenu}>About</Link>
          <Link href="/#contact" onClick={closeMenu}>Contact</Link>
          <a className="nav-cta" href="mailto:elmaharyalmaliky15@gmail.com" onClick={closeMenu}>
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
