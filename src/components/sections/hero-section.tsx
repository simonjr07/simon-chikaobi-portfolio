import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/simonjr07",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/simon-chikaobi-286166373/",
    icon: Linkedin,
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
          <div className="availability-label">
            <span className="availability-indicator" />
            AVAILABLE FOR INTERNATIONAL PROJECTS
          </div>

          <p className="hero-eyebrow">INDEPENDENT DEVELOPER / LAGOS, NIGERIA</p>

          <h1 className="hero-title" id="hero-title">
            Building digital experiences and software that move{" "}
            <span>businesses forward.</span>
          </h1>

          <p className="hero-description">
            I&apos;m Simon Chikaobi, a full-stack web developer specialising in
            modern business websites and web applications. I build
            customer-facing experiences and the functionality behind them, from
            e-commerce and booking systems to dashboards and custom business
            tools.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work
              <ArrowDownRight size={17} strokeWidth={1.8} />
            </a>
            <a className="button-secondary" href="#contact">
              Discuss a project
              <ArrowUpRight size={17} strokeWidth={1.8} />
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
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer profile terminal">
          <div className="profile-terminal">
            <div className="terminal-topbar">
              <div className="terminal-window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="terminal-filename">simon.profile</span>
              <span className="terminal-language">PROFILE</span>
            </div>

            <div className="terminal-content">
              <div className="terminal-intro">
                <span className="terminal-prompt">~/profile</span>
                <span className="terminal-divider" />
                <span className="terminal-muted">developer overview</span>
              </div>

              <div className="terminal-identity">
                <span className="terminal-comment">{"// A little about my work"}</span>
                <p className="terminal-name">Simon Chikaobi</p>
                <p className="terminal-role">Full-Stack Web Developer</p>
              </div>

              <div className="terminal-details">
                <div className="terminal-detail-row">
                  <span className="terminal-key">focus</span>
                  <span className="terminal-value">
                    Business websites &amp; web apps
                  </span>
                </div>
                <div className="terminal-detail-row">
                  <span className="terminal-key">frontend</span>
                  <span className="terminal-value">React · Next.js</span>
                </div>
                <div className="terminal-detail-row">
                  <span className="terminal-key">backend</span>
                  <span className="terminal-value">Node.js · APIs</span>
                </div>
                <div className="terminal-detail-row">
                  <span className="terminal-key">data</span>
                  <span className="terminal-value">PostgreSQL · MongoDB</span>
                </div>
              </div>

              <div className="terminal-footer">
                <span className="terminal-footer-mark">
                  <span className="terminal-footer-dot" />
                  Building with intention
                </span>
                <span className="terminal-footer-code">SC / 001</span>
              </div>
            </div>
          </div>

          <div className="visual-caption">
            <span>DESIGN THINKING</span>
            <span className="caption-line" />
            <span>ENGINEERING</span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to About">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} strokeWidth={1.7} />
      </a>
    </section>
  );
}
