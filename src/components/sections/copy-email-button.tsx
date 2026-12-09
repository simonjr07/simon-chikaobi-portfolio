"use client";

import { useState } from "react";

type CopyEmailButtonProps = {
  email: string;
};

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="copy-email-wrap">
      <button
        className="copy-email-button"
        type="button"
        onClick={copyEmail}
        aria-label="Copy email address"
      >
        {status === "copied" ? "Copied" : "Copy email"}
      </button>
      <span className="copy-email-status" aria-live="polite">
        {status === "copied"
          ? "Email address copied."
          : status === "failed"
            ? "Copy unavailable. Select the email address to copy it."
            : ""}
      </span>
    </div>
  );
}
