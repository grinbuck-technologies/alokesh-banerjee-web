"use client";

import { useCallback, useState } from "react";
import { Nav } from "./Nav";
import { IntroCurtain } from "./IntroCurtain";

/**
 * Coordinates Nav and IntroCurtain so clicking the "AB" logo replays the
 * curtain: IntroCurtain is keyed by playCount, so bumping it forces a clean
 * remount/restart instead of stacking overlays on rapid re-clicks.
 */
export function SiteChrome() {
  const [playCount, setPlayCount] = useState(0);

  const replay = useCallback(() => {
    setPlayCount((count) => count + 1);
  }, []);

  return (
    <>
      <IntroCurtain key={playCount} />
      <Nav onLogoClick={replay} />
    </>
  );
}
