"use client";

// Computed at request time in the browser, not baked in at build time -
// this route is fully static, so a plain server-rendered year would freeze
// at whatever the last build happened to see.
export function CopyrightYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
