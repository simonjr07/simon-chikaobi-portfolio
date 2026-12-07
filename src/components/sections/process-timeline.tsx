"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discover",
    detail: "Understand the people, context, current tools, and the problem that matters most.",
  },
  {
    number: "02",
    title: "Define the scope",
    detail: "Agree on priorities, constraints, assumptions, and a practical first release.",
  },
  {
    number: "03",
    title: "Implement",
    detail: "Build in clear steps, keeping the interface and underlying workflow understandable.",
  },
  {
    number: "04",
    title: "Test and review",
    detail: "Check the agreed flows, review the result together, and resolve issues in scope.",
  },
  {
    number: "05",
    title: "Handover",
    detail: "Provide the agreed code, notes, and next-step guidance for ongoing maintenance.",
  },
];

export function ProcessTimeline() {
  const timelineRef = useRef<HTMLOListElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = timelineRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="process-block">
      <div className="process-heading">
        <div>
          <p className="section-eyebrow">A CLEAR WORKING PROCESS</p>
          <h3>From the first conversation to handover.</h3>
        </div>
        <p>
          Every engagement is different. These are the steps I use to keep
          scope, progress, and review understandable.
        </p>
      </div>

      <ol
        ref={timelineRef}
        className={`process-timeline ${isVisible ? "is-visible" : ""}`}
      >
        <li className="process-timeline-track" aria-hidden="true">
          <span />
        </li>
        {steps.map((step) => (
          <li className="process-step" key={step.number}>
            <span className="process-step-number">{step.number}</span>
            <h4>{step.title}</h4>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
