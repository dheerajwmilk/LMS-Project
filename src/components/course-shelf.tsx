"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/lib/demo-courses";

/* Landing "Courses" section: pick a course on the left and its index card comes to the
   front of the stack on the right, showing the full lesson outline. */
export function CourseShelf({ courses }: { courses: Course[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="shelf">
      <ul className="shelf-list" role="tablist" aria-label="Sample courses" aria-orientation="vertical">
        {courses.map((course, index) => (
          <li key={course.id} data-reveal style={{ "--i": index + 1 } as React.CSSProperties}>
            <button
              type="button"
              role="tab"
              id={`shelf-tab-${course.id}`}
              aria-selected={selected === index}
              aria-controls="shelf-card"
              onClick={() => setSelected(index)}
              onMouseEnter={() => setSelected(index)}
              onFocus={() => setSelected(index)}
            >
              <span className="shelf-index">{index + 1}</span>
              <span className="shelf-text">
                <strong>{course.title}</strong>
                <small>{course.category} · {course.level} · {course.instructor}</small>
              </span>
              <ArrowRight size={16} className="shelf-arrow" />
            </button>
          </li>
        ))}
      </ul>
      <div className="shelf-stack" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
        {courses.map((course, index) => {
          const offset = (index - selected + courses.length) % courses.length;
          return (
            <article
              key={course.id}
              id={offset === 0 ? "shelf-card" : undefined}
              role={offset === 0 ? "tabpanel" : undefined}
              aria-labelledby={offset === 0 ? `shelf-tab-${course.id}` : undefined}
              aria-hidden={offset !== 0}
              className="shelf-card"
              data-offset={offset}
            >
              <div className="shelf-card-top">
                <span>{course.category}</span>
                <span>{course.lessons.length} lessons · {course.duration}</span>
              </div>
              <h3>{course.title}</h3>
              <ol>
                {course.lessons.map((lesson, i) => (
                  <li key={lesson}><span>{i + 1}</span>{i === 0 && offset === 0 ? <mark className="hl">{lesson}</mark> : lesson}</li>
                ))}
              </ol>
              <div className="shelf-card-foot">
                <p>{course.description}</p>
                <Link href={`/courses/${course.id}`} tabIndex={offset === 0 ? 0 : -1}>Open course <ArrowRight size={14} /></Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
