import React from "react";
import Link from "next/link";
import { FOOTER_STRIP } from "@/data/wedding";

export function Footer({ inert = false }: { inert?: boolean }) {
  return (
    <footer className="site-footer" inert={inert ? true : undefined}>
      <div className="footer-strip">
        {FOOTER_STRIP.map((photo) => (
          <div key={photo.alt} className={`footer-strip-frame ${photo.className}`}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>

      <div className="footer-body">
        <div className="footer-identity">
          <p className="preset-section-h2 footer-wordmark">Emily &amp; James</p>
          <p className="preset-body-loose footer-note">
            Two days in the Sonoma Valley, and every person who got us here.
            Wildwood Oak, June the fourteenth and fifteenth, two thousand and
            twenty-seven.
          </p>
        </div>

        <div className="footer-links-group">
          <div className="footer-col">
            <p className="preset-eyebrow footer-col-head">The weekend</p>
            <ul className="footer-col-list">
              <li>
                <Link href="/#invitation" className="preset-body-compact footer-link">
                  The Invitation
                </Link>
              </li>
              <li>
                <Link href="/#ceremony" className="preset-body-compact footer-link">
                  The Ceremony
                </Link>
              </li>
              <li>
                <Link href="/#reception" className="preset-body-compact footer-link">
                  The Reception
                </Link>
              </li>
              <li>
                <Link href="/#morning-after" className="preset-body-compact footer-link">
                  The Morning After
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="preset-eyebrow footer-col-head">Practical</p>
            <ul className="footer-col-list">
              <li>
                <Link href="/#save-the-date" className="preset-body-compact footer-link">
                  Save the date
                </Link>
              </li>
              <li>
                <Link href="/#details" className="preset-body-compact footer-link">
                  The Details
                </Link>
              </li>
              <li>
                <Link href="/#rsvp" className="preset-body-compact footer-link">
                  RSVP
                </Link>
              </li>
              <li>
                <span className="preset-body-compact footer-static-item">
                  Registry
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-rule" aria-hidden="true" />

      <div className="footer-credit-bar">
        <p className="preset-eyebrow footer-credit-text">
          Emily &amp; James · June 14–15, 2027 &nbsp;|&nbsp;{" "}
          <a
            href="https://designbyflor.art/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-credit-link"
          >
            Designed by Flo
          </a>
        </p>
      </div>
    </footer>
  );
}
