"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MENU_LINKS } from "@/data/wedding";

interface NavbarProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function Navbar({ isOpen, onToggle, onClose }: NavbarProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const restoreFocusRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      firstLinkRef.current?.focus({ preventScroll: true });
    } else {
      document.body.style.overflow = "";
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggleBtnRef.current?.focus({ preventScroll: true });
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        restoreFocusRef.current = true;
        setHoveredIdx(null);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const effectiveHoveredIdx = isOpen ? hoveredIdx : null;
  const activePreviewIndex = effectiveHoveredIdx ?? 0;

  return (
    <header className="site-nav-wrapper">
      <nav
        aria-label="Primary"
        className={`site-nav ${isOpen ? "is-open nav-overlay-open" : ""}`}
        role={isOpen ? "dialog" : undefined}
        aria-modal={isOpen ? "true" : undefined}
      >
        {!isOpen && <div className="nav-scrim" aria-hidden="true" />}

        <div className="nav-bar">
          <Link
            href="/"
            className="preset-nav-brand nav-brand"
            onClick={() => {
              setHoveredIdx(null);
              onClose();
            }}
          >
            Emily &amp; James
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            className="nav-toggle"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="site-nav-menu"
            onClick={() => {
              setHoveredIdx(null);
              onToggle();
            }}
          >
            <span className="nav-toggle-line nav-toggle-line-top" aria-hidden="true" />
            <span className="nav-toggle-line nav-toggle-line-bottom" aria-hidden="true" />
          </button>
        </div>

        <div
          id="site-nav-menu"
          className="nav-menu-body"
          aria-hidden={!isOpen}
          inert={!isOpen ? true : undefined}
        >
          <div className="nav-menu-column">
            <ul
              className="nav-menu-links"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {MENU_LINKS.map((item, idx) => {
                const isActive = effectiveHoveredIdx === idx;
                const isDimmed =
                  effectiveHoveredIdx !== null && effectiveHoveredIdx !== idx;
                return (
                  <li
                    key={item.label}
                    className={`nav-menu-item ${isActive ? "is-active" : ""} ${
                      isDimmed ? "is-dimmed" : ""
                    }`.trim()}
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    <Link
                      ref={idx === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      className="preset-menu-link nav-menu-link"
                      onClick={() => {
                        setHoveredIdx(null);
                        onClose();
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <p className="preset-eyebrow nav-menu-where">
              Sonoma Valley · June 14–15, 2027
            </p>
          </div>

          <div className="nav-menu-aside">
            <div className="nav-menu-preview">
              {MENU_LINKS.map((item, idx) => (
                <img
                  key={item.label}
                  src={item.previewSrc}
                  alt={item.previewAlt}
                  className="nav-menu-preview-shot"
                  style={{ opacity: activePreviewIndex === idx ? 1 : 0 }}
                />
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
