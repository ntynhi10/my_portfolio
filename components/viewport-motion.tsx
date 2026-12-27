"use client";

import { useEffect, useRef } from "react";

export function useViewportEntry<T extends Element>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle("has-entered", entry.isIntersecting && entry.intersectionRatio >= 0.1);
    }, { threshold: 0.1 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove("has-entered");
    };
  }, []);

  return ref;
}

export function MotionDot() {
  const ref = useViewportEntry<HTMLSpanElement>();
  return <span ref={ref} className="dot">.</span>;
}
