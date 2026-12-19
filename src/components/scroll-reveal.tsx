"use client";

import { useEffect } from "react";

/* Reveals [data-reveal] blocks as they scroll into view and hides them again when the
   page scrolls back up past them. Content stays visible without JavaScript and for
   people who prefer reduced motion. */
export function ScrollReveal() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    items.forEach((item) => {
      const top = item.getBoundingClientRect().top;
      if (top < innerHeight * 0.92) item.dataset.shown = "";
    });
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.dataset.shown = "";
          else if (entry.boundingClientRect.top > 0) delete el.dataset.shown;
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
  return null;
}
