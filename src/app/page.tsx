import { HomeMotion, JourneyTrail } from "@/components/home-motion";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Check, Code2, GraduationCap, Layers3, Play, Sparkles, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseArt } from "@/components/course-art";
import { courses } from "@/lib/demo-courses";
import styles from "./landing.module.css";

export const metadata: Metadata = { title: "Learnly | Learn it. Build it. Make it yours.", description: "Explore practical courses in development, design, and data. Find your next skill and build it at your own pace." };
const steps = [
  { icon: BookOpen, title: "Find your starting point.", text: "Choose a subject that interests you. See the course outline and know what you will learn before you begin." },
  { icon: Code2, title: "Learn by making things.", text: "Work through focused lessons, explore new ideas, and turn what you learn into something of your own." },
  { icon: Target, title: "Build a little momentum.", text: "Set a daily goal, keep track of completed lessons, and return to exactly where you left off." },
];
const faqs = [
  ["Can I try Learnly without an account?", "Yes. Choose Start exploring, then Explore with a demo account. You can try the dashboard, save courses, and track sample lesson progress."],
  ["Are these real courses?", "This is the first-stage Learnly preview. Course content and instructors are sample data. Full video streaming, real accounts, and payments are not available yet."],
  ["Where is my progress saved?", "Demo course progress is saved in this browser. It does not sync between devices. Your demo profile is kept for the browser session."],
  ["Do I need any experience?", "The sample library includes beginner and intermediate courses. Use the level and category filters to find a starting point that fits you."],
];

