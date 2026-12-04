import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected commissions by Brandoscopy — celebrity identity, luxury brand, and reputation work.",
};

export default function WorkPage() {
  return (
    <>
      <div className="page-hero">
        <span className="section-label">Selected Work</span>
        <h1 className="t-h1">
          A handful of names<br />we can <span>share.</span>
        </h1>
        <p style={{ marginTop: "1.5rem", fontSize: "1.0625rem", lineHeight: 1.7, color: "#3a3a3a", maxWidth: "50ch" }}>
          The studio remains intentionally small. Each commission receives the full
          weight of the practice.
        </p>
      </div>

      <div className="container">
        <div className="work-page-grid">
          {projects.map((p) => (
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
          <p style={{ fontSize: "1.0625rem", color: "#4a4a4a", marginBottom: "2rem", maxWidth: "50ch", margin: "0 auto 2rem" }}>
            More commissions remain confidential. Ready to discuss yours?
          </p>
          <Link href="/contact" className="btn btn-primary">Begin a Project →</Link>
        </div>
      </div>
    </>
  );
}
