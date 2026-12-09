import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found | Simon Chikaobi",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${project.name} Case Study | Simon Chikaobi`,
    description: project.summary,
    openGraph: {
      title: `${project.name} — Portfolio Demonstration`,
      description: project.summary,
      type: "article",
      images: [project.image.src],
    },
  };
}

export default async function ProjectCaseStudy({
  params,
}: ProjectRouteProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main className="case-study-shell page-shell">
        <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
          <Link href="/#projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.name}</span>
        </nav>

        <header className="case-study-header">
          <p className="section-eyebrow">
            PORTFOLIO DEMONSTRATION / {project.category.toUpperCase()}
          </p>
          <h1 className="case-study-title">{project.name}</h1>
          <p className="case-study-summary">{project.summary}</p>
          <p className="case-study-role">
            <strong>Role and scope:</strong> {project.roleScope}
          </p>
          <div className="case-study-actions">
            <a
              className="button-primary"
              href={project.liveDemo.url}
              target="_blank"
              rel="noreferrer"
            >
              View live demonstration <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button-secondary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View source on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="case-study-demo-note">{project.liveDemo.note}</p>
        </header>

        <figure className="case-study-hero-image">
          <div className="case-study-image-frame">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(max-width: 1200px) 94vw, 1200px"
              priority
              className={`case-study-image ${project.slug !== "maison-vale" ? `case-study-image--full-preview case-study-image--${project.slug}` : ""}`}
            />
          </div>
          <figcaption>{project.image.caption}</figcaption>
        </figure>

        <div className="case-study-content">
          <section className="case-study-overview case-study-section">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">THE CONTEXT</p>
              <h2>Problem and workflow</h2>
            </div>
            <div className="case-study-overview-grid">
              <article className="case-study-info-card">
                <span>01 / THE PROBLEM</span>
                <h3>What the experience needs to solve</h3>
                <p>{project.scenario}</p>
              </article>
              <article className="case-study-info-card">
                <span>02 / THE WORKFLOW</span>
                <h3>How the system is used</h3>
                <p>{project.workflow}</p>
              </article>
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">FUNCTIONALITY</p>
              <h2>What the demonstration includes</h2>
            </div>
            <ul className="case-study-feature-grid">
              {project.features.map((feature, index) => (
                <li className="case-study-feature" key={feature}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{feature}</p>
                </li>
              ))}
            </ul>
          </section>

          <figure className="case-study-operations-figure">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">BEHIND THE SCENES</p>
              <h2>The operational side</h2>
            </div>
            <div className="case-study-image-frame">
              <Image
                src={project.operationsImage.src}
                alt={project.operationsImage.alt}
                fill
                sizes="(max-width: 1200px) 94vw, 1200px"
                className={`case-study-image ${project.slug !== "maison-vale" ? `case-study-image--full-preview case-study-image--${project.slug}` : ""}`}
              />
            </div>
            <figcaption>{project.operationsImage.caption}</figcaption>
          </figure>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">ENGINEERING DECISIONS</p>
              <h2>How the system is put together</h2>
            </div>
            <div className="case-study-engineering-grid">
              {project.engineering.map((decision, index) => (
                <article className="case-study-engineering-card" key={decision.title}>
                  <span>0{index + 1}</span>
                  <h3>{decision.title}</h3>
                  <p>{decision.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="case-study-section case-study-stack-section">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">TECHNOLOGY</p>
              <h2>Tools used in this project</h2>
            </div>
            <div className="case-study-stack">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>

          <section className="case-study-section">
            <div className="case-study-section-heading">
              <p className="section-eyebrow">QUALITY AND SCOPE</p>
              <h2>Verification and boundaries</h2>
            </div>
            <div className="case-study-quality-grid">
              <article className="case-study-quality-card">
                <h3>Testing and quality notes</h3>
                <p>{project.quality}</p>
              </article>
              <article className="case-study-boundaries-card">
                <h3>What this demo does not claim</h3>
                <ul>
                  {project.boundaries.map((boundary) => (
                    <li key={boundary}>{boundary}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        </div>

        <footer className="case-study-footer">
          <div>
            <p className="section-eyebrow">HAVE A SIMILAR PROJECT IN MIND?</p>
            <h2>Let&apos;s talk about what you&apos;re building.</h2>
          </div>
          <div className="case-study-footer-actions">
            <Link className="button-primary" href="/#contact">
              Discuss a project <span aria-hidden="true">↗</span>
            </Link>
            <Link className="case-study-back-link" href="/#projects">
              Back to selected work
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}
