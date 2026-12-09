import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactReveal } from "@/components/sections/contact-reveal";
import { CopyEmailButton } from "@/components/sections/copy-email-button";

const contactEmail = "simonchikaobi.work@gmail.com";

const emailHref =
  "mailto:" +
  contactEmail +
  "?subject=" +
  encodeURIComponent("A project enquiry") +
  "&body=" +
  encodeURIComponent(
    "Hello Simon,\n\nI'd like to discuss a project with you.\n\nA little about what I have in mind:\n\n",
  );

const contactMethods = [
  {
    name: "LinkedIn",
    description: "Professional profile",
    href: "https://www.linkedin.com/in/simon-chikaobi-286166373/",
    logo: "linkedin",
  },
  {
    name: "GitHub",
    description: "Code and projects",
    href: "https://github.com/simonjr07",
    logo: "github",
  },
] as const;

function GithubLogo() {
  return (
    <svg
      className="contact-brand-logo"
      viewBox="0 0 24 24"
      role="img"
      aria-label="GitHub"
      fill="currentColor"
    >
      <path d="M12 .297a12 12 0 0 0-3.79 23.39c.6.113.82-.258.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.333-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.292-1.552 3.298-1.23 3.298-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.48 5.921.43.372.814 1.102.814 2.222v3.293c0 .322.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
    </svg>
  );
}

function LinkedinLogo() {
  return (
    <svg
      className="contact-brand-logo"
      viewBox="0 0 24 24"
      role="img"
      aria-label="LinkedIn"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GmailLogo() {
  return (
    <svg
      className="contact-gmail-logo"
      viewBox="0 0 24 24"
      role="img"
      aria-label="Gmail"
      fill="none"
      strokeWidth="2.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.75 7.5v10" stroke="#4285F4" />
      <path d="M20.25 7.5v10" stroke="#34A853" />
      <path d="m3.75 7.5 8.25 6 8.25-6" stroke="#EA4335" />
      <path d="M3.75 17.5h16.5" stroke="#FBBC04" />
    </svg>
  );
}

export function ContactSection() {
  return (
    <section
      className="contact-section-v2 page-shell"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-v2-heading">
        <ContactReveal>
          <p className="section-eyebrow">GET IN TOUCH</p>
          <h2 className="contact-v2-title" id="contact-title">
            Let&apos;s talk about your next project.
          </h2>
        </ContactReveal>

        <ContactReveal delay={100}>
          <p className="contact-v2-intro">
            Have an idea, a business challenge or a project in mind? I&apos;d be
            glad to hear about it and explore how I can help.
          </p>
        </ContactReveal>
      </div>

      <div className="contact-v2-grid">
        <div className="contact-v2-details">
          <ContactReveal delay={70}>
            <div className="contact-availability-panel">
              <span className="contact-availability-mark" aria-hidden="true">
                <span />
              </span>
              <p className="contact-availability-title">
                Available for freelancing projects, contract work and
                interesting collaborations.
              </p>
            </div>
          </ContactReveal>

          <ContactReveal delay={150}>
            <div className="contact-method-card contact-email-card">
              <span className="contact-method-icon" aria-hidden="true">
                <GmailLogo />
              </span>
              <a className="contact-method-copy" href={emailHref}>
                <span className="contact-method-label">EMAIL</span>
                <span className="contact-method-value">{contactEmail}</span>
                <span className="contact-method-description">
                  Reach me directly about a project
                </span>
              </a>
              <div className="contact-email-copy">
                <CopyEmailButton email={contactEmail} />
              </div>
            </div>
          </ContactReveal>

          <ContactReveal delay={240}>
            <div className="contact-social-group">
              <div className="contact-social-heading">
                <p className="contact-card-eyebrow">ELSEWHERE ONLINE</p>
                <p>Connect with me on</p>
              </div>

              <div className="contact-social-cards">
                {contactMethods.map((method) => (
                  <a
                    className="contact-method-card contact-social-card"
                    href={method.href}
                    key={method.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="contact-social-mark" aria-hidden="true">
                      {method.logo === "github" ? (
                        <GithubLogo />
                      ) : (
                        <LinkedinLogo />
                      )}
                    </span>
                    <span className="contact-method-copy">
                      <span className="contact-method-value">{method.name}</span>
                      <span className="contact-method-description">
                        {method.description}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="contact-method-arrow"
                      size={17}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </ContactReveal>

          <ContactReveal delay={340}>
            <a className="contact-conversation-cta" href={emailHref}>
              <span>
                <span className="contact-conversation-eyebrow">PREFER EMAIL?</span>
                <span className="contact-conversation-title">
                  Start a conversation
                </span>
              </span>
              <ArrowUpRight size={21} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </ContactReveal>
        </div>

        <ContactReveal className="contact-form-reveal" delay={140}>
          <ContactForm />
        </ContactReveal>
      </div>

      <div className="contact-after-message">
        <div className="contact-after-message-heading">
          <div>
            <p className="section-eyebrow">AFTER YOU REACH OUT</p>
            <h3>What happens after you get in touch?</h3>
          </div>
          <p>
            A straightforward process from your first enquiry to the start of
            your project.
          </p>
        </div>

        <div className="contact-after-message-steps">
          <ContactReveal delay={80}>
            <article className="contact-after-message-step">
              <span className="contact-after-message-number">01</span>
              <h4>I review your enquiry</h4>
              <p>
                Send me a message with your project idea, business needs or the
                problem you&apos;re looking to solve. I&apos;ll review the
                details and respond within 24 hours.
              </p>
            </article>
          </ContactReveal>

          <ContactReveal delay={160}>
            <article className="contact-after-message-step">
              <span className="contact-after-message-number">02</span>
              <h4>We discuss your project</h4>
              <p>
                We&apos;ll discuss your goals, requirements and expectations,
                clarify the scope, and make sure we&apos;re aligned on what
                needs to be done.
              </p>
            </article>
          </ContactReveal>

          <ContactReveal delay={240}>
            <article className="contact-after-message-step">
              <span className="contact-after-message-number">03</span>
              <h4>Review the proposal and get started</h4>
              <p>
                Based on our discussion, I&apos;ll prepare a project proposal
                outlining the proposed scope of work, deliverables, timeline
                and pricing. Once we&apos;re aligned on the details and terms,
                we&apos;ll get started.
              </p>
            </article>
          </ContactReveal>
        </div>
      </div>
    </section>
  );
}
