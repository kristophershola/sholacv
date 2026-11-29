"use client";

import React from "react";
import { PillButton } from "./PillButton";
import { SplitText } from "./SplitText";
import { WildwoodShell } from "./WildwoodShell";

export function NotFoundContent() {
  return (
    <WildwoodShell>
      <section className="section-not-found" aria-label="Page not found">
        <p className="preset-eyebrow not-found-eyebrow">Page not found</p>

        <div className="not-found-heading">
          <SplitText
            as="h1"
            className="preset-section-h2"
            mode="line"
            initialY={40}
            startDelay={0.06}
            delay={0.05}
            duration={0.9}
            threshold={0.1}
            segments={[
              { text: "This page has wandered off," },
              { text: "like the best man.", italic: true },
            ]}
          />
        </div>

        <p className="preset-body-compact not-found-body">
          Whatever you were looking for is not here. The invitation, happily, is
          exactly where you left it.
        </p>

        <PillButton label="Back to the invitation" href="/" />
      </section>
    </WildwoodShell>
  );
}
