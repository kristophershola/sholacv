"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { DAY_EVENTS, type DayEvent } from "@/data/wedding";
import { PillButton } from "./PillButton";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function DayCard({ day }: { day: DayEvent }) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.style.transform = "scale(1)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const next = el.nextElementSibling;
      if (!next) {
        el.style.transform = "scale(1)";
        return;
      }
      const r = clamp(1 - next.getBoundingClientRect().top / window.innerHeight, 0, 1);
      const scale = 1 - 0.16 * r;
      el.style.transform = `scale(${scale.toFixed(4)})`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", update);
    };
  }, [prefersReducedMotion]);

  return (
    <article ref={cardRef} id={day.id} className="day-card">
      <div className="day-card-bg" aria-hidden="true">
        <img
          src={day.image}
          alt={day.imageAlt}
          loading="lazy"
          decoding="async"
          style={
            day.brightness !== undefined && day.brightness !== 1
              ? { filter: `brightness(${day.brightness})` }
              : undefined
          }
        />
      </div>

      <div className="day-card-scrim" aria-hidden="true" />

      <div className="day-card-occasion">
        <p className="preset-eyebrow">The wedding of</p>
        <p className="preset-eyebrow">Emily &amp; James</p>
        <p className="preset-eyebrow">{day.dayLine}</p>
      </div>

      <div className="day-card-details">
        <div className="day-card-heading-group">
          <h2 className="preset-display-h2">{day.title}</h2>
          <p className="preset-eyebrow day-card-venue">{day.venue}</p>
        </div>

        <div className="day-card-note-group">
          <p className="preset-eyebrow">{day.note}</p>
          <PillButton label={day.ctaLabel} href={day.ctaHref} />
        </div>
      </div>
    </article>
  );
}

export function DaysSection() {
  return (
    <section className="section-days" aria-label="The Days">
      {DAY_EVENTS.map((day) => (
        <DayCard key={day.id} day={day} />
      ))}
    </section>
  );
}
