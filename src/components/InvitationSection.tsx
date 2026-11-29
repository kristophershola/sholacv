"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PillButton } from "./PillButton";
import { SplitText } from "./SplitText";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function easeOutQuad(t: number) {
  return 1 - (1 - t) * (1 - t);
}

export function InvitationSection() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.style.position = "absolute";
      el.style.inset = "0px";
      el.style.width = "100%";
      el.style.height = "100%";
      el.style.filter = "brightness(0.5) saturate(0.85)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const r = clamp(window.scrollY / vh, 0, 1);
      const eased = easeOutQuad(r);
      const isMobile = vw < 768;
      const startW = isMobile ? 120 : 144;
      const startH = isMobile ? 80 : 96;
      const startX = vw * (isMobile ? 0.3413 : 0.33);
      const startY = (isMobile ? vh * 0.08 : 64) - vh;
      const f = clamp((r - 0.25) / 0.75, 0, 1);

      el.style.position = "absolute";
      el.style.left = `${startX - startX * eased}px`;
      el.style.top = `${startY - startY * eased}px`;
      el.style.right = "auto";
      el.style.bottom = "auto";
      el.style.width = `${startW + (vw - startW) * eased}px`;
      el.style.height = `${startH + (vh - startH) * eased}px`;
      el.style.filter = `brightness(${(1 - 0.5 * f).toFixed(3)}) saturate(${(
        1 -
        0.15 * f
      ).toFixed(3)})`;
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
    <section
      id="invitation"
      className="section-invitation"
      aria-label="The Invitation"
    >
      <div ref={mediaRef} className="invitation-scrub-media" aria-hidden="true">
        <video
          src="/media/hero-film.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

      <div className="invitation-copy">
        <div className="invitation-note">
          <SplitText
            as="p"
            className="preset-eyebrow"
            mode="word"
            initialY={24}
            startDelay={0.022}
            delay={0.05}
            duration={0.9}
            threshold={0.3}
            segments={[
              {
                text: "Everyone in this story is invited. Come early, stay late, and let us thank you in person for the part you played in getting us here.",
              },
            ]}
          />
        </div>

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
          <PillButton label="See the weekend" href="/#ceremony" />
        </motion.div>
      </div>
    </section>
  );
}
