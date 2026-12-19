"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { Course } from "@/lib/demo-courses";

export function DashboardIntro({ upNext, completed, enrolled, done, total, finished, library, goal, onGoal }: {
  upNext?: Course; completed: number[]; enrolled: number; done: number; total: number; finished: number; library: number; goal: number; onGoal: (goal: number) => void;
}) {
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const current = upNext ? upNext.lessons.findIndex((_, index) => !completed.includes(index)) : -1;
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="page-date">{today}</span>
          <h1>Dashboard</h1>
        </div>
      </div>
      <div className="dashboard-intro">
        <section className="up-next" aria-labelledby="up-next-title">
          {upNext && current >= 0 ? (
            <>
              <div className="up-next-head"><span>Up next</span><span>{upNext.category} · {upNext.instructor}</span></div>
              <h2 id="up-next-title">{upNext.title}</h2>
              <p className="up-next-lesson">
                <span>Lesson {current + 1} of {upNext.lessons.length}</span>
                <mark className="hl">{upNext.lessons[current]}</mark>
              </p>
              <ol className="lesson-track" aria-label={`${completed.length} of ${upNext.lessons.length} lessons complete`}>
                {upNext.lessons.map((lesson, index) => (
                  <li key={lesson} className={completed.includes(index) ? "is-done" : index === current ? "is-current" : ""} title={lesson}>
                    {completed.includes(index) && <Check size={10} strokeWidth={2.5} />}
                  </li>
                ))}
              </ol>
              <div className="up-next-actions">
                <Button asChild size="lg"><Link href={`/courses/${upNext.id}`}>Continue lesson <ArrowRight size={16} /></Link></Button>
                <Button asChild size="lg" variant="outline"><Link href="/courses">Explore the library</Link></Button>
              </div>
            </>
          ) : (
            <>
              <div className="up-next-head"><span>Up next</span></div>
              <h2 id="up-next-title">Nothing in progress</h2>
              <p className="up-next-lesson"><span>Pick a course from the library to start your first lesson</span></p>
              <div className="up-next-actions">
                <Button asChild size="lg"><Link href="/courses">Explore the library <ArrowRight size={16} /></Link></Button>
              </div>
            </>
          )}
        </section>
        <section className="focus-card" aria-labelledby="focus-title">
          <h2 id="focus-title" className="card-label">Daily goal</h2>
          <div className="focus-minutes"><strong>{goal}</strong><span>min a day</span></div>
          <div className="goal-options" aria-label="Daily learning goal">
            {[15, 30, 45, 60].map(minutes => <Button key={minutes} variant="ghost" className={goal === minutes ? "selected" : ""} aria-pressed={goal === minutes} onClick={() => onGoal(minutes)}>{minutes}</Button>)}
          </div>
          <div className="focus-progress">
            <div><span>Lessons completed</span><strong>{done} of {total}</strong></div>
            <Progress value={total ? done / total * 100 : 0} aria-label="Total lesson completion" className="progress-track" />
          </div>
          <Link href="/my-learning" className="text-link">Continue learning <ArrowRight size={14} /></Link>
        </section>
      </div>
      <div className="learning-summary" aria-label="Learning summary">
        <div><span>Enrolled courses</span><strong>{enrolled}</strong><small>of {library} in the library</small></div>
        <div><span>Lessons completed</span><strong>{done}</strong><small>of {total} in your courses</small></div>
        <div><span>Courses completed</span><strong>{finished}</strong><small>of {enrolled} enrolled</small></div>
      </div>
    </>
  );
}
