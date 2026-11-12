import { Code2, PenTool, Layers3, BarChart3, Workflow, Orbit } from "lucide-react";
import type { Course } from "@/lib/demo-courses";

const covers = {
  design: { icon: PenTool, label: "DESIGN", title: "Interfaces that\nmake sense.", color: "#b5a1ff" },
  code: { icon: Code2, label: "REACT", title: "Think in\ncomponents.", color: "#6dd5e7" },
  brand: { icon: Layers3, label: "BRANDING", title: "Make your\nstory matter.", color: "#e6ac8b" },
  data: { icon: BarChart3, label: "DATA", title: "Beyond the\nnumbers.", color: "#cbdc81" },
  product: { icon: Workflow, label: "PRODUCT", title: "From problem\nto possibility.", color: "#ecc86c" },
  motion: { icon: Orbit, label: "MOTION", title: "Ideas in\nmotion.", color: "#dc9fc0" },
};

export function CourseArt({ course, compact = false }: { course: Course; compact?: boolean }) {
  const cover = covers[course.art];
  const Mark = cover.icon;
  return <div className={`course-art editorial-cover ${course.color} ${compact ? "compact-art" : ""}`} style={{ "--cover-accent": cover.color } as React.CSSProperties} aria-hidden="true">
    <div className="cover-grid" />
    <span className="editorial-label"><span />{cover.label}<small>LEARNLY / CLASS</small></span>
    <Mark className="editorial-icon" strokeWidth={1.1} />
    {!compact && <><strong className="editorial-title">{cover.title}</strong><span className="editorial-bottom">{course.lessons.length} LESSONS <span>↗</span></span></>}
  </div>;
}
