"use client";

import { useCallback, useState } from "react";
import Nav from "./Nav";
import IntroCurtain from "./IntroCurtain";

export default function SiteChrome() {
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
