import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected commissions by Brandoscopy: celebrity identity, luxury brand, and reputation work.",
};

export default function WorkPage() {
  const featured = projects[0];
  const remaining = projects.slice(1);

  return (
    <>
      <div className="page-hero">
        <span className="section-label">Selected Work</span>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "2rem", flexWrap: "wrap" }}>
          <h1 className="t-h1" style={{ maxWidth: "16ch" }}>
            A curated body of work<br />across people, brands<br />and <span>houses of enduring ambition.</span>
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.7, color: "#3a3a3a", maxWidth: "38ch", paddingBottom: "0.5rem" }}>
            A few names we can share.<br />A few names you will never read here.
          </p>
        </div>
      </div>

      <div className="container">

        {/* Featured first project */}
        <Link href={`/work/${featured.slug}`} className="work-featured">
          <div className="work-featured-img">
            <Image
              src={featured.image}
              alt={featured.alt}
              fill
              sizes="100vw"
              priority
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
          </div>
          <div className="work-featured-info">
            <p className="work-page-card-cat">{featured.category} · {featured.year}</p>
            <h2 className="work-featured-name">{featured.name}</h2>
            <p className="work-page-card-brief">{featured.brief}</p>
            <span className="work-featured-link">View case study →</span>
          </div>
        </Link>

        {/* Remaining projects: 2-column grid */}
        <div className="work-page-grid">
          {remaining.map((p) => (
            <article key={p.slug} className="work-page-card">
              <Link href={`/work/${p.slug}`} className="work-page-card-inner">
                <div className="work-page-card-img">
                  {p.hasImage ? (
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width:640px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <div className="work-card-placeholder" style={{ height: "100%" }}>
                      Imagery pending
                    </div>
                  )}
                </div>
                <div className="work-page-card-info">
                  <p className="work-page-card-cat">{p.category} · {p.year}</p>
                  <h2 className="work-page-card-name">{p.name}</h2>
                  <p className="work-page-card-brief">{p.brief}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div style={{ padding: "5rem 0", textAlign: "center", borderTop: "1px solid var(--stone)", marginTop: "4rem" }}>
          <p style={{ fontSize: "1.0625rem", color: "#4a4a4a", maxWidth: "50ch", margin: "0 auto 2rem" }}>
            More commissions remain confidential. Ready to discuss yours?
          </p>
          <Link href="/contact" className="btn btn-primary">Begin a Project →</Link>
        </div>
      </div>
    </>
  );
}
