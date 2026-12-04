import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Brandoscopy is a specialist brand studio based in Mumbai, working with celebrities, founders, and luxury houses since 2017.",
};

const values = [
  { name: "Craft over volume", desc: "We take on a small number of commissions each year. Each one receives the full weight of the practice: not a team of juniors, not a process factory." },
  { name: "Substance over seasonality", desc: "Trends are for brands that need to follow. The names we work with set the conversation. We build identities designed to outlast the cycle." },
  { name: "Silence as standard", desc: "We do not use our clients' names to market ourselves. The work speaks, or the reputation does. Never both at once, never without permission." },
];

export default function StudioPage() {
  return (
    <>
      <div className="page-hero">
        <span className="section-label">The Studio</span>
        <h1 className="t-h1">
          Ten years.<br />One <span>practice.</span>
        </h1>
      </div>

      <div className="studio-page-body container">
        <div className="studio-page-story">
          <p>
            Brandoscopy is an independent brand atelier in Mumbai, founded by Mohammad H. Rahman.
            Established in 2017 with a single conviction: that the most consequential personal
            and institutional brands in India were being systematically underserved, dressed up
            in trends and templates when they deserved something built to last.
          </p>
          <p>
            Over ten years, we have worked with more than sixty names across Indian
            television, film, fashion, hospitality, and business. The studio remains
            deliberately small. We work directly with every client, no intermediary layers,
            no junior-to-senior handoffs.
          </p>
          <p>
            Our discipline is brand strategy and identity, but the work we actually do
            is help exceptional people and organisations become legible to the world at
            the level they deserve.
          </p>
          <p style={{ fontWeight: 700, fontStyle: "italic", fontSize: "1.0625rem", color: "var(--vermilion)", marginTop: "2rem" }}>
            "Half of our clients we will never name. The other half came to us because of
            those we never named."
          </p>

          <div style={{ marginTop: "4rem" }}>
            <h2 className="t-h3" style={{ marginBottom: "2rem" }}>What we stand for</h2>
            {values.map((v) => (
              <div key={v.name} style={{ padding: "1.75rem 0", borderBottom: "1px solid var(--stone)" }}>
                <p style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.5rem" }}>{v.name}</p>
                <p style={{ fontSize: "0.9375rem", lineHeight: 1.65, color: "#3a3a3a" }}>{v.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem" }}>
            <Link href="/contact" className="btn btn-primary">Begin a Project →</Link>
          </div>
        </div>

        <div>
          <div style={{ position: "relative", aspectRatio: "4/3", background: "var(--stone-light)", marginBottom: "1.5rem" }}>
            <Image
              src="/studio-1.webp"
              alt="Brandoscopy studio"
              fill
              priority
              quality={100}
              sizes="(max-width:900px) 100vw, 45vw"
              style={{ objectFit: "cover", objectPosition: "center center", filter: "grayscale(100%)" }}
            />
          </div>

          <div style={{ background: "var(--charcoal)", color: "var(--ivory)", padding: "2.5rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1px", background: "rgba(255,255,255,0.1)", marginBottom: "2rem" }}>
              {[["10", "Years"], ["60+", "Names"], ["1", "Studio"]].map(([v, l]) => (
                <div key={l} style={{ background: "var(--charcoal)", padding: "1.5rem 1rem", textAlign: "center" }}>
                  <p style={{ fontSize: "2.5rem", fontWeight: 700, color: "var(--vermilion)", letterSpacing: "-0.03em", lineHeight: 1 }}>{v}</p>
                  <p style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: "0.4rem" }}>{l}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.65 }}>
              Based in Mumbai. Working across India and internationally.
            </p>
            <a href="mailto:office@brandoscopy.in" style={{ display: "block", marginTop: "1rem", fontSize: "0.875rem", color: "var(--vermilion)", fontWeight: 600 }}>
              office@brandoscopy.in
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
