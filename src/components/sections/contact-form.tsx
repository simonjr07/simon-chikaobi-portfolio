"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      website: String(formData.get("website") || "").trim(),
    };

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Your message could not be sent. Please try again.",
        );
      }

      form.reset();
      setStatus("success");
      setFeedback("Thanks for reaching out. Your message has been sent.");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again or email me directly.",
      );
    }
  }

  return (
    <div className="contact-form-card">
      <div className="contact-form-heading">
        <p className="contact-card-eyebrow">SEND A MESSAGE</p>
        <h3>Tell me about it.</h3>
        <p>
          Share a little about what you have in mind. A clear starting point is
          all we need for the first conversation.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            disabled={status === "sending"}
          />
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            maxLength={254}
            required
            disabled={status === "sending"}
          />
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Tell me about your project, the challenge you're looking to solve, or what you have in mind..."
            rows={6}
            minLength={10}
            maxLength={5000}
            required
            disabled={status === "sending"}
          />
          <span className="contact-field-hint">
            A few sentences are enough to get started.
          </span>
        </div>

        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-form-submit-area">
          <button
            className="contact-submit-button"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <span className="contact-submit-spinner" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </>
            )}
          </button>

          <p className="contact-form-note">
            Your details are only used to respond to your enquiry.
          </p>
        </div>

        <div
          className={"contact-form-feedback contact-form-feedback--" + status}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {feedback}
          {status === "error" ? (
            <>
              {" "}
              You can also <a href="mailto:simonchikaobi.work@gmail.com">email me directly</a>.
            </>
          ) : null}
        </div>
      </form>
    </div>
  );
}