export default function Home() {
  return <div className={styles.home}>
    <HomeMotion />
    <a href="#main" className={styles.skip}>Skip to content</a>
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="Learnly home"><span><GraduationCap size={24} /></span>learnly<span className={styles.dot}>.</span></Link>
      <nav aria-label="Website navigation"><a href="#courses">Courses</a><a href="#how-it-works">The learning path</a><a href="#faq">FAQs</a></nav>
      <Button variant="outline" asChild className={styles.signin}><Link href="/login">Student login <ArrowUpRight size={15} /></Link></Button>
    </header>
    <main id="main">
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <a href="#courses" className={styles.announcement}><span /> Your next chapter starts here <ArrowUpRight size={13} /></a>
          <h1>More than lessons.<br />Skills you can<br /><em>make your own.</em></h1>
          <p>Go from “I want to learn” to “I made this.” Explore design, development, and data through practical lessons, at your own pace.</p>
          <div className={styles.actions}><Button asChild size="lg"><Link href="/login">Start exploring <ArrowUpRight size={17} /></Link></Button><Button variant="outline" asChild size="lg"><a href="#courses">Explore courses <ArrowRight size={16} /></a></Button></div>
          <div className={styles.checks}><span><Check size={13} /> Beginner-friendly</span><span><Check size={13} /> Learn at your pace</span><span><Check size={13} /> Try the demo</span></div>
        </div>
        <div className={styles.heroVisual} data-parallax>
          <div className={styles.visualLabel}><span /><span>YOUR IDEAS. BROUGHT TO LIFE.</span><Sparkles size={14} /></div>
          <div className={styles.editor}>
            <div className={styles.editorTop}><span><i /><i /><i /></span><span>your-next-chapter.tsx</span><Code2 size={14} /></div>
            <div className={styles.code}><span>01 <b>const</b> yourNextChapter = &#123;</span><span>02 &nbsp; curiosity: <em>"Always on"</em>,</span><span>03 &nbsp; smallSteps: <b>true</b>,</span><span>04 &nbsp; possibilities: <em>"Endless"</em></span><span>05 &#125;;</span><span>06 </span><span>07 <b>await</b> you.<strong>start</strong>();<i /></span></div>
            <div className={styles.editorBottom}><span><span /> Ready when you are</span><span>Learn → Build → Repeat</span></div>
          </div>
          <div className={styles.floatingCourse}><span className={styles.play}><Play size={18} /></span><div><small>YOUR NEXT SKILL</small><strong>React, from the ground up</strong><span>8 lessons · Start with the basics</span></div><ArrowUpRight size={19} /></div>
          <div className={styles.visualNote}><Layers3 size={15} /> A space for your next big idea.</div>
        </div>
      </section>
      <div className={styles.disciplines}><span>ONE SPACE. MANY POSSIBILITIES.</span><div><span><Code2 /> Development</span><span><Layers3 /> Design</span><span><Target /> Product</span><span><Sparkles /> Creativity</span><span><BookOpen /> Data</span></div></div>
      <section data-reveal id="how-it-works" className={styles.section}>
        <div className={styles.sectionLabel}>01 / A BETTER WAY TO LEARN<span /></div>
        <div className={styles.sectionHeading}><h2>Don't just collect lessons.<br /><em>Connect the dots.</em></h2><p>Big goals feel smaller with a clear next step. A course to start, a project to try, and a little progress every day.</p></div>
        <div className={styles.steps}>{steps.map((step,index)=><article key={step.title}><div className={styles.stepTop}><step.icon size={24} /><span>0{index+1}</span></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        <JourneyTrail />
      </section>
      <section data-reveal id="courses" className={styles.section}>
        <div className={styles.sectionLabel}>02 / FIND YOUR NEXT SKILL<span /></div>
        <div className={styles.sectionHeading}><h2>What will you<br /><em>build next?</em></h2><p>Pick a direction. Follow your curiosity.<br />A preview of what's inside the student library.</p></div>
        <div className={styles.courseGrid}>{[courses[1],courses[0],courses[3]].map(course=><article key={course.id} className={styles.course}><CourseArt course={course} /><div className={styles.courseBody}><div><span>{course.category}</span><span>{course.level}</span></div><h3>{course.title}</h3><p>{course.description}</p><Link href={`/courses/${course.id}`}>Open in student workspace <ArrowUpRight size={16} /></Link></div></article>)}</div>
        <div className={styles.courseFoot}><span>Sample courses shown for this first-stage preview.</span><Button asChild variant="outline"><Link href="/courses">View the full library <ArrowRight size={15} /></Link></Button></div>
      </section>
      <section data-reveal className={styles.workspacePreview}>
        <div><span className={styles.sectionLabel}>03 / YOUR PERSONAL LEARNING SPACE</span><h2>A little progress.<br /><em>A lot of possibility.</em></h2><p>Keep your courses, saved ideas, and learning goals together. Less searching for where you stopped. More time for what's next.</p><Button asChild><Link href="/login">Try the student dashboard <ArrowUpRight size={16} /></Link></Button></div>
        <div className={styles.progressDemo}><div><span><GraduationCap size={18} /> Your learning space</span><small>DEMO PREVIEW</small></div><h3>Small steps add up.</h3><p>Your next lesson is waiting.</p><div className={styles.demoLesson}><Code2 size={23} /><span><strong>React foundations</strong><small>2 of 8 lessons complete</small></span><Play size={15} /></div><div className={styles.progressBar}><span /></div><div className={styles.demoStats}><span><strong>03</strong>Enrolled courses</span><span><strong>06</strong>Lessons finished</span><span><strong>30m</strong>Daily goal</span></div></div>
      </section>
      <section data-reveal id="faq" className={`${styles.section} ${styles.faq}`}><div><span className={styles.sectionLabel}>04 / GOOD QUESTIONS</span><h2>A little clarity.<br /><em>Before you begin.</em></h2><p>Here's what you can explore in this version of Learnly.</p></div><div>{faqs.map(([question,answer])=><details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>
      <section data-reveal className={styles.finalCta}><span>YOUR CURIOSITY IS A GOOD START.</span><h2>Make time for<br /><em>your next chapter.</em></h2><p>One new skill can change what you do next.</p><Button asChild size="lg"><Link href="/login">Let's get started <ArrowUpRight size={17} /></Link></Button><small>Explore the demo. No payment required.</small></section>
    </main>
    <footer className={styles.footer}><Link href="/" className={styles.logo}><GraduationCap size={23} /> learnly.</Link><span>Built for curious minds. © {new Date().getFullYear()} Learnly.</span><Link href="/login">Student login <ArrowUpRight size={13} /></Link></footer>
  </div>;
}
