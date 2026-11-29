"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface ClipRevealImageProps {
  src: string;
  alt: string;
  direction: "bottom" | "left";
  className?: string;
}

export function ClipRevealImage({
  src,
  alt,
  direction,
  className = "",
}: ClipRevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    const fallbackTimer = window.setTimeout(() => setRevealed(true), 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [prefersReducedMotion]);

  const hiddenClip =
    direction === "bottom" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";
  const isShown = Boolean(prefersReducedMotion || revealed);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        clipPath: isShown ? "inset(0% 0% 0% 0%)" : hiddenClip,
        transform: isShown ? "scale(1)" : "scale(1.08)",
        transformOrigin: direction === "bottom" ? "50% 100%" : "0% 50%",
        transition: prefersReducedMotion
          ? "none"
          : "clip-path 1.2s cubic-bezier(0.22, 0.61, 0.36, 1), transform 1.4s cubic-bezier(0.22, 0.61, 0.36, 1)",
      }}
    >
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}
