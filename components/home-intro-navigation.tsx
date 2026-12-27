"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

export function HomeIntroNavigation() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (!pathname || previousPath.current === pathname) return;
    const returningHome = pathname === "/" && previousPath.current !== null;
    document.documentElement.classList.toggle("skip-home-intro", returningHome);
    previousPath.current = pathname;
  }, [pathname]);

  return null;
}
