import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/data/projects";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.brief,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <article>
        {/* Split hero: text left, image right */}
        <div className="case-split-hero">
          <div className="case-split-text">
            <p className="case-breadcrumb">
              <Link href="/work">Work</Link> / {project.category}
            </p>
            <h1 className="t-h1 case-headline">
              {project.name}<span>.</span>
            </h1>
            <p className="case-lead">{project.brief}</p>

            <dl className="case-meta case-meta-hero">
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>
                  {project.services.map((s, i) => (
                    <span key={s}>{s}{i < project.services.length - 1 ? ", " : ""}</span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div
            className={`case-split-img${project.mobileContain ? " case-split-img--contain" : ""}`}
            style={project.containerBg ? { "--case-bg": project.containerBg } as React.CSSProperties : undefined}
          >
            {project.hasImage ? (
              <Image
                src={project.image}
                alt={project.alt}
                fill
                priority
                quality={100}
                sizes="(max-width: 900px) 100vw, 55vw"
                style={{ objectFit: "cover", objectPosition: project.objectPosition ?? "center top" }}
              />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "var(--stone-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--stone)" }}>
                  Imagery pending
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="case-body">
          <div className="case-story">
            {project.story.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <aside>
            <dl className="case-meta">
              <dt>Client</dt>
              <dd>{project.name}</dd>
              <dt>Category</dt>
              <dd>{project.category}</dd>
              <dt>Year</dt>
              <dd>{project.year}</dd>
              <dt>Services</dt>
              <dd>
                {project.services.map((s, i) => (
                  <span key={s}>
                    {s}{i < project.services.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
            </dl>
            <hr className="rule" style={{ margin: "2rem 0" }} />
            <Link href="/contact" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Begin a Project →
            </Link>
          </aside>
        </div>
      </article>

      {/* Next project */}
      <div style={{ background: "var(--stone-light)", padding: "5rem var(--gutter)" }}>
        <div className="container">
          <span className="section-label">Next</span>
          {(() => {
            const idx = projects.findIndex((p) => p.slug === slug);
            const next = projects[(idx + 1) % projects.length];
            return (
              <Link href={`/work/${next.slug}`} style={{ display: "block" }}>
                <h2 className="t-h2">
                  {next.name} →
                </h2>
                <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#555" }}>
                  {next.category}
                </p>
              </Link>
            );
          })()}
        </div>
      </div>
    </>
  );
}
