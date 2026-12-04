import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import EnquiryForm from "@/components/EnquiryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brandoscopy - Reputation by Design",
  description:
    "A specialist brand studio working with celebrities, founders, and luxury houses. We build identities that endure.",
};

const pillars = [
  {
    name: "Discretion",
    desc: "Half of our clients we will never name. The other half came to us because of those we never named.",
  },
  {
    name: "Editorial Eye",
    desc: "Every touchpoint is treated as intentional: magazine-spread quality, designed to be remembered long after the moment passes.",
  },
  {
    name: "Long Horizon",
    desc: "We build identities meant to outlast trends. Substance over seasonality. The work we deliver is chic and classic.",
  },
];

const audience = [
  {
    name: "Celebrities",
    desc: "Personal brand architecture for Indian television names, film actors, and cultural figures whose reputation has outgrown their media presence.",
  },
  {
    name: "Founders",
    desc: "Positioning and narrative strategy for entrepreneurs and business leaders who need to operate as both operator and public figure simultaneously.",
  },
  {
    name: "Luxury houses",
    desc: "Brand identity and editorial direction for hospitality groups, interiors studios, and lifestyle brands that sit at the top of their category.",
  },
  {
    name: "Heritage brands",
    desc: "Reinvention strategy and modern editorial identity for houses with legacy to preserve and new audiences to reach, without losing what made them.",
  },
  {
    name: "Cultural icons",
    desc: "Long-horizon reputation strategy for public figures whose influence spans industries, geographies, and the cultural conversation itself.",
  },
];

