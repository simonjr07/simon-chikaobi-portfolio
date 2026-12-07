import Image from "next/image";
import Link from "next/link";
import { ProcessTimeline } from "@/components/sections/process-timeline";

const services = [
  {
    number: "01",
    type: "PUBLIC-FACING EXPERIENCES",
    title: "Business websites and landing pages",
    description:
      "Help people understand what a business offers, build confidence, and take a useful next step through a clear, responsive website.",
    deliverables: [
      "Responsive company and service pages",
      "Clear content structure and calls to action",
      "Validated enquiry and contact flows",
    ],
    examples: [{ name: "NexaService", slug: "nexaservice" }],
    image: {
      src: "/images/services/business-websites.svg",
      alt: "A responsive business website design shown across desktop and mobile layouts, with navigation, service sections, and clear contact calls to action.",
    },
  },
  {
    number: "02",
    type: "INTERNAL BUSINESS TOOLS",
    title: "Custom web applications and dashboards",
    description:
      "Bring a repeatable business process into one purpose-built interface, with server-side rules, role-aware access, and a data model that reflects the work.",
    deliverables: [
      "Staff and administrator experiences",
      "Searchable queues, status flows, and summaries",
      "Application logic, authentication, and data models",
    ],
    examples: [
      { name: "NexaService", slug: "nexaservice" },
      { name: "Copper Spoon", slug: "copper-spoon" },
    ],
    image: {
      src: "/images/services/custom-dashboard.svg",
      alt: "A detailed operations dashboard with a navigation sidebar, business metrics, order activity chart, and completion summary.",
    },
  },
  {
    number: "03",
    type: "CUSTOMER JOURNEYS",
    title: "Booking, ordering, and commerce workflows",
    description:
      "Make multi-step customer journeys easier to complete while keeping availability, order details, pricing, stock, and operational handoff coherent.",
    deliverables: [
      "Service discovery and appointment booking",
      "Menus, carts, and order-management flows",
      "Product catalogues and inventory-aware commerce",
    ],
    examples: [
      { name: "Aurelia Studio", slug: "aurelia-studio" },
      { name: "Copper Spoon", slug: "copper-spoon" },
      { name: "Maison Vale", slug: "maison-vale" },
    ],
    image: {
      src: "/images/services/booking-commerce.svg",
      alt: "A booking workflow interface showing service selection, appointment steps, a calendar, and booking summary.",
    },
  },
  {
    number: "04",
    type: "EVOLUTION AND INTEGRATION",
    title: "Improvements to existing applications",
    description:
      "Extend an existing product, improve a workflow, or strengthen its structure without losing sight of the system and people already using it.",
    deliverables: [
      "Scoped interface and workflow improvements",
      "API and data-flow integration",
      "Validation, testing, documentation, and handover",
    ],
    examples: [
      { name: "NexaService", slug: "nexaservice" },
      { name: "Maison Vale", slug: "maison-vale" },
    ],
    image: {
      src: "/images/services/app-improvements.svg",
      alt: "A before-and-after application interface comparison showing a clearer layout, improved workflow, and quality enhancements.",
    },
  },
];

export function ServicesSection() {
  return (
    <section className="services-section page-shell" id="services" aria-labelledby="services-title">
      <div className="services-heading">
        <div>
          <p className="section-eyebrow">WHAT I CAN HELP BUILD</p>
          <h2 className="services-title" id="services-title">
            Useful web experiences, shaped around the work.
          </h2>
        </div>
        <p className="services-intro">
          From a clear customer-facing website to the application workflows
          behind it, I build practical digital tools around how a business
          operates.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <div className="service-visual">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(max-width: 760px) 92vw, 44vw"
                quality={100}
                className="service-illustration"
              />
            </div>

            <div className="service-card-content">
              <div className="service-card-meta">
                <span>{service.number}</span>
                <span>{service.type}</span>
              </div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-deliverables">
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="service-examples">
                <span>RELATED WORK</span>
                <div>
                  {service.examples.map((example) => (
                    <Link href={`/projects/${example.slug}`} key={example.name}>
                      {example.name} <span aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProcessTimeline />
    </section>
  );
}
