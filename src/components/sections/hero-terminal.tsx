"use client";

import { useEffect, useState } from "react";

type TerminalLine = {
  kind: "command" | "output";
  text: string;
};

const terminalLines: readonly TerminalLine[] = [
  { kind: "command", text: "whoami" },
  { kind: "output", text: "Simon Chikaobi" },
  { kind: "command", text: "role --current" },
  { kind: "output", text: "Full-Stack Web Developer" },
  { kind: "command", text: "focus" },
  { kind: "output", text: "Business websites & web applications" },
  { kind: "command", text: "stack --core" },
  { kind: "output", text: "React · Next.js · TypeScript · Node.js · PostgreSQL" },
  { kind: "command", text: "availability" },
  { kind: "output", text: "Available for projects & collaboration" },
];

export function HeroTerminal() {
  const [completedLines, setCompletedLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [currentKind, setCurrentKind] = useState<TerminalLine["kind"]>("command");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let timeoutId = 0;

    if (prefersReducedMotion) {
      timeoutId = window.setTimeout(() => {
        setCompletedLines([...terminalLines]);
      }, 0);
      return () => window.clearTimeout(timeoutId);
    }

    let lineIndex = 0;
    let characterIndex = 0;
    let visibleLines: TerminalLine[] = [];
    let cancelled = false;

    const typeNextCharacter = () => {
      if (cancelled) return;

      const line = terminalLines[lineIndex];
      setCurrentKind(line.kind);

      if (characterIndex < line.text.length) {
        characterIndex += 1;
        setCurrentText(line.text.slice(0, characterIndex));
        timeoutId = window.setTimeout(
          typeNextCharacter,
          line.kind === "command" ? 62 : 29,
        );
        return;
      }

      visibleLines = [...visibleLines, line];
      setCompletedLines(visibleLines);
      setCurrentText("");
      lineIndex += 1;
      characterIndex = 0;

      if (lineIndex >= terminalLines.length) {
        timeoutId = window.setTimeout(() => {
          visibleLines = [];
          lineIndex = 0;
          setCompletedLines([]);
          typeNextCharacter();
        }, 3000);
      } else {
        timeoutId = window.setTimeout(
          typeNextCharacter,
          line.kind === "command" ? 230 : 450,
        );
      }
    };

    timeoutId = window.setTimeout(typeNextCharacter, 600);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="profile-terminal" aria-label="Animated developer profile terminal">
      <div className="terminal-topbar">
        <div className="terminal-window-dots" aria-hidden="true">
          <span className="terminal-dot-red" />
          <span className="terminal-dot-yellow" />
          <span className="terminal-dot-green" />
        </div>
        <span className="terminal-filename">simon@portfolio: ~</span>
        <span className="terminal-language">TERMINAL</span>
      </div>

      <div className="terminal-content">
        <div className="terminal-output" aria-hidden="true">
          {completedLines.map((line, index) => (
            <div
              className={`terminal-line terminal-line-${line.kind}`}
              key={`${index}-${line.text}`}
            >
              {line.kind === "command" ? (
                <>
                  <span className="terminal-shell-prompt">simon@portfolio:~$</span>
                  <span className="terminal-command-text">{line.text}</span>
                </>
              ) : (
                <>
                  <span className="terminal-output-arrow">↳</span>
                  <span className="terminal-output-text">{line.text}</span>
                </>
              )}
            </div>
          ))}

          {completedLines.length < terminalLines.length ? (
            <div className={`terminal-line terminal-line-${currentKind}`}>
              {currentKind === "command" ? (
                <>
                  <span className="terminal-shell-prompt">simon@portfolio:~$</span>
                  <span className="terminal-command-text">{currentText}</span>
                </>
              ) : (
                <>
                  <span className="terminal-output-arrow">↳</span>
                  <span className="terminal-output-text">{currentText}</span>
                </>
              )}
              <span className="terminal-cursor" />
            </div>
          ) : (
            <div className="terminal-line terminal-line-ready">
              <span className="terminal-shell-prompt">simon@portfolio:~$</span>
              <span className="terminal-cursor" />
            </div>
          )}
        </div>
      </div>

      <p className="sr-only">
        Developer profile: Simon Chikaobi, Full-Stack Web Developer. Focused
        on business websites and web applications. Core technologies include
        React, Next.js, TypeScript, Node.js, and PostgreSQL. Available for
        projects and collaboration.
      </p>
    </div>
  );
}
