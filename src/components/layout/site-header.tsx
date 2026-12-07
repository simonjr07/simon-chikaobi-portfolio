"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sectionElements = [
      document.querySelector<HTMLElement>("#home"),
      ...navigation.map(({ href }) =>
        document.querySelector<HTMLElement>(href),
      ),
    ].filter((section): section is HTMLElement => section !== null);

    let animationFrame = 0;

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.34;
      let currentSection = sectionElements[0]?.id ?? "home";

      for (const section of sectionElements) {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveSection(currentSection);
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          className="brand-mark"
          href="#home"
          aria-label="Simon Chikaobi, back to top"
          onClick={closeMenu}
        >
          <span className="brand-monogram" aria-hidden="true">SC</span>
          <span className="brand-copy">
            <span className="brand-name">
              SIMON CHIKAOBI<span className="brand-dot">.</span>
            </span>
            <span className="brand-role">FULL-STACK WEB DEVELOPER</span>
          </span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className="site-nav"
          id="primary-navigation"
          data-open={menuOpen}
          aria-label="Primary navigation"
        >
          {navigation.map(({ label, href }) => {
            const sectionId = href.slice(1);
            return (
              <a
                key={href}
                className="site-nav-link"
                href={href}
                aria-current={activeSection === sectionId ? "location" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            );
          })}
          <a className="nav-project-link" href="#contact" onClick={closeMenu}>
            Discuss a project
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </nav>
      </div>
    </header>
  );
}
