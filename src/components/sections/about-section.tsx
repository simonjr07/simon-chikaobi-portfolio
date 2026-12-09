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
      "Understand the client's goals, audience, existing workflow, and what needs to be improved.",
  },
  {
    number: "02",
    title: "Plan and build with intention",
    description:
      "Establish the structure, choose the right tools, and build the website or application around the requirements.",
  },
  {
    number: "03",
    title: "Test and refine",
    description:
      "Validate important functionality, handle edge cases, and refine the experience before handover.",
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
          </div>
          <div className="about-portrait-label">
            <span className="about-portrait-label-dot" />
            SIMON CHIKAOBI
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
            <p>
              I approach each project by first understanding the business,
              the people using it, and what needs to work better. Sometimes
              that means improving a website&apos;s structure, content and
              navigation; other times it means mapping out the steps behind a
              booking, an order, or an internal business workflow.
            </p>
            <p>
              From there, I focus on making the experience straightforward
              for visitors and dependable behind the scenes. I value
              responsive layouts, clear interactions, thoughtful data
              handling, and code that can be understood and maintained.
            </p>
            <p>
              I also believe good collaboration comes from clear
              communication, practical decisions, and regular feedback, so
              the work stays aligned with the actual needs of the project.
            </p>
            <p>
              The four projects in this portfolio are self-initiated
              demonstrations, not paid client engagements. They explore the
              kinds of business challenges I enjoy working on and show the
              thinking behind the solutions.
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
              Thoughtful work, from problem to product.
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
