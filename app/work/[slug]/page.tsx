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
        <div className="case-hero container">
          <p className="case-breadcrumb">
            <Link href="/work">Work</Link> / {project.category}
          </p>
          <h1 className="t-h1 case-headline">
            {project.name}<span>.</span>
          </h1>
          <p className="case-lead">{project.brief}</p>
        </div>

        {project.hasImage && (
          <div style={{ position: "relative", width: "100%", aspectRatio: "16/7", background: "var(--stone-light)" }}>
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", filter: "grayscale(100%)" }}
            />
          </div>
        )}
        {!project.hasImage && (
          <div style={{ width: "100%", aspectRatio: "16/7", background: "var(--stone-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--stone)" }}>
              Imagery pending approved assets
            </p>
          </div>
        )}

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
