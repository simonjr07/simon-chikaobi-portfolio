import { ArrowRight, Mail } from "lucide-react";
import { GithubBrandIcon, LinkedinBrandIcon } from "@/components/ui/brand-icons";
import { HeroTerminal } from "@/components/sections/hero-terminal";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/simonjr07",
    icon: GithubBrandIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/simon-chikaobi-286166373/",
    icon: LinkedinBrandIcon,
  },
  {
    label: "Email",
    href: "mailto:simonchikaobi.work@gmail.com",
    icon: Mail,
  },
];

export function HeroSection() {
  return (
    <section className="hero-section page-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="availability-label" role="status">
            <span className="availability-indicator" aria-hidden="true" />
            <span>AVAILABLE FOR FREELANCE PROJECTS</span>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-greeting">
              Hi, I&apos;m Simon
            </span>
            <span className="hero-name hero-surname">Chikaobi</span>
          </h1>

          <p className="hero-role">Full-Stack Web Developer</p>

          <p className="hero-description">
            I build and improve modern, responsive websites and web
            applications for businesses. From company and service websites to
            e-commerce stores, booking systems, and custom dashboards, I create
            clear customer experiences and practical functionality that
            supports the way a business works.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View My Work
              <ArrowRight size={18} strokeWidth={1.9} />
            </a>
            <a className="button-secondary" href="#contact">
              <Mail size={18} strokeWidth={1.8} />
              Get in Touch
            </a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                className="social-link"
                href={href}
                key={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
