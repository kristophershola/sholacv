"use client";

import React, { FormEvent, useId, useState } from "react";
import { SelectChevronIcon } from "./Icons";
import { PillButton } from "./PillButton";
import { SplitText } from "./SplitText";

type SubmitState = "idle" | "pending" | "success" | "error";

const HONEYPOT_NAMES = [
  "website",
  "company",
  "message",
  "subject",
  "title",
  "description",
  "feedback",
  "notes",
  "details",
  "remarks",
  "comments",
];

export function RsvpSection() {
  const headingId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [attending, setAttending] = useState("yes");
  const [guests, setGuests] = useState("1");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "pending") return;

    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("pending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, attending, guests, notes }),
      });

      if (!res.ok) {
        throw new Error("Could not submit RSVP");
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  }

  const buttonLabel =
    status === "pending"
      ? "Sending..."
      : status === "success"
      ? "Received"
      : "Send it";

  return (
    <section id="rsvp" className="section-rsvp" aria-labelledby={headingId}>
      <div className="rsvp-header">
        <p className="preset-eyebrow rsvp-eyebrow">RSVP</p>
        <div id={headingId}>
          <SplitText
            as="h2"
            className="preset-section-h2"
            mode="line"
            initialY={40}
            startDelay={0.06}
            delay={0.05}
            duration={0.9}
            threshold={0.3}
            segments={[
              { text: "Will you be" },
              { text: "there", italic: true },
              { text: "?", noSpaceBefore: true },
            ]}
          />
        </div>
        <p className="preset-body-compact">
          Kindly reply before the first of April. One form per group — whoever
          is travelling together can answer together.
        </p>
      </div>

      <form className="rsvp-form" aria-labelledby={headingId} onSubmit={handleSubmit}>
        <div className="rsvp-field">
          <label htmlFor="rsvp-name" className="preset-eyebrow rsvp-label">
            Your name
          </label>
          <input
            id="rsvp-name"
            name="Name"
            type="text"
            className="rsvp-input"
            placeholder="First and last"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status === "success" || status === "error") setStatus("idle");
            }}
          />
        </div>

        <div className="rsvp-field">
          <label htmlFor="rsvp-email" className="preset-eyebrow rsvp-label">
            Email
          </label>
          <input
            id="rsvp-email"
            name="Email"
            type="email"
            inputMode="email"
            className="rsvp-input"
            placeholder="you@example.com"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "success" || status === "error") setStatus("idle");
            }}
          />
        </div>

        <div className="rsvp-field">
          <label htmlFor="rsvp-attending" className="preset-eyebrow rsvp-label">
            Will you be joining us?
          </label>
          <div className="rsvp-select-wrapper">
            <select
              id="rsvp-attending"
              name="Attending"
              className="rsvp-select"
              required
              value={attending}
              onChange={(e) => {
                setAttending(e.target.value);
                if (status === "success" || status === "error") setStatus("idle");
              }}
            >
              <option value="yes">Joyfully accepts</option>
              <option value="no">Regretfully declines</option>
            </select>
            <SelectChevronIcon className="rsvp-select-chevron" />
          </div>
        </div>

        <div className="rsvp-field">
          <label htmlFor="rsvp-guests" className="preset-eyebrow rsvp-label">
            How many of you?
          </label>
          <div className="rsvp-select-wrapper">
            <select
              id="rsvp-guests"
              name="Guests"
              className="rsvp-select"
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value);
                if (status === "success" || status === "error") setStatus("idle");
              }}
            >
              <option value="1">Just me</option>
              <option value="2">Two of us</option>
              <option value="3">Three</option>
              <option value="4">Four</option>
            </select>
            <SelectChevronIcon className="rsvp-select-chevron" />
          </div>
        </div>

        <div className="rsvp-field">
          <label htmlFor="rsvp-notes" className="preset-eyebrow rsvp-label">
            Anything we should know?
          </label>
          <textarea
            id="rsvp-notes"
            name="Notes"
            className="rsvp-textarea"
            placeholder="Allergies, dietary things, a genuine fear of live bands"
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              if (status === "success" || status === "error") setStatus("idle");
            }}
          />
        </div>

        {HONEYPOT_NAMES.map((hp) => (
          <input
            key={hp}
            type="text"
            name={hp}
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            className="rsvp-honeypot"
          />
        ))}

        <div className="rsvp-submit-row">
          <PillButton
            type="submit"
            label={buttonLabel}
            disabled={status === "pending"}
            isReceived={status === "success"}
          />

          <div role="status" aria-live="polite" className="preset-body-compact rsvp-status">
            {status === "success" &&
              (attending === "yes"
                ? "Thank you — we cannot wait to see you in Sonoma."
                : "Thank you for letting us know. You will be missed.")}
            {status === "error" && errorMsg}
          </div>
        </div>
      </form>
    </section>
  );
}
