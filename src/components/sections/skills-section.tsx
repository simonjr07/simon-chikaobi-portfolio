const layers = [
  {
    id: "01",
    label: "FRONTEND",
    title: "The interface",
    description: "The pages and interactions people use to discover, navigate, and work with a product.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "02",
    label: "APPLICATION",
    title: "The logic",
    description: "The server-side rules, APIs, and workflows that make an application function.",
    items: ["Node.js", "Express.js", "Next.js Server Actions", "Auth.js", "Zod"],
  },
  {
    id: "03",
    label: "DATA",
    title: "The foundation",
    description: "The structured information, relationships, and transactions behind each workflow.",
    items: ["PostgreSQL", "Prisma", "MySQL", "MongoDB"],
  },
];

const categories = [
  {
    title: "Languages & frontend",
    description: "Creating responsive, accessible interfaces for websites and web applications.",
    technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    description: "Building application logic, server-side functionality, and connected services.",
    technologies: ["Node.js", "Express.js", "REST APIs", "Next.js Server Actions", "Auth.js", "Zod"],
  },
  {
    title: "Databases & ORM",
    description: "Working with application data, database relationships, queries, and migrations.",
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"],
  },
  {
    title: "Testing & quality",
    description: "Checking application behaviour, business rules, and important edge cases.",
    technologies: ["Vitest", "GitHub Actions", "Input validation", "Error handling", "Integration testing"],
  },
  {
    title: "Cloud & developer tools",
    description: "Managing source code, development environments, and application deployments.",
    technologies: ["Vercel", "Render", "Railway", "MongoDB Atlas", "Git", "GitHub", "Docker", "VS Code"],
  },
  {
    title: "Design & integrations",
    description: "Planning product interfaces and connecting applications to external services.",
    technologies: ["Figma", "Relume", "Stripe"],
  },
];

export function SkillsSection() {
  return (
    <section className="skills-section page-shell" id="skills" aria-labelledby="skills-title">
      <div className="skills-heading">
        <div>
          <p className="section-eyebrow">TECHNICAL TOOLKIT</p>
          <h2 className="skills-title" id="skills-title">
            The technologies behind the work.
          </h2>
        </div>
        <p className="skills-intro">
          A connected toolkit across the interface, application logic, and data
          layer, chosen to support the needs of each project.
        </p>
      </div>

      <div className="skills-stack" aria-label="How the full-stack layers connect">
        <div className="skills-stack-heading">
          <span>FULL-STACK CONNECTION</span>
          <span>INTERFACE <i>→</i> LOGIC <i>→</i> DATA</span>
        </div>

        <div className="skills-layer-list">
          {layers.map((layer, index) => (
            <div className="skills-layer-wrap" key={layer.id}>
              <article className="skills-layer">
                <div className="skills-layer-index">
                  <span className="skills-layer-number">{layer.id}</span>
                  <span className="skills-layer-label">{layer.label}</span>
                </div>
                <div className="skills-layer-copy">
                  <h3>{layer.title}</h3>
                  <p>{layer.description}</p>
                </div>
                <div className="skills-layer-technologies" aria-label={`${layer.label} technologies`}>
                  {layer.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
              {index < layers.length - 1 ? (
                <div className="skills-layer-connector" aria-hidden="true">
                  <span />
                  <i>↓</i>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <p className="skills-stack-caption">
          The parts work together: a clear interface, predictable application
          behaviour, and data that supports the underlying workflow.
        </p>
      </div>

      <div className="skills-categories-heading">
        <p className="section-eyebrow">THE BROADER TOOLKIT</p>
        <h3>Technologies I work with.</h3>
      </div>

      <div className="skills-categories-grid">
        {categories.map((category, index) => (
          <article className="skills-category-card" key={category.title}>
            <span className="skills-category-number">0{index + 1}</span>
            <h4>{category.title}</h4>
            <p>{category.description}</p>
            <div className="skills-category-tags">
              {category.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-learning">
        <div className="skills-learning-copy">
          <p className="section-eyebrow">CURRENTLY LEARNING</p>
          <h3>Continuously expanding my toolkit.</h3>
          <p>Exploring additional programming languages and ways to build useful applications.</p>
        </div>
        <div className="skills-learning-tags" aria-label="Currently learning C sharp and Java">
          <span>C#</span>
          <span>Java</span>
        </div>
      </div>
    </section>
  );
}
