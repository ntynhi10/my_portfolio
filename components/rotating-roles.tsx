"use client";

import { useEffect, useRef, useState } from "react";

export function RotatingRoles({ phrases }: { phrases: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(Math.min(1, phrases.length - 1));

  useEffect(() => {
    const element = ref.current;
    if (!element || phrases.length < 2 || !("IntersectionObserver" in window)) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    const sync = () => {
      window.clearInterval(timer);
      if (visible && !reducedMotion.matches && !document.hidden) {
        timer = window.setInterval(() => setIndex((current) => (current + 1) % phrases.length), 3500);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [phrases]);

  return (
    <div className="roles" ref={ref}>
      <span className="sr-only">{phrases.join(". ")}.</span>
      {phrases.map((phrase, i) => (
        <span key={phrase} aria-hidden="true" className={i === index ? "role-phrase is-current" : "role-phrase"}>{phrase}</span>
      ))}
    </div>
  );
}
