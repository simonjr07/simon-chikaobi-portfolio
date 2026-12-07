import Image from "next/image";
import Link from "next/link";

const snapshot = [
  { label: "Location", value: "Lagos, Nigeria" },
  { label: "Working style", value: "International remote" },
  { label: "Core focus", value: "Full-stack development" },
  { label: "Project types", value: "Websites & applications" },
];

const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with the people, context, and workflow. The right solution comes from understanding what needs to work better.",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Choose a clear structure and make deliberate decisions across the interface, application logic, and data.",
  },
  {
    number: "03",
    title: "Value quality and maintainability",
    description:
      "Consider validation, edge cases, and how the product can be understood, reviewed, and improved over time.",
  },
];

export function AboutSection() {
  return (
    <section className="about-section page-shell" id="about" aria-labelledby="about-title">
      <div className="about-main-grid">
        <div className="about-aside">
          <div className="about-portrait-frame">
            <Image
              src="/images/profile/simon-chikaobi.webp"
              alt="Simon Chikaobi"
              fill
              sizes="(max-width: 760px) 84vw, (max-width: 1100px) 40vw, 360px"
              className="about-portrait"
            />
            <div className="about-portrait-label">
              <span className="about-portrait-label-dot" />
              SIMON CHIKAOBI
            </div>
          </div>

          <dl className="about-snapshot">
            {snapshot.map((item) => (
              <div className="about-snapshot-item" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="about-copy">
          <p className="section-eyebrow">A LITTLE ABOUT ME</p>
          <h2 className="about-title" id="about-title">
            The person behind the work.
          </h2>

          <div className="about-prose">
            <p className="about-greeting">Hi, I&apos;m Simon Chikaobi.</p>
            <p>
              I&apos;m a full-stack web developer focused on building modern
              business websites and web applications.
            </p>
            <p>
              I enjoy turning practical problems into useful digital
              experiences, from customer-facing websites and e-commerce
              platforms to booking systems, dashboards and custom business
              tools.
            </p>
            <p>
              My approach is to understand the problem first, establish a
              clear structure, and build solutions that are functional,
              maintainable and thoughtfully presented. I pay attention to both
              the experience people interact with and the technology working
              behind it.
            </p>
            <p>
              The four projects in this portfolio are independent
              demonstrations of my development capabilities and the
              engineering decisions behind them.
            </p>
          </div>

          <Link href="#projects" className="about-work-link">
            Explore selected work
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="about-principles">
        <div className="about-principles-heading">
          <div>
            <p className="section-eyebrow">HOW I APPROACH THE WORK</p>
            <h3 className="about-principles-title">
              Thoughtful decisions, from first idea to finished product.
            </h3>
          </div>
          <p className="about-principles-intro">
            Good software is more than what appears on screen. It should make
            the underlying work clearer too.
          </p>
        </div>

        <div className="about-principles-grid">
          {principles.map((principle) => (
            <article className="about-principle-card" key={principle.number}>
              <span className="about-principle-number">{principle.number}</span>
              <h4>{principle.title}</h4>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
