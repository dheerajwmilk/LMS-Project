"use client";

import { useEffect, useRef } from "react";
import styles from "./scroll-snake.module.css";

const milestones = [
  { selector: "#how-it-works", label: "Connect the dots", fruit: "🍒" },
  { selector: "#courses", label: "What will you build next?", fruit: "🍊" },
  { selector: "#faq", label: "A little clarity", fruit: "🍎" },
  { selector: "main section:last-child", label: "Your next chapter", fruit: "🍇" },
];

export default function ScrollSnake() {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const track = useRef<SVGPathElement>(null);
  const body = useRef<SVGPathElement>(null);
  const head = useRef<SVGGElement>(null);
  const fruitRefs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    let frame = 0;
    let width = innerWidth;
    let length = 1;
    let points: number[] = [];
    let previous = 0;
    let initialized = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = Math.max(0, Math.min(1, max > 0 ? scrollY / max : 0));
      root.current?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
      if (body.current && head.current) {
        body.current.style.strokeDashoffset = String(1 - progress);
        const point = body.current.getPointAtLength(length * progress);
        const next = body.current.getPointAtLength(Math.min(length,length * progress + 3));
        const angle = progress >= 1 ? 0 : Math.atan2(next.y-point.y,next.x-point.x) * 180 / Math.PI;
        head.current.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      }
      points.forEach((threshold,index) => {
        const fruit = fruitRefs.current[index];
        if (!fruit) return;
        fruit.dataset.collected = String(progress >= threshold);
        if (initialized && previous < threshold && progress >= threshold && !reduced.matches) {
          fruit.classList.remove(styles.reward);
          // Restart this short, local reward without shaking page content.
          void fruit.offsetWidth;
          fruit.classList.add(styles.reward);
          root.current?.classList.add(styles.bump);
          const timer = setTimeout(() => { fruit.classList.remove(styles.reward); root.current?.classList.remove(styles.bump); timers.delete(timer); }, 650);
          timers.add(timer);
        }
      });
      previous = progress;
      initialized = true;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const measure = () => {
      width = document.documentElement.clientWidth;
      svg.current?.setAttribute("viewBox", `0 0 ${width} 34`);
      // A shallow wave follows actual pixels, so it stays crisp on mobile.
      let d = "M 8 17";
      for (let x=8;x<width-8;x+=48) {
        const end=Math.min(x+48,width-8), span=end-x;
        d += ` C ${x+span*.25} 5 ${x+span*.75} 29 ${end} 17`;
      }
      track.current?.setAttribute("d",d); body.current?.setAttribute("d",d);
      length = body.current?.getTotalLength() ?? 1;
      const max = document.documentElement.scrollHeight-innerHeight;
      points = milestones.map((milestone,index) => {
        const section=document.querySelector(milestone.selector);
        const threshold=section && max>0 ? Math.max(0,Math.min(1,(section.getBoundingClientRect().top+scrollY-innerHeight*.25)/max)) : 1;
        const point=body.current?.getPointAtLength(length*threshold);
        if(point && fruitRefs.current[index]) fruitRefs.current[index]!.style.left=`${Math.max(14,Math.min(width-14,point.x))}px`;
        return threshold;
      });
      schedule();
    };
    const observer=new ResizeObserver(measure); observer.observe(document.body);
    addEventListener("resize",measure); addEventListener("scroll",schedule,{passive:true});
    measure();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); timers.forEach(clearTimeout); removeEventListener("resize",measure); removeEventListener("scroll",schedule); };
  },[]);
  return <div ref={root} className={styles.ribbon} role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
    <svg ref={svg} viewBox="0 0 1440 34" aria-hidden="true"><path ref={track} className={styles.track} /><path ref={body} pathLength="1" className={styles.snake} /><g ref={head} transform="translate(8 17)"><ellipse rx="7" ry="5" className={styles.head} /><circle cx="2" cy="-2" r="1" fill="#27210b" /><circle cx="2" cy="2" r="1" fill="#27210b" /></g></svg>
    {milestones.map((milestone,index)=><span key={milestone.selector} ref={node=>{fruitRefs.current[index]=node;}} className={styles.fruit} title={milestone.label} aria-hidden="true"><span>{milestone.fruit}</span><i>✦</i></span>)}
  </div>;
}
