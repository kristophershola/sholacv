"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { REEL_PHOTOS } from "@/data/wedding";
import { ChevronDownIcon } from "./Icons";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export function WeekendReelSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="weekend-stage">
      <section
        id="weekend"
        className="section-weekend"
        aria-label="The Weekend"
      >
        <div className="weekend-film-bg" aria-hidden="true">
          <video
            src="/media/weekend-film.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>

        <div className="weekend-scrim" aria-hidden="true" />

        <div className="weekend-line-wrap">
          <div className="weekend-heading-box">
            <SplitText
              as="h2"
              className="preset-display-h2"
              mode="line"
              initialY={48}
              startDelay={0.08}
              delay={0.05}
              duration={1.0}
              threshold={0.25}
              segments={[
                { text: "Two days in JUNE, everyone we love, and the start of" },
                { text: "everything", italic: true },
                { text: "after." },
              ]}
            />
          </div>
        </div>

        <div className="weekend-footer-cue">
          <motion.p
            className="preset-eyebrow weekend-where"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: 0.35, duration: 0.8, ease: WILDWOOD_EASE }
            }
          >
            Wildwood Oak · Sonoma Valley · June 14–15, 2027
          </motion.p>

          <motion.a
            href="/#rsvp"
            aria-label="Go to the RSVP"
            className="weekend-down-link"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: 0.5, duration: 0.8, ease: WILDWOOD_EASE }
            }
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: 1,
                    scale: 1.1,
                    y: 4,
                    transition: { duration: 0.35, ease: WILDWOOD_EASE },
                  }
            }
          >
            <ChevronDownIcon className="weekend-down-icon" />
          </motion.a>
        </div>
      </section>

      <div className="section-reel" aria-label="The Reel">
        <div className="reel-fade" aria-hidden="true" />
        {REEL_PHOTOS.map((photo) => (
          <motion.div
            key={photo.id}
            className={`reel-photo ${photo.className}`}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: 0, duration: 1.0, ease: WILDWOOD_EASE }
            }
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
