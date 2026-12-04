"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label="BrandoScopy, home">
          <Image src="/mark.png" alt="" width={19} height={34} priority />
          <span>BrandoScopy</span>
        </a>

        {/* Desktop nav */}
        <nav className="nav-wide" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Who we work with</a>
          <a href="#studio">Studio</a>
          <a className="button quiet" href="#contact">Begin a project</a>
        </nav>

        {/* Mobile nav */}
        <div className="nav-narrow">
          <a href="#contact">Begin a project</a>
          <button
            type="button"
            className="menu-toggle"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`menu-overlay${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-label="Menu"
        aria-modal="true"
      >
        <div className="menu-bar">
          <button type="button" className="menu-toggle" onClick={closeMenu}>Close</button>
        </div>
        <ul>
          <li><a href="#work" onClick={closeMenu}>Work</a></li>
          <li><a href="#services" onClick={closeMenu}>Who we work with</a></li>
          <li><a href="#studio" onClick={closeMenu}>Studio</a></li>
          <li><a href="#contact" onClick={closeMenu}>Begin a project</a></li>
        </ul>
        <p><a href="mailto:office@brandoscopy.in">office@brandoscopy.in</a></p>
      </div>
    </>
  );
}
