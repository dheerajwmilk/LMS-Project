import { ArrowRight, Code2, PenTool, Layers3, BarChart3, Workflow, Orbit } from "lucide-react";
import type { Course } from "@/lib/demo-courses";

const marks = {
  design: PenTool,
  code: Code2,
  brand: Layers3,
  data: BarChart3,
  product: Workflow,
  motion: Orbit,
};

/* A course cover drawn like an index card: the start of the course outline on ruled lines. */
export function CourseArt({ course, compact = false }: { course: Course; compact?: boolean }) {
  if (compact) {
    const Mark = marks[course.art];
    return (
      <div className="course-art compact-art" aria-hidden="true">
        <Mark size={18} strokeWidth={1.5} />
      </div>
    );
  }
  return (
    <div className="course-art index-card" aria-hidden="true">
      <div className="index-card-top">
        <span>{course.category}</span>
      </div>
      <ol className="index-card-lessons">
        {course.lessons.slice(0, 4).map((lesson, index) => (
          <li key={lesson}><span>{index + 1}</span><em>{lesson}</em></li>
        ))}
      </ol>
      <span className="index-card-meta">
        <span>{course.lessons.length} lessons · {course.duration}</span>
        <span className="index-card-open">Start with lesson 1 <ArrowRight size={12} /></span>
      </span>
    </div>
  );
}
