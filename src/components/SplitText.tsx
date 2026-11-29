"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const WILDWOOD_EASE = [0.22, 0.61, 0.36, 1] as const;

export interface TextSegment {
  text?: string;
  italic?: boolean;
  br?: boolean;
  noSpaceBefore?: boolean;
}

interface SplitTextProps {
  as?: "h1" | "h2" | "p";
  className?: string;
  mode: "character" | "word" | "line";
  segments: TextSegment[];
  initialY: number;
  startDelay: number;
  delay?: number;
  duration?: number;
  threshold?: number;
  blurPx?: number;
}

interface WordToken {
  key: string;
  text: string;
  italic?: boolean;
  breakBefore?: boolean;
  noSpaceBefore?: boolean;
}

export function SplitText({
  as = "p",
  className,
  mode,
  segments,
  initialY,
  startDelay,
  delay = 0.05,
  duration = 0.9,
  threshold = 0.2,
  blurPx = 10,
}: SplitTextProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: false, amount: threshold });
  const [lineIndices, setLineIndices] = useState<number[]>([]);

  const tokens = useMemo(() => {
    const words: WordToken[] = [];
    let pendingBreak = false;

    segments.forEach((seg, segIdx) => {
      if (seg.br) {
        pendingBreak = true;
        return;
      }
      if (!seg.text) return;
      const parts = seg.text.split(" ");
      parts.forEach((part, partIdx) => {
        if (part === "") return;
        words.push({
          key: `${segIdx}-${partIdx}`,
          text: part,
          italic: seg.italic,
          breakBefore: pendingBreak && words.length > 0,
          noSpaceBefore: partIdx === 0 && Boolean(seg.noSpaceBefore),
        });
        pendingBreak = false;
      });
    });

    return words;
  }, [segments]);

  const charItems = useMemo(() => {
    if (mode !== "character") return [];
    const raw = segments.map((s) => s.text ?? "").join("");
    return Array.from(raw);
  }, [mode, segments]);

  useLayoutEffect(() => {
    if (mode !== "line" || !containerRef.current) return;

    const computeLines = () => {
      const tops: number[] = [];
      const next: number[] = [];
      let currentLine = 0;
      let prevTop: number | null = null;

      for (let i = 0; i < tokens.length; i += 1) {
        const el = wordRefs.current[i];
        if (!el) {
          next.push(currentLine);
          continue;
        }
        const top = el.offsetTop;
        if (prevTop !== null && Math.abs(top - prevTop) > 4) {
          currentLine += 1;
        }
        prevTop = top;
        tops.push(top);
        next.push(currentLine);
      }

      setLineIndices((prev) => {
        if (prev.length === next.length && prev.every((v, idx) => v === next[idx])) {
          return prev;
        }
        return next;
      });
    };

    computeLines();
    const ro = new ResizeObserver(computeLines);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [mode, tokens]);

  // Also recompute line breaks once fonts finish loading
  useEffect(() => {
    if (mode !== "line" || typeof document === "undefined" || !document.fonts) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (!active || !containerRef.current) return;
      const next: number[] = [];
      let currentLine = 0;
      let prevTop: number | null = null;
      for (let i = 0; i < tokens.length; i += 1) {
        const el = wordRefs.current[i];
        if (!el) {
          next.push(currentLine);
          continue;
        }
        const top = el.offsetTop;
        if (prevTop !== null && Math.abs(top - prevTop) > 4) {
          currentLine += 1;
        }
        prevTop = top;
        next.push(currentLine);
      }
      setLineIndices(next);
    });
    return () => {
      active = false;
    };
  }, [mode, tokens]);

  const show = Boolean(prefersReducedMotion || isInView);

  const Tag = as;

  if (mode === "character") {
    return (
      <Tag ref={containerRef} className={className} dir="auto">
        {charItems.map((ch, idx) => {
          const isSpace = ch === " " || ch === "\u00A0";
          return (
            <motion.span
              key={idx}
              style={{
                display: "inline-block",
                willChange: "transform, opacity, filter",
                whiteSpace: isSpace ? "pre" : undefined,
              }}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0.001, filter: `blur(${blurPx}px)`, y: initialY }
              }
              animate={
                show
                  ? { opacity: 1, filter: "blur(0px)", y: 0 }
                  : { opacity: 0.001, filter: `blur(${blurPx}px)`, y: initialY }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: delay + idx * startDelay,
                      duration,
                      ease: WILDWOOD_EASE,
                    }
              }
            >
              {isSpace ? "\u00A0" : ch}
            </motion.span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef} className={className} dir="auto">
      {tokens.map((token, idx) => {
        const stepIndex = mode === "line" ? (lineIndices[idx] ?? 0) : idx;
        const inner = token.italic ? <em>{token.text}</em> : token.text;

        return (
          <React.Fragment key={token.key}>
            {token.breakBefore ? <br /> : idx > 0 && !token.noSpaceBefore ? " " : null}
            <motion.span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              style={{
                display: "inline-block",
                willChange: "transform, opacity, filter",
              }}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0.001, filter: `blur(${blurPx}px)`, y: initialY }
              }
              animate={
                show
                  ? { opacity: 1, filter: "blur(0px)", y: 0 }
                  : { opacity: 0.001, filter: `blur(${blurPx}px)`, y: initialY }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: delay + stepIndex * startDelay,
                      duration,
                      ease: WILDWOOD_EASE,
                    }
              }
            >
              {inner}
            </motion.span>
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
