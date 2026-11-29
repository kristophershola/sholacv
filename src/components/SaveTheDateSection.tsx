"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ClipRevealImage } from "./ClipRevealImage";
import { PillButton } from "./PillButton";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export function SaveTheDateSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="save-the-date"
      className="section-save-the-date"
      aria-label="Save the Date"
    >
      <ClipRevealImage
        src="/media/4nno-sunset.jpg"
        alt="Emily and James at sunset in the field"
        direction="left"
        className="save-estate"
      />

      <div className="save-copy">
        <p className="preset-eyebrow save-eyebrow">Save the date</p>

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
            { text: "June 14 & 15," },
            { text: "2027", italic: true },
          ]}
        />

        <p className="preset-eyebrow save-where">
          Wildwood Oak · Sonoma Valley, California
        </p>

        <p className="preset-body-loose">
          A formal invitation will follow closer to the time. For now all we ask
          is that you keep the weekend free — and perhaps look at flights early,
          because the valley fills up the moment the vines turn.
        </p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0.3, duration: 0.8, ease: WILDWOOD_EASE }
          }
        >
          <PillButton label="RSVP" href="/#rsvp" />
        </motion.div>
      </div>
    </section>
  );
}
