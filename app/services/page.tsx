import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brandoscopy offers personal brand architecture, celebrity identity, luxury brand, and reputation management for individuals and organisations.",
};

const services = [
  {
    num: "01",
    name: "Personal Brand Architecture",
    desc: "For founders, executives, and emerging figures who need a coherent identity strategy — not just a polished bio and a logo, but a full narrative framework that positions them precisely within their industry and beyond.",
  },
  {
    num: "02",
    name: "Celebrity & Public Figure Identity",
    desc: "Full brand architecture for Indian television names, film actors, and cultural figures. We build the systems — visual, editorial, strategic — that allow talent to operate with intention at every level of their public life.",
  },
  {
    num: "03",
    name: "Luxury Brand Identity",
    desc: "Brand identity and editorial direction for hospitality groups, interiors studios, fashion houses, and lifestyle brands that sit at the top of their category. We build identities worthy of the work they represent.",
  },
  {
    num: "04",
    name: "Reputation Management & Strategy",
    desc: "Long-horizon reputation strategy for public figures and organisations navigating complex environments. We work quietly, with discretion, to build, protect, and restore reputations that matter.",
  },
];

const process = [
  { step: "Discovery", desc: "An initial conversation to understand the brief, the person, and the gap between where they are and where they need to be." },
  { step: "Strategy", desc: "A positioning and narrative strategy document — the foundation every execution decision builds on." },
  { step: "Identity", desc: "Visual language, editorial system, and brand architecture created to the precise standard the brief demands." },
  { step: "Stewardship", desc: "Ongoing advisory and implementation support — because the most important work begins after the identity launches." },
];

export default function ServicesPage() {
  return (
    <>
      <div className="page-hero">
        <span className="section-label">Services</span>
        <h1 className="t-h1">
          What we do — and<br /><span>how we do it.</span>
        </h1>
        <p style={{ marginTop: "1.5rem", fontSize: "1.0625rem", lineHeight: 1.7, color: "#3a3a3a", maxWidth: "54ch" }}>
          Every commission is different. The discipline is the same: clarity,
          craft, and a long horizon.
        </p>
      </div>

      <div className="container">
        <div className="services-grid">
          {services.map((s) => (
            <div key={s.num} className="service-card">
              <p className="service-card-num">{s.num}</p>
              <h2 className="t-h3" style={{ marginBottom: "1rem" }}>{s.name}</h2>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Process */}
        <section style={{ padding: "var(--section) 0" }}>
          <span className="section-label">The Process</span>
          <h2 className="t-h2" style={{ marginBottom: "3rem", maxWidth: "22ch" }}>
            How a commission unfolds.
          </h2>
          <ul style={{ listStyle: "none" }}>
            {process.map((p, i) => (
              <li key={p.step} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "2rem", padding: "2rem 0", borderBottom: "1px solid var(--stone)", alignItems: "start" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--vermilion)", paddingTop: "0.25rem" }}>
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p style={{ fontWeight: 700, fontSize: "1.125rem", marginBottom: "0.5rem" }}>{p.step}</p>
                  <p style={{ fontSize: "0.9375rem", lineHeight: 1.65, color: "#3a3a3a" }}>{p.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <div style={{ padding: "4rem 0 var(--section)", textAlign: "center", borderTop: "1px solid var(--stone)" }}>
          <h2 className="t-h2" style={{ marginBottom: "1rem" }}>Ready to begin?</h2>
          <p style={{ fontSize: "1.0625rem", color: "#4a4a4a", maxWidth: "46ch", margin: "0 auto 2rem" }}>
            We take on a small number of commissions each year. If the fit is right,
            we would like to hear from you.
          </p>
          <Link href="/contact" className="btn btn-primary">Begin a Project →</Link>
        </div>
      </div>
    </>
  );
}
