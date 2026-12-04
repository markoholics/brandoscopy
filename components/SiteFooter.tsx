import Link from "next/link";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand footer-col">
            <span className="wordmark">BRANDOSCOPY<span>.</span></span>
            <p className="footer-tagline">
              Reputation by design.<br />
              Discretion by default.
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">Studio</p>
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/studio">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">Services</p>
            <Link href="/services">Brand Identity</Link>
            <Link href="/services">Personal Branding</Link>
            <Link href="/services">Digital Experiences</Link>
            <Link href="/services">Brand Stewardship</Link>
          </div>

          <div className="footer-col">
            <p className="footer-col-label">Contact</p>
            <a href="mailto:office@brandoscopy.in">office@brandoscopy.in</a>
            <a href="/contact">Begin a project →</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} Brandoscopy. All rights reserved.
          </p>
          <p className="footer-copy">Mumbai, India</p>
        </div>
      </div>
    </footer>
  );
}
