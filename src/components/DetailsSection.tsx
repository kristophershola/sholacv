"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { DETAILS_ITEMS } from "@/data/wedding";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export function DetailsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="details" className="section-details" aria-label="The Details">
      <div className="details-header">
        <p className="preset-eyebrow details-eyebrow">Good to know</p>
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
            { text: "A few things worth" },
            { text: "knowing", italic: true },
            { text: "before June." },
          ]}
        />
      </div>

      <div className="details-grid">
        {DETAILS_ITEMS.map((item) => (
          <div key={item.id} className="detail-card">
            <motion.div
              className="detail-rule"
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { delay: 0.15, duration: 1.1, ease: WILDWOOD_EASE }
              }
            />

            <motion.div
              className="detail-copy"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { delay: 0, duration: 0.8, ease: WILDWOOD_EASE }
              }
            >
              <h3 className="preset-intro-h1">{item.title}</h3>
              <p className="preset-body-compact">{item.body}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
