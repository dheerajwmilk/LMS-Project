"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCheck, Flame, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CourseArt } from "./course-art";
import { courses } from "@/lib/demo-courses";

export function DashboardIntro({ name, enrolled, done, total, finished, goal, onGoal }: {
  name: string; enrolled: number; done: number; total: number; finished: number; goal: number; onGoal: (goal: number) => void;
}) {
  return (
    <>
      <div className="dashboard-intro">
        <section className="welcome-stage">
          <span className="welcome-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h1>Good to see you, {name.split(" ")[0]}<span>.</span></h1>
          <p>A little focus. A new skill. A step closer.<br />Pick up where you left off, or find your next challenge.</p>
          <div className="course-fan" aria-hidden="true">
            {[courses[0], courses[1], courses[3]].map(course => <div key={course.id}><CourseArt course={course} /></div>)}
          </div>
          <Button asChild className="welcome-cta"><Link href="/courses">Explore the library <ArrowUpRight size={17} /></Link></Button>
          <span className="welcome-footnote">Practical skills. Your pace. Your future.</span>
        </section>
        <section className="focus-card" aria-labelledby="focus-title">
          <div className="focus-flame"><Flame size={38} strokeWidth={1.3} /></div>
          <h2 id="focus-title">Make room to grow.</h2>
          <p>One focused session is a good start.<br />Set your daily learning goal.</p>
          <div className="focus-label"><span><Target size={14} /> Daily focus</span><span>Your choice</span></div>
          <div className="focus-minutes"><strong>{goal}</strong><span>minutes / day</span></div>
          <div className="goal-options" aria-label="Daily learning goal">
            {[15,30,45,60].map(minutes => <Button key={minutes} variant="ghost" className={goal === minutes ? "selected" : ""} aria-pressed={goal === minutes} onClick={() => onGoal(minutes)}>{minutes} min</Button>)}
          </div>
          <div className="focus-progress"><div><span>Your learning progress</span><strong>{done} / {total}</strong></div><Progress value={total ? done / total * 100 : 0} aria-label="Total lesson completion" /><small>Lessons completed across your enrolled courses</small></div>
          <Link href="/my-learning" className="focus-link">Continue learning <ArrowUpRight size={16} /></Link>
        </section>
      </div>
      <div className="learning-summary" aria-label="Learning summary">
        <div><BookOpen size={19} /><strong>{String(enrolled).padStart(2,"0")}</strong><span>Enrolled courses</span></div>
        <div><CheckCheck size={19} /><strong>{String(done).padStart(2,"0")}</strong><span>Lessons completed</span></div>
        <div><Target size={19} /><strong>{String(finished).padStart(2,"0")}</strong><span>Courses completed</span></div>
      </div>
    </>
  );
}
