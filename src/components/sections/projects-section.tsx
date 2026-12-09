import Image from "next/image";
import Link from "next/link";
import { GithubBrandIcon } from "@/components/ui/brand-icons";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section className="projects-section page-shell" id="projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <div>
          <p className="section-eyebrow">SELECTED WORK</p>
          <h2 className="projects-title" id="projects-title">
            Projects built around real-world workflows.
          </h2>
        </div>
        <p className="projects-intro">
          Four independent demonstrations exploring the customer experience
          and the systems that support the work behind it.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <Link
              className="project-image-link"
              href={`/projects/${project.slug}`}
              aria-label={`View the ${project.name} case study`}
            >
              <div className="project-image-frame">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 560px"
                  className={`project-image ${project.slug !== "maison-vale" ? `project-image--full-preview project-image--${project.slug}` : ""}`}
                />
                <span className="project-index">0{index + 1} / 04</span>
                <span className="project-image-action" aria-hidden="true">
                  View case study ↗
                </span>
              </div>
            </Link>

            <div className="project-card-content">
              <p className="project-category">{project.category}</p>
              <h3>
                <Link href={`/projects/${project.slug}`}>{project.name}</Link>
              </h3>
              <p className="project-summary">{project.summary}</p>

              <div className="project-technologies" aria-label="Technologies used">
                {project.technologies.slice(0, 5).map((technology) => (
                  <span className="project-technology" key={technology}>
                    {technology}
                  </span>
                ))}
                {project.technologies.length > 5 ? (
                  <span className="project-technology project-technology-more">
                    +{project.technologies.length - 5}
                  </span>
                ) : null}
              </div>

              <div className="project-card-links">
                <Link className="project-case-link" href={`/projects/${project.slug}`}>
                  View case study <span aria-hidden="true">→</span>
                </Link>
                <a
                  className="project-external-link"
                  href={project.liveDemo.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live site <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="project-external-link project-github-link"
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <GithubBrandIcon size={14} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="projects-disclosure">
        These are self-initiated portfolio demonstrations using fictional
        businesses and data. Each case study explains its scope and limitations.
      </p>
    </section>
  );
}
