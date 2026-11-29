"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { OPENING_TILES } from "@/data/wedding";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export function OpeningSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="opening" className="section-opening" aria-label="Opening">
      <div className="opening-tiles" aria-hidden="true">
        {OPENING_TILES.map((tile) => (
          <motion.div
            key={tile.id}
            className={`opening-tile ${tile.className} ${
              tile.desktopHiddenOnMobile ? "tile-desktop-only" : ""
            }`.trim()}
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 1.04, y: 24 }
            }
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: tile.delay, duration: 0.9, ease: WILDWOOD_EASE }
            }
          >
            <img
              src={tile.src}
              alt={tile.alt}
              fetchPriority="high"
              decoding="async"
            />
          </motion.div>
        ))}
      </div>

      <div className="opening-intro-copy">
        <div className="opening-h1-wrap">
          <SplitText
            as="h1"
            className="preset-intro-h1"
            mode="line"
            initialY={44}
            startDelay={0.06}
            delay={0.05}
            duration={0.9}
            threshold={0.2}
            segments={[
              { text: "We have said forever quietly." },
              { br: true },
              { text: "Now we would like to say it out loud." },
            ]}
          />
        </div>

        <div className="opening-subtitle-wrap">
          <motion.p
            className="preset-body-compact"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { delay: 0.25, duration: 0.8, ease: WILDWOOD_EASE }
            }
          >
            Join us in the Sonoma Valley as we marry, under the oaks, with
            everyone we love close by.
          </motion.p>
        </div>
      </div>

      <div className="opening-names">
        <SplitText
          as="p"
          className="preset-wordmark opening-wordmark"
          mode="character"
          initialY={130}
          startDelay={0.028}
          delay={0.05}
          duration={0.9}
          threshold={0.1}
          segments={[{ text: "Emily\u00A0&\u00A0James" }]}
        />
      </div>
    </section>
  );
}
