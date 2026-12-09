import { Mail } from "lucide-react";
import { GithubBrandIcon, LinkedinBrandIcon } from "@/components/ui/brand-icons";

const footerNavigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner page-shell">
        <div className="site-footer-top">
          <a
            className="site-footer-identity"
            href="#home"
            aria-label="Simon Chikaobi, back to top"
          >
            <span className="site-footer-monogram" aria-hidden="true">
              SC
            </span>
            <span className="site-footer-brand-copy">
              <span className="site-footer-name">
                SIMON CHIKAOBI<span>.</span>
              </span>
              <span className="site-footer-role">Full-Stack Web Developer</span>
            </span>
          </a>

          <nav className="site-footer-nav" aria-label="Footer navigation">
            {footerNavigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer-socials" aria-label="Social and contact links">
            <a
              href="https://github.com/simonjr07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (opens in a new tab)"
              title="GitHub"
            >
              <GithubBrandIcon size={21} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/simon-chikaobi-286166373/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              title="LinkedIn"
            >
              <LinkedinBrandIcon size={21} aria-hidden="true" />
            </a>
            <a
              href="mailto:simonchikaobi.work@gmail.com"
              aria-label="Send Simon an email"
              title="Email"
            >
              <Mail size={21} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-copyright">
            © 2026 Simon Chikaobi. All rights reserved.
          </p>
          <a className="site-footer-back-top" href="#home">
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
