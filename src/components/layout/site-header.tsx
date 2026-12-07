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
    const sectionElements = navigation
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);

    const home = document.querySelector<HTMLElement>("#home");
    if (home) sectionElements.unshift(home);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -62% 0px",
        threshold: [0, 0.15, 0.3, 0.6],
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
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
