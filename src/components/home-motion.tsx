"use client";

import { useEffect, useRef } from "react";
import ScrollSnake from "./scroll-snake";
import styles from "./home-motion.module.css";

const snake = "M18 8 C18 40 48 40 48 72 S18 104 18 136 S48 168 48 200 S18 232 18 264 S48 296 48 328 S18 360 18 392";
const trail = "M20 50 H240 Q270 50 270 25 Q270 5 300 5 H360 Q390 5 390 30 V70 Q390 95 420 95 H580 Q610 95 610 70 V30 Q610 5 640 5 H700 Q730 5 730 25 Q730 50 760 50 H980";

export function JourneyTrail() {
  return <div className={styles.trail} aria-hidden="true"><svg viewBox="0 0 1000 100" fill="none"><path d={trail} className={styles.track} /><path d={trail} pathLength="1" data-journey-path className={styles.trailFill} /><circle cx="20" cy="50" r="5" fill="currentColor" /><circle cx="980" cy="50" r="5" className={styles.end} /></svg><div><span>01 · DISCOVER</span><span>02 · BUILD</span><span>03 · GROW</span></div></div>;
}

export function HomeMotion() {
  const rail = useRef<HTMLDivElement>(null);
  const fill = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);



  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const hero = document.querySelector<HTMLElement>("[data-parallax]");
    const journey = document.querySelector<HTMLElement>("#how-it-works");
    const journeyPath = document.querySelector<SVGPathElement>("[data-journey-path]");
    const length = fill.current?.getTotalLength() ?? 1;
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    const reveal = () => {
      observer?.disconnect();
      sections.forEach(section => section.removeAttribute("data-motion-pending"));
      if (reduced.matches) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.removeAttribute("data-motion-pending"); observer?.unobserve(entry.target); }
      }), { threshold: 0.08 });
      sections.forEach(section => {
        if(section.getBoundingClientRect().top > innerHeight) { section.setAttribute("data-motion-pending", ""); observer?.observe(section); }
      });
    };
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = Math.max(0, Math.min(1, max > 0 ? scrollY / max : 0));




      if (fill.current) {
        fill.current.style.strokeDashoffset = String(1 - progress);
        const point = fill.current.getPointAtLength(length * progress);
        head.current?.setAttribute("cx", String(point.x)); head.current?.setAttribute("cy", String(point.y));
      }
      rail.current?.style.setProperty("--read-progress", String(progress));
      if (hero) hero.style.transform = reduced.matches ? "none" : `translate3d(0,${Math.min(scrollY, 800) * .055}px,0)`;
      if (journey && journeyPath) {
        const rect = journey.getBoundingClientRect();
        const amount = reduced.matches ? 1 : Math.max(0,Math.min(1,(innerHeight * .85 - rect.top) / (rect.height * .8)));
        journeyPath.style.strokeDashoffset = String(1 - amount);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const preference = () => { reveal(); schedule(); };
    reveal(); update();
    const resize = new ResizeObserver(schedule); resize.observe(document.body);
    addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule);
    reduced.addEventListener("change", preference);
    return () => { cancelAnimationFrame(frame); observer?.disconnect(); resize.disconnect(); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); reduced.removeEventListener("change", preference); sections.forEach(section=>section.removeAttribute("data-motion-pending")); if(hero) hero.style.removeProperty("transform"); };
  }, []);
  return <><ScrollSnake /><div className={styles.rail} ref={rail} aria-hidden="true"><span>YOUR JOURNEY</span><svg viewBox="0 0 66 400" fill="none"><path d={snake} className={styles.track} /><path d={snake} ref={fill} pathLength="1" className={styles.fill} /><circle ref={head} cx="18" cy="8" r="4" className={styles.head} /></svg><span>KEEP GOING ↓</span></div></>;
}

