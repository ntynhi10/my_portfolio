"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "@/data/portfolio";

const sections = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact me" },
];

export function SiteNav({ detail = false }: { detail?: boolean }) {
  const nav = useRef<HTMLElement>(null);
  const pending = useRef(false);
  const settleTimer = useRef<number | undefined>(undefined);
  const [active, setActive] = useState(detail ? "" : "top");

  useEffect(() => {
    if (detail) return;
    let frame = 0;
    const update = () => {
      if (pending.current) return;
      const line = (nav.current?.getBoundingClientRect().height ?? 84) + 16;
      let current = "top";
      for (const { id } of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) current = id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive(current);
      const hash = current === "top" ? "" : `#${current}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + hash);
      }
    };
    const schedule = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };
    const settle = () => {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        pending.current = false;
        schedule();
      }, 200);
    };
    const onScroll = () => pending.current ? settle() : schedule();
    const onNavigation = () => {
      const id = window.location.hash.slice(1) || "top";
      if (id === "top" || sections.some((section) => section.id === id)) {
        pending.current = true;
        setActive(id);
        settle();
      } else {
        schedule();
      }
    };
    const interrupt = () => {
      if (!pending.current) return;
      pending.current = false;
      window.clearTimeout(settleTimer.current);
      schedule();
    };
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) interrupt();
    };
    if (window.location.hash) onNavigation();
    else schedule();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", onNavigation);
    window.addEventListener("popstate", onNavigation);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer.current);
      pending.current = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", onNavigation);
      window.removeEventListener("popstate", onNavigation);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("keydown", onKey);
    };
  }, [detail]);

  const select = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (detail || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    pending.current = true;
    setActive(id);
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      pending.current = false;
      window.dispatchEvent(new Event("scroll"));
    }, 250);
  };

  const link = (id: string, label: string, className: string) => {
    const content = id === "top" ? <>{profile.shortName}<span>.</span></> : label;
    const props = {
      className,
      "aria-current": active === id ? "location" as const : undefined,
      onClick: (event: MouseEvent<HTMLAnchorElement>) => select(event, id),
    };
    return detail ? <Link key={id} href={id === "top" ? "/" : `/#${id}`} {...props}>{content}</Link> :
      <a key={id} href={`#${id}`} {...props}>{content}</a>;
  };

  return (
    <nav ref={nav} className="top" aria-label="Main navigation">
      <div className="nav-inner wrap">
        {link("top", profile.shortName + ".", "brand")}
        <div className="nav-links">
          {sections.slice(0, -1).map(({ id, label }) => link(id, label, "navl"))}
        </div>
        {link("contact", "Contact me", "btn nav-contact")}
      </div>
    </nav>
  );
}
