export default function Footer() {
  return (
    <footer className="site-footer wrap">
      <p className="line withheld" aria-hidden="true">Withheld</p>
      <div className="group" style={{ marginTop: "var(--space-5)" }}>
        <p className="line">BrandoScopy</p>
        <div className="aside footer-aside">
          <ul className="footer-ul">
            <li><a href="mailto:office@brandoscopy.in">office@brandoscopy.in</a></li>
            <li>Mumbai, India</li>
          </ul>
          <ul className="footer-ul">
            <li><a href="#work">Work</a></li>
            <li><a href="#services">Who we work with</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#contact">Begin a project</a></li>
            <li><a href="/privacy/">Privacy</a></li>
          </ul>
        </div>
      </div>
      <p className="close">&copy; 2026 BrandoScopy</p>
    </footer>
  );
}
