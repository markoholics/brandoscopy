"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link href="/" className="wordmark">
            BRANDOSCOPY<span>.</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={pathname.startsWith(n.href) ? "active" : ""}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary nav-cta">
              Begin a Project
            </Link>
          </nav>

          <button
            className="mobile-menu-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span style={{ transform: open ? "rotate(45deg) translate(5px, 5px)" : "" }} />
            <span style={{ opacity: open ? 0 : 1 }} />
            <span style={{ transform: open ? "rotate(-45deg) translate(5px, -5px)" : "" }} />
          </button>
        </div>
      </header>

      <nav className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href}>{n.label}</Link>
        ))}
        <Link href="/contact">Contact</Link>
        <div className="nav-contact">
          <a href="mailto:office@brandoscopy.in">office@brandoscopy.in</a>
        </div>
      </nav>
    </>
  );
}
