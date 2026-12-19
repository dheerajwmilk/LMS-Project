import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseShelf } from "@/components/course-shelf";
import { courses } from "@/lib/demo-courses";
import { ScrollScenes } from "@/components/scroll-scenes";
import { InstructorMascot } from "@/components/instructor-mascot";
import { instructors } from "@/lib/instructors";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "Learnly · Learn development, design and data by building",
  description: "Self-paced courses in development, design and data. Follow a short outline, practise in every lesson and pick up where you left off.",
};

const steps = [
  { title: "Find your starting point", text: "Choose a subject that interests you. See the course outline and know what you will learn before you begin." },
  { title: "Learn by making things", text: "Work through focused lessons, try each idea in a small exercise, and turn what you learn into something of your own." },
  { title: "Keep a steady pace", text: "Set a daily goal, keep track of completed lessons, and return to exactly where you left off." },
];
const faqs = [
  ["Can I try Learnly without an account?", "Yes. Choose Start learning, then Explore with a demo account. You can try the dashboard, save courses, and track sample lesson progress."],
  ["Are these real courses?", "This is the first-stage Learnly preview. Course content and instructors are sample data. Full video streaming, real accounts, and payments are not available yet."],
  ["Where is my progress saved?", "Demo course progress is saved in this browser. It does not sync between devices. Your demo profile is kept for the browser session."],
  ["Do I need any experience?", "The sample library includes beginner and intermediate courses. Use the level and category filters to find a starting point that fits you."],
];

/* Optional hero scene: drop a wide image at public/images/hero-desk.jpg (see docs/hero-scene.md). */
const hasScene = existsSync(path.join(process.cwd(), "public/images/hero-desk.jpg"));

const preview = courses[0];

const react = courses[1].lessons;
const design = courses[0].lessons;
const studyLog: { day: string; lesson?: string; minutes: number; today?: boolean }[] = [
  { day: "Mon", lesson: react[0], minutes: 16 },
  { day: "Tue", lesson: react[1], minutes: 24 },
  { day: "Wed", lesson: design[1], minutes: 12 },
  { day: "Thu", lesson: react[2], minutes: 33 },
  { day: "Fri", lesson: design[2], minutes: 22 },
  { day: "Sat", lesson: react[3], minutes: 40, today: true },
  { day: "Sun", minutes: 0 },
];
const previewDone = [0, 1, 2];
const previewCurrent = 3;

function Logo() {
  return <Link href="/" className={styles.logo} aria-label="Learnly home"><span className="wordmark"><span>learn</span>ly</span></Link>;
}

/* The hero shows the product itself: a course outline with the current lesson marked. */
function WorkspacePreview() {
  return <div className={styles.window} aria-label="Preview of a course in the student workspace" role="img">
    <div className={styles.windowBar}><span><i /><i /><i /></span><span>Learnly · {preview.title}</span><span /></div>
    <div className={styles.windowBody}>
      <aside className={styles.outline}>
        <div className={styles.outlineHead}><span>Course content</span><span>{previewDone.length} of {preview.lessons.length}</span></div>
        <ol>{preview.lessons.map((lesson, index) => {
          const done = previewDone.includes(index); const current = index === previewCurrent;
          return <li key={lesson} className={current ? styles.current : done ? styles.done : ""}>
            <span className={styles.num}>{done ? <Check size={12} strokeWidth={2} /> : String(index + 1)}</span>
            <span>{lesson}</span>
          </li>;
        })}</ol>
      </aside>
      <div className={styles.lesson}>
        <span className={styles.lessonMeta}>{preview.category} · Lesson {previewCurrent + 1} of {preview.lessons.length}</span>
        <h3>{preview.lessons[previewCurrent]}</h3>
        <p>Pick two typefaces and build a five-step scale for a small settings screen. Compare it with an app you use every day.</p>
        <div className={styles.exercise}>
          <span>Exercise</span>
          <ol><li>Choose a body size and a heading size</li><li>Add three steps in between</li><li>Set the settings screen in your scale</li></ol>
        </div>
        <div className={styles.lessonFoot}>
          <div className={styles.goal}><span>Today</span><strong>18 <small>of 30 min</small></strong><div className={styles.goalBar}><span style={{ width: "60%" }} /></div></div>
          <span className={styles.lessonButton}><Check size={14} strokeWidth={2} /> Mark complete</span>
        </div>
      </div>
    </div>
  </div>;
}

