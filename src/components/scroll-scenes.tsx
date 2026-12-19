"use client";

import { useEffect, useState } from "react";

/* Landing page scenes. On large screens each [data-scene] fills the screen and snaps into
   place: only the active scene is shown, scrolling down swaps it for the next one and
   scrolling up brings the previous one back. On small screens, or with reduced motion,
   blocks marked [data-reveal] fade in as they scroll into view instead. With reduced
   motion the scenes still snap one at a time, without the fades. */
export function ScrollScenes() {
  const [scenes, setScenes] = useState<{ label: string; el: HTMLElement }[]>([]);
  const [active, setActive] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const large = matchMedia("(min-width: 1024px) and (min-height: 560px)");
    let cleanup = () => {};

    const start = () => {
      cleanup();
      root.classList.toggle("scenes-still", reduced.matches);
      if (large.matches) {
        const list = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
        setScenes(list.map((el) => ({ label: el.dataset.sceneLabel ?? "", el })));
        root.classList.add("scenes");
        setEnabled(true);
        const ratios = new Map<Element, number>();
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => ratios.set(entry.target, entry.intersectionRatio));
            let best = 0; let bestRatio = -1;
            list.forEach((el, index) => { const r = ratios.get(el) ?? 0; if (r > bestRatio) { bestRatio = r; best = index; } });
            list.forEach((el, index) => { if (index === best) el.dataset.active = ""; else delete el.dataset.active; });
            setActive(best);
          },
          { threshold: [0, 0.25, 0.5, 0.75, 1] },
        );
        list.forEach((el) => observer.observe(el));
        cleanup = () => { observer.disconnect(); root.classList.remove("scenes"); list.forEach((el) => delete el.dataset.active); setEnabled(false); };
      } else if (!reduced.matches) {
        const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        items.forEach((item) => { if (item.getBoundingClientRect().top < innerHeight * 0.92) item.dataset.shown = ""; });
        root.classList.add("reveal-ready");
        const observer = new IntersectionObserver(
          (entries) => entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) el.dataset.shown = "";
            else if (entry.boundingClientRect.top > 0) delete el.dataset.shown;
          }),
          { rootMargin: "0px 0px -8% 0px" },
        );
        items.forEach((item) => observer.observe(item));
        cleanup = () => { observer.disconnect(); root.classList.remove("reveal-ready"); };
      }
    };

    start();
    large.addEventListener("change", start);
    reduced.addEventListener("change", start);
    return () => { cleanup(); large.removeEventListener("change", start); reduced.removeEventListener("change", start); };
  }, []);

  if (!enabled) return null;
  return (
    <nav className="scene-nav" aria-label="Page sections">
      {scenes.map((scene, index) => (
        <button
          key={scene.label}
          type="button"
          aria-label={scene.label}
          aria-current={index === active ? "true" : undefined}
          onClick={() => scene.el.scrollIntoView({ behavior: "smooth" })}
        >
          <span>{scene.label}</span>
        </button>
      ))}
    </nav>
  );
}
