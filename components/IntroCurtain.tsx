"use client";

import { useState } from "react";

/**
 * Full-viewport intro overlay. Timing is driven entirely by the CSS
 * animation in globals.css (including the prefers-reduced-motion
 * override), not JS state - this just unmounts once that animation
 * finishes. Replays on every mount by design (see SiteChrome), not
 * session-gated.
 */
export function IntroCurtain() {
  const [finished, setFinished] = useState(false);

  if (finished) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      onAnimationEnd={() => setFinished(true)}
      className="intro-curtain-overlay fixed inset-0 z-50 flex items-center justify-center bg-curtain"
    >
      <span className="intro-curtain-text text-2xl font-semibold tracking-[0.35em] text-background sm:text-4xl">
        ALOKESH BANERJEE
      </span>
    </div>
  );
}