const topThree = projects.slice(0, 3);
const bottomTwo = projects.slice(3, 5);

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">Mumbai · Est. 2017</span>
          <h1 className="hero-headline">
            We sculpt luxury<br />and personal<br /><em>brands.</em>
          </h1>
          <p className="hero-body">
            An independent brand atelier shaping identities and reputations for the
            people and houses whose names already carry weight.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-vermilion">Begin a Private Project →</Link>
            <Link href="/work" className="btn btn-primary">View Selected Work</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-circle" aria-hidden="true" />
          {/* Transparent PNG — no white box, natural marble sits above the halo */}
          <img
            src="/hero-marble-transparent.png"
            alt="A classical Greek marble bust, gazing upward"
            className="hero-sculpture"
            loading="eager"
          />
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="pillars">
        <div className="container">
          <div className="pillars-inner">
            <div className="pillars-heading">
              <span className="section-label" style={{ color: "rgba(255,255,255,0.4)" }}>
                One Standard
              </span>
              <h2 className="t-h2" style={{ color: "var(--ivory)", marginTop: "1rem" }}>
                The principles<br />we work by.
              </h2>
            </div>
            <div className="pillars-grid">
              {pillars.map((p) => (
                <div key={p.name} className="pillar">
                  <p className="pillar-name">{p.name}</p>
                  <p className="pillar-desc">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ── Our Ethos ── */}
      <section className="ethos-section">
        <div className="container">
          <span className="section-label" style={{ color: "rgba(255,255,255,0.5)" }}>Our Ethos</span>
          <h2 className="t-h2" style={{ color: "var(--ivory)", marginBottom: "3.5rem" }}>
            The values we live by.
          </h2>
          <div className="ethos-grid">
            <div className="ethos-item">
              <p className="ethos-name-latin">AURA</p>
              <p className="ethos-name">Αὔρα</p>
              <p className="ethos-desc">
                A practice dedicated to public figures and cultural talent redefining what enduring fame looks like. Where visibility is already earned, we build the architecture that makes it last.
              </p>
            </div>
            <div className="ethos-item">
              <p className="ethos-name-latin">SOMA</p>
              <p className="ethos-name">Σῶμα</p>
              <p className="ethos-desc">
                Reserved for luxury houses, cultural institutions, and heritage brands whose standing transcends the moment. We work at the precise intersection of legacy and longevity.
              </p>
            </div>
            <div className="ethos-item">
              <p className="ethos-name-latin">PNEUMA</p>
              <p className="ethos-name">Πνεῦμα</p>
              <p className="ethos-desc">
                An independent editorial platform in development. The place where Aura and Soma converge. A magazine for the culture that quietly shapes both.
              </p>
              <span className="ethos-tag">Forthcoming</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Selected Work ── */}
      <section className="work-section">
        <div className="container">
          <span className="section-label">Selected Work</span>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", flexWrap: "wrap" }}>
            <h2 className="t-h2" style={{ maxWidth: "20ch" }}>
              A handful of names we can share.
            </h2>
            <Link href="/work" className="btn btn-outline" style={{ flexShrink: 0 }}>
              View all work →
            </Link>
          </div>

          <div className="work-grid" style={{ marginTop: "3rem" }}>
            {topThree.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="work-card">
                <div className="work-card-img">
                  {p.hasImage ? (
                    <Image src={p.image} alt={p.alt} fill sizes="(max-width:900px) 50vw, 33vw" style={{ objectFit: "cover" }} />
                  ) : (
                    <div className="work-card-placeholder">Imagery pending</div>
                  )}
                </div>
                <div className="work-card-info">
                  <p className="work-card-cat">{p.category}</p>
                  <p className="work-card-name">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="work-grid-lower">
            {bottomTwo.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="work-card">
                <div className="work-card-img">
                  {p.hasImage ? (
                    <Image src={p.image} alt={p.alt} fill sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                  ) : (
                    <div className="work-card-placeholder">Imagery pending</div>
                  )}
                </div>
                <div className="work-card-info">
                  <p className="work-card-cat">{p.category}</p>
                  <p className="work-card-name">{p.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Work With ── */}
      <section className="audience-section">
        <div className="container">
          <span className="section-label">Who We Work With</span>
          <h2 className="t-h2" style={{ maxWidth: "24ch" }}>
            Our portfolio of clientele.
          </h2>
          <ul className="audience-list">
            {audience.map((a) => (
              <li key={a.name} className="audience-item">
                <p className="audience-name">{a.name}</p>
                <p className="audience-desc">{a.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Studio preview ── */}
      <section className="studio-preview">
        <div className="container">
          <div className="studio-preview-inner">
            <div>
              <span className="section-label">The Studio</span>
              <h2 className="t-h2" style={{ marginBottom: "1.5rem" }}>
                Lean by design.<br />Intentional by principle.
              </h2>
              <p style={{ fontSize: "1.0625rem", lineHeight: 1.7, color: "#3a3a3a", maxWidth: "50ch", marginBottom: "2rem" }}>
                Brandoscopy remains a tight, single-studio operation, taking no more than
                a handful of commissions each year. This is not a limitation. It is the
                practice.
              </p>
              <Link href="/studio" className="btn btn-outline">About the Studio →</Link>

              <div className="studio-stats">
                <div className="stat-cell">
                  <p className="stat-value">10</p>
                  <p className="stat-label">Years</p>
                </div>
                <div className="stat-cell">
                  <p className="stat-value">60+</p>
                  <p className="stat-label">Names</p>
                </div>
                <div className="stat-cell">
                  <p className="stat-value">1</p>
                  <p className="stat-label">Studio</p>
                </div>
              </div>
            </div>

            <div className="studio-preview-img">
              <Image
                src="/studio-1.jpg"
                alt="Brandoscopy studio, a creative editorial workspace"
                fill
                priority
                quality={100}
                sizes="(max-width:900px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center center", filter: "grayscale(100%)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Enquiry CTA ── */}
      <section className="enquiry-band">
        <div className="container">
          <span className="section-label" style={{ color: "rgba(255,255,255,0.4)" }}>
            Begin
          </span>
          <h2 className="t-h2" style={{ color: "var(--ivory)", marginBottom: "1.5rem" }}>
            Every commission starts<br />with a conversation.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "1.0625rem", maxWidth: "46ch", margin: "0 auto 2.5rem" }}>
            We take on a small number of commissions each year. If the fit is right,
            we would like to hear from you.
          </p>
        </div>
      </section>

      {/* ── Enquiry form inline ── */}
      <section style={{ background: "var(--charcoal)", padding: "0 var(--gutter) var(--section)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
