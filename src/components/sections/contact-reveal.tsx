"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type ContactRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function ContactReveal({
  children,
  className,
  delay = 0,
}: ContactRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    element.classList.add("is-pending");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          element.dataset.revealed = "true";
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={"contact-reveal" + (className ? " " + className : "")}
      data-revealed="false"
      style={{ "--contact-reveal-delay": delay + "ms" } as CSSProperties}
    >
      {children}
    </div>
  );
}