export default function Home() {
  return <div className={styles.home}>
    <ScrollScenes />
    <a href="#main" className={styles.skip}>Skip to content</a>
    <header className={styles.header}>
      <Logo />
      <nav aria-label="Website navigation"><a href="#courses">Courses</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
      <Button variant="outline" asChild className={styles.signin}><Link href="/login">Student login</Link></Button>
    </header>
    <main id="main">
      <div className={`${styles.stage} ${styles.heroStage}`} data-scene data-scene-label="Intro">
      <section className={`${styles.hero} ${hasScene ? styles.withScene : ""}`}>
        {hasScene && <div className={styles.scene} aria-hidden="true" />}
        <div className={styles.heroCopy}>
          <h1>Learn to <mark className="hl">build</mark> things, one short lesson at a time</h1>
          <p>Practical courses in design, development and data. Follow a clear outline, practise in every lesson and pick up exactly where you left off.</p>
          <div className={styles.actions}>
            <Button asChild size="lg"><Link href="/login">Start learning <ArrowRight size={16} /></Link></Button>
            <Button variant="outline" asChild size="lg"><a href="#courses">Browse courses</a></Button>
          </div>
        </div>
        <div className={styles.heroVisual}><WorkspacePreview /></div>
      </section>

      <div className={styles.disciplines} data-reveal><span>Courses in</span><ul><li>Development</li><li>Design</li><li>Product</li><li>Marketing</li><li>Data</li></ul></div>
      </div>

      <div className={styles.stage} data-scene data-scene-label="How it works">
      <section id="how-it-works" className={styles.section}>
        <div className={styles.sectionHeading} data-reveal><h2>A clear next step every time you sit down</h2><p>Big goals feel smaller with a clear next step. A course to start, a project to try, and a little progress every day.</p></div>
        <ol className={styles.steps}>
          <li data-reveal style={{ "--i": 0 } as React.CSSProperties}>
            <div className={styles.vignette} aria-hidden="true">
              <div className={styles.chips}><span>Development</span><span className={styles.chipOn}>Design</span><span>Data</span></div>
              <div className={styles.miniCard}>
                <strong>{courses[0].title}</strong>
                <ol>{courses[0].lessons.slice(0, 3).map((lesson, i) => <li key={lesson}><span>{i + 1}</span>{lesson}</li>)}</ol>
                <small>{courses[0].lessons.length} lessons · {courses[0].duration}</small>
              </div>
            </div>
            <span className={styles.stepNum}>Step 1</span>
            <h3>{steps[0].title}</h3><p>{steps[0].text}</p>
          </li>
          <li data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className={styles.vignette} aria-hidden="true">
              <div className={styles.miniExercise}>
                <span className={styles.miniLabel}>Exercise · Lesson 4</span>
                <ul>
                  <li className={styles.checked}><i><Check size={10} strokeWidth={2.5} /></i>Choose a body size</li>
                  <li className={styles.checked}><i><Check size={10} strokeWidth={2.5} /></i>Add three steps in between</li>
                  <li><i /><mark className="hl">Set the screen in your scale</mark></li>
                </ul>
                <span className={styles.miniButton}><Check size={12} strokeWidth={2} /> Mark complete</span>
              </div>
            </div>
            <span className={styles.stepNum}>Step 2</span>
            <h3>{steps[1].title}</h3><p>{steps[1].text}</p>
          </li>
          <li data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <div className={styles.vignette} aria-hidden="true">
              <div className={styles.miniPace}>
                <div className={styles.miniPaceHead}><span className={styles.miniLabel}>Today</span><strong>18 <small>of 30 min</small></strong></div>
                <div className={styles.miniBar}><span /></div>
                <div className={styles.week}>{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className={i === 5 ? styles.dayNow : i < 5 ? (i === 3 ? styles.dayMet : styles.dayDone) : ""}><i />{d}</span>)}</div>
                <div className={styles.resume}><span>Resume</span>Lesson 4 · A type system that works</div>
              </div>
            </div>
            <span className={styles.stepNum}>Step 3</span>
            <h3>{steps[2].title}</h3><p>{steps[2].text}</p>
          </li>
        </ol>
      </section>
      </div>

      <div className={styles.stage} data-scene data-scene-label="Courses">
      <section id="courses" className={`${styles.section} ${styles.coursesSection}`}>
        <div className={styles.shelfIntro} data-reveal>
          <h2>Start with one of these</h2>
          <p>A preview of the student library. Each course is a short outline of lessons with an exercise in every one.</p>
        </div>
        <CourseShelf courses={[courses[1], courses[0], courses[3]]} />
        <div className={styles.courseFoot} data-reveal style={{ "--i": 4 } as React.CSSProperties}><span>Sample courses for this first-stage preview</span><Button asChild variant="outline"><Link href="/courses">View the full library</Link></Button></div>
      </section>
      </div>

      <div className={styles.stage} data-scene data-scene-label="Instructors">
      <section id="instructors" className={`${styles.section} ${styles.team}`}>
        <div className={styles.teamHead} data-reveal>
          <h2>Meet your instructors</h2>
          <p>The people behind each course. Hover or tap a card to see where they have worked</p>
        </div>
        <ul className={styles.teamGrid}>
          {instructors.map((person, index) => {
            const course = courses.find((c) => c.id === person.courseId);
            return (
              <li key={person.name} className={styles.person} tabIndex={0} data-reveal style={{ "--i": index } as React.CSSProperties} aria-label={`${person.name}, ${person.role}`}>
                <div className={styles.portrait}><InstructorMascot kind={person.mascot} /></div>
                <div className={styles.who}><strong>{person.name}</strong><span>{person.role}</span></div>
                <div className={styles.bio}>
                  <p className={styles.bioName}>{person.name}</p>
                  <p className={styles.bioYears}><strong>{person.years}</strong> years in the field</p>
                  <dl>
                    <div><dt>Previously</dt><dd>{person.previously.join(", ")}</dd></div>
                  </dl>
                  {course && <Link href={`/courses/${course.id}`} className={styles.bioCourse}>Teaches {course.title}</Link>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      </div>

      <div className={styles.stage} data-scene data-scene-label="Dashboard">
      <section className={`${styles.section} ${styles.logSection}`}>
        <div className={styles.logCopy} data-reveal>
          <h2>Your courses, goals and <mark className="hl">progress</mark> in one place</h2>
          <p>Keep your courses, saved ideas and daily goal together. Less searching for where you stopped, more time for the next lesson.</p>
          <dl className={styles.logStats}>
            <div><dt>Enrolled courses</dt><dd>3</dd></div>
            <div><dt>Lessons finished</dt><dd>6</dd></div>
            <div><dt>Daily goal</dt><dd>30 min</dd></div>
          </dl>
          <Button asChild size="lg"><Link href="/login">Try the student dashboard <ArrowRight size={16} /></Link></Button>
        </div>
        <figure className={styles.studyLog} data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <figcaption className={styles.logHead}><h3>Study log</h3><span>Sample week</span></figcaption>
          <div className={styles.logTrack} aria-hidden="true"><span className={styles.logGoal} style={{ "--at": `${(30 / 60) * 100}%` } as React.CSSProperties}>30 min goal</span></div>
          <ol className={styles.logRows}>
            {studyLog.map((row, index) => (
              <li key={row.day} className={row.today ? styles.logToday : row.minutes ? undefined : styles.logEmpty} style={{ "--i": index, "--w": `${Math.min(row.minutes / 60, 1) * 100}%` } as React.CSSProperties}>
                <span className={styles.logDay}>{row.today ? "Today" : row.day}</span>
                <span className={styles.logEntry}><i aria-hidden="true" /><em>{row.lesson ?? "Nothing yet"}</em></span>
                <span className={styles.logMin}>{row.minutes ? `${row.minutes}m` : ""}</span>
              </li>
            ))}
          </ol>
          <p className={styles.logFoot}><strong>2h 27m</strong> this week <span aria-hidden="true">·</span> goal met <strong>2 of 6</strong> days</p>
        </figure>
      </section>
      </div>

      <div className={styles.stage} data-scene data-scene-label="FAQ">
      <section id="faq" className={`${styles.section} ${styles.faq}`}>
        <div data-reveal><h2>Questions before you start</h2><p>What you can explore in this version of Learnly</p></div>
        <div>{faqs.map(([question, answer], index) => <details key={question} data-reveal style={{ "--i": index } as React.CSSProperties}><summary>{question}<span aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
      </div>

      <div className={styles.stage} data-scene data-scene-label="Start">
      <section className={styles.finalCta}>
        <h2 data-reveal>Pick a course and start your first lesson</h2>
        <p data-reveal style={{ "--i": 1 } as React.CSSProperties}>Explore the demo. No payment required.</p>
        <span data-reveal style={{ "--i": 2 } as React.CSSProperties}><Button asChild size="lg"><Link href="/login">Start learning <ArrowRight size={16} /></Link></Button></span>
      </section>
      <footer className={styles.footer}><Logo /><span>© {new Date().getFullYear()} Learnly</span><Link href="/login">Student login</Link></footer>
      </div>
    </main>
  </div>;
}
