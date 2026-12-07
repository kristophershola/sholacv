"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ClipRevealImage } from "./ClipRevealImage";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export function UsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="us" className="section-us" aria-label="Our Story">
      <div className="us-copy">
        <motion.p
          className="preset-eyebrow us-eyebrow"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { delay: 0, duration: 0.8, ease: WILDWOOD_EASE }
          }
        >
          Our story
        </motion.p>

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
            { text: "We met in a bookshop in Cambridge," },
            { text: "eleven", italic: true },
            { text: "winters ago." },
          ]}
        />

        <p className="preset-body-loose">
          Neither of us was looking for anything that afternoon. He was holding
          a book he had no intention of buying; I was only hiding from the rain.
          We have been in each other’s company nearly every day since, and next
          June we would like every one of you in the room when we say so out
          loud.
        </p>
      </div>

      <ClipRevealImage
        src="/media/hero-tile-1.jpg"
        alt="Laptop showcasing mathematics learning website on an orange armchair"
        direction="bottom"
        className="us-portrait"
      />
    </section>
  );
}
