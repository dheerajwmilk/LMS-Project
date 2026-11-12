"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  courses,
  courseProgress,
  initialDemo,
  type Course,
  type DemoProfile,
  type DemoState,
} from "@/lib/demo-courses";
import { Icon } from "./icon";
import { CourseArt } from "./course-art";
import { DashboardIntro } from "./dashboard-intro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { toast as notify } from "sonner";

const STORAGE_KEY = "learnly-demo-v1";
const PROFILE_KEY = "learnly-demo-profile";
const navItems = [
  { href: "/dashboard", icon: "grid", label: "Dashboard" },
  { href: "/courses", icon: "book", label: "Library" },
  { href: "/my-learning", icon: "play", label: "My learning" },
  { href: "/saved", icon: "bookmark", label: "Saved courses" },
];

function Logo() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Icon name="graduate" size={24} />
      </span>
      learnly<span className="brand-period">.</span>
    </span>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Icon name="book" size={28} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Link className="button primary" href="/courses">
        Explore courses <Icon name="arrow" size={16} />
      </Link>
    </div>
  );
}

function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={`panel gap-0 p-5 shadow-none ${className}`}
      data-panel-title={title}
    >
      <div className="panel-heading">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

export default function StudentApp() {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<DemoProfile | null>(null);
  const [state, setState] = useState<DemoState>(initialDemo);
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All courses");
  const [level, setLevel] = useState("All levels");
  const [sort, setSort] = useState("Recommended");
  const [learningTab, setLearningTab] = useState("In progress");

  useEffect(() => {
    try {
      const storedProfile = JSON.parse(
        sessionStorage.getItem(PROFILE_KEY) ?? "null",
      );
      if (
        storedProfile &&
        typeof storedProfile.name === "string" &&
        typeof storedProfile.email === "string"
      )
        setProfile(storedProfile);
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (
        saved &&
        Array.isArray(saved.enrolled) &&
        Array.isArray(saved.saved) &&
        saved.completed &&
        typeof saved.completed === "object"
      ) {
        const ids = courses.map((course) => course.id);
        const completed: Record<string, number[]> = {};
        for (const course of courses)
          completed[course.id] = [
            ...new Set<number>(
              (Array.isArray(saved.completed[course.id])
                ? saved.completed[course.id]
                : []
              ).filter(
                (n: unknown) =>
                  typeof n === "number" &&
                  Number.isInteger(n) &&
                  n >= 0 &&
                  n < course.lessons.length,
              ),
            ),
          ];
        setState({
          enrolled: saved.enrolled.filter((id: string) => ids.includes(id)),
          saved: saved.saved.filter((id: string) => ids.includes(id)),
          completed,
          goal: [15, 30, 45, 60].includes(saved.goal) ? saved.goal : 30,
          tasks: Array.isArray(saved.tasks)
            ? saved.tasks.filter((s: unknown) => typeof s === "string")
            : [],
        });
      }
    } catch {
      /* The demo remains usable when browser storage is unavailable. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!toast) return;
    notify(toast);
    setToast("");
  }, [toast]);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function update(next: DemoState) {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setToast("Changes work for this visit. Browser storage is unavailable.");
    }
  }
  function login(next: DemoProfile) {
    setProfile(next);
    try {
      sessionStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    } catch {
      /* In-memory demo remains available. */
    }
    router.push("/dashboard");
  }
  function saveCourse(id: string) {
    const isSaved = state.saved.includes(id);
    update({
      ...state,
      saved: isSaved
        ? state.saved.filter((item) => item !== id)
        : [...state.saved, id],
    });
    setToast(
      isSaved
        ? "Removed from saved courses."
        : "Saved for your next learning adventure.",
    );
  }
  function enroll(course: Course) {
    if (!state.enrolled.includes(course.id))
      update({ ...state, enrolled: [...state.enrolled, course.id] });
    setToast(`You're enrolled in ${course.title}.`);
  }
  function completeLesson(course: Course, index: number) {
    const existing = state.completed[course.id] ?? [];
    if (existing.includes(index)) return;
    update({
      ...state,
      completed: { ...state.completed, [course.id]: [...existing, index] },
    });
    setToast(
      existing.length + 1 === course.lessons.length
        ? "Course completed. Look at you go!"
        : "Lesson completed. One step closer!",
    );
  }

  if (!ready)
    return (
      <div className="app-loading">
        <Logo />
        <span className="loading-dot" />
        <p>Getting your space ready…</p>
      </div>
    );
  if (!profile || pathname === "/login" || pathname === "/")
    return <Login onLogin={login} />;

  const enrolled = courses.filter((course) =>
    state.enrolled.includes(course.id),
  );
  const totalLessons = enrolled.reduce(
    (sum, course) => sum + course.lessons.length,
    0,
  );
  const doneLessons = enrolled.reduce(
    (sum, course) => sum + (state.completed[course.id]?.length ?? 0),
    0,
  );
  const finished = enrolled.filter(
    (course) => courseProgress(course, state) === 100,
  );
  const pageTitle =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/courses"
        ? "Explore courses"
        : pathname === "/my-learning"
          ? "My learning"
          : pathname === "/saved"
            ? "Saved courses"
            : pathname === "/profile"
              ? "Your profile"
              : "Course overview";
  const selectedCourse = pathname.startsWith("/courses/")
    ? courses.find((course) => course.id === pathname.split("/")[2])
    : undefined;
  const card = (course: Course) => (
    <CourseCard
      key={course.id}
      course={course}
      state={state}
      onSave={() => saveCourse(course.id)}
    />
  );

  const sidebarContent = (
    <>
      <Link
        href="/dashboard"
        className="logo-link"
        aria-label="Learnly overview"
      >
        <Logo />
      </Link>
      <div className="workspace-name">
        <span className="workspace-avatar">L</span>
        <div>
          Student workspace<small>Early access</small>
        </div>
        <span className="workspace-dot" />
      </div>
      <span className="nav-caption">LEARN & GROW</span>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href || (item.href === "/courses" && pathname.startsWith("/courses/")) ? "active" : ""}`}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
            {item.href === "/my-learning" && <b>{enrolled.length}</b>}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="note-spark">✳</span>
          <strong>
            A little every day.
            <br />A long way together.
          </strong>
          <p>Your future self will thank you.</p>
          <Link href="/courses">
            Find your next course <Icon name="arrow" size={15} />
          </Link>
        </div>
        <Link
          href="/profile"
          className={`nav-item ${pathname === "/profile" ? "active" : ""}`}
        >
          <Icon name="settings" />
          <span>Profile & preferences</span>
        </Link>
        <Button
          variant="ghost"
          className="nav-item"
          onClick={() =>
            setToast(
              "Demo tip: explore a course, enroll, and mark a preview lesson complete. Progress is saved in this browser.",
            )
          }
        >
          <Icon name="help" />
          <span>Help & getting started</span>
        </Button>
        <Button
          variant="ghost"
          className="profile-switch"
          onClick={() => router.push("/profile")}
        >
          <Avatar className="avatar">
            <AvatarFallback>
              {profile.name.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span>
            <strong>{profile.name}</strong>
            <small>Student account</small>
          </span>
          <Icon name="chevron" size={16} />
        </Button>
      </div>
    </>
  );
  return (
    <div className="workspace">
      <aside className="sidebar desktop-sidebar">{sidebarContent}</aside>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[280px] gap-0 border-0 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Student navigation</SheetTitle>
            <SheetDescription>
              Navigate your learning workspace.
            </SheetDescription>
          </SheetHeader>
          <div className="sidebar mobile-sidebar">{sidebarContent}</div>
        </SheetContent>
      </Sheet>
      <div className="workspace-main">
        <header className="topbar">
          <div className="topbar-left">
            <Button
              variant="ghost"
              className="icon-button mobile-menu p-0"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Icon name="menu" />
            </Button>
            <span className="breadcrumb">
              Workspace <Icon name="chevron" size={13} />{" "}
              <strong>{pageTitle}</strong>
            </span>
          </div>
          <div className="topbar-right">
            <Badge variant="outline" className="demo-badge">
              <span /> Student demo
            </Badge>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="icon-button"
                  aria-label="Show notifications"
                >
                  <Icon name="bell" />
                  <i className="notification-dot" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 p-5">
                <Badge variant="secondary" className="mb-3">
                  A LITTLE ENCOURAGEMENT
                </Badge>
                <h3 className="font-semibold">Your next chapter is waiting.</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Even 15 minutes is a great start. Make a little time for
                  yourself today.
                </p>
                <Button asChild className="mt-4 w-full">
                  <Link href="/my-learning">
                    Continue learning <Icon name="arrow" size={16} />
                  </Link>
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  Demo notification
                </p>
              </PopoverContent>
            </Popover>
            <Link
              href="/profile"
              className="avatar avatar-small"
              aria-label="Your profile"
            >
              {profile.name.slice(0, 1).toUpperCase()}
            </Link>
          </div>
        </header>
        <main className="dashboard-content">
          {pathname === "/dashboard" && (
            <>
              <DashboardIntro name={profile.name} enrolled={enrolled.length} done={doneLessons} total={totalLessons} finished={finished.length} goal={state.goal} onGoal={(goal) => update({ ...state, goal })} />
              <div className="learning-layout">
                <Panel
                  title="Continue learning"
                  action={
                    <Link className="text-link" href="/my-learning">
                      View all <Icon name="arrow" size={14} />
                    </Link>
                  }
                  className="continue-panel"
                >
                  {enrolled
                    .filter((course) => courseProgress(course, state) < 100)
                    .slice(0, 2)
                    .map((course) => (
                      <Link
                        className="continue-course"
                        href={`/courses/${course.id}`}
                        key={course.id}
                      >
                        <CourseArt course={course} compact />
                        <div className="continue-info">
                          <span className={`category-text ${course.color}`}>
                            {course.category}
                          </span>
                          <h3>{course.title}</h3>
                          <p>
                            {course.instructor} <span>·</span>{" "}
                            {course.lessons.length} lessons
                          </p>
                          <div className="progress-row">
                            <Progress
                              value={courseProgress(course, state)}
                              className="progress-track"
                              aria-label={`${course.title} progress`}
                            />
                            <small>{courseProgress(course, state)}%</small>
                          </div>
                        </div>
                        <span className="continue-play">
                          <Icon name="play" size={17} />
                        </span>
                      </Link>
                    ))}
                  {enrolled.filter(
                    (course) => courseProgress(course, state) < 100,
                  ).length === 0 && (
                    <Empty
                      title="Ready for a new chapter?"
                      text="Find a course and start something good."
                    />
                  )}
                </Panel>
                <Panel
                  title="Your next steps"
                  action={<span className="muted tiny">Checklist</span>}
                  className="tasks-panel"
                >
                  {[
                    "Finish one lesson",
                    "Explore a new topic",
                    "Make time for practice",
                  ].map((task, index) => (
                    <Button
                      variant="ghost"
                      key={task}
                      className={`task-row ${state.tasks.includes(task) ? "task-done" : ""}`}
                      onClick={() =>
                        update({
                          ...state,
                          tasks: state.tasks.includes(task)
                            ? state.tasks.filter((item) => item !== task)
                            : [...state.tasks, task],
                        })
                      }
                      aria-pressed={state.tasks.includes(task)}
                    >
                      <span className="task-check">
                        {state.tasks.includes(task) && (
                          <Icon name="check" size={13} />
                        )}
                      </span>
                      <span>
                        <strong>{task}</strong>
                        <small>
                          {
                            [
                              "A little closer to your goal",
                              "Follow your curiosity",
                              "Put your new skills to work",
                            ][index]
                          }
                        </small>
                      </span>
                    </Button>
                  ))}
                  <div className="task-note">
                    <Icon name="spark" size={16} />
                    <span>Progress over perfection. Always.</span>
                  </div>
                </Panel>
              </div>
              <div className="section-heading">
                <div>
                  <h2>A little inspiration for what&apos;s next</h2>
                  <p>
                    Handpicked possibilities. Find something that feels like
                    you.
                  </p>
                </div>
                <Link className="text-link" href="/courses">
                  Browse all courses <Icon name="arrow" size={15} />
                </Link>
              </div>
              <div className="course-grid">
                {courses
                  .filter((course) => !state.enrolled.includes(course.id))
                  .slice(0, 3)
                  .map(card)}
              </div>
            </>
          )}
          {(pathname === "/courses" ||
            pathname === "/saved" ||
            pathname === "/my-learning") && (
            <>
              <div className="page-heading">
                <div>
                  <div className="eyebrow">
                    {pathname === "/courses"
                      ? "FOLLOW YOUR CURIOSITY"
                      : "MAKE PROGRESS YOUR WAY"}
                  </div>
                  <h1>
                    {pageTitle}
                    <span className="heading-dot">.</span>
                  </h1>
                  <p>
                    {pathname === "/courses"
                      ? "Your next skill, new perspective, or big idea starts here."
                      : pathname === "/saved"
                        ? "Good things to come back to. Your personal learning wishlist."
                        : "Every lesson is a little step forward. Keep your momentum going."}
                  </p>
                </div>
                <span className="catalogue-count">
                  {pathname === "/saved"
                    ? state.saved.length
                    : pathname === "/my-learning"
                      ? enrolled.length
                      : courses.length}{" "}
                  courses
                </span>
              </div>
              {pathname === "/courses" && (
                <div className="catalogue-banner">
                  <div>
                    <span className="pill">THE LEARNLY LIBRARY</span>
                    <h2>Skills worth building.</h2>
                    <p>
                      Practical courses. Thoughtful teachers. Your own pace.
                    </p>
                  </div>
                  <span className="catalogue-spark">✳</span>
                  <div className="catalogue-stack">
                    <span>CREATE.</span>
                    <span>BUILD.</span>
                    <span>GROW.</span>
                  </div>
                </div>
              )}
              <div className="catalogue-controls">
                <label className="search-input">
                  <Icon name="search" size={18} />
                  <Input
                    placeholder="Find your next course…"
                    aria-label="Search courses"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query && (
                    <Button
                      variant="ghost"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                    >
                      <Icon name="close" size={15} />
                    </Button>
                  )}
                </label>
                <Select value={level} onValueChange={setLevel}>
                  <SelectTrigger
                    aria-label="Course level"
                    className="filter-select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["All levels", "Beginner", "Intermediate"].map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={sort} onValueChange={setSort}>
                  <SelectTrigger
                    aria-label="Sort courses"
                    className="filter-select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["Recommended", "Top rated", "Title A–Z"].map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {pathname === "/courses" ? (
                <Tabs
                  value={category}
                  onValueChange={setCategory}
                  className="category-tabs"
                >
                  <TabsList>
                    {[
                      "All courses",
                      "Design",
                      "Development",
                      "Marketing",
                      "Data",
                    ].map((item) => (
                      <TabsTrigger key={item} value={item}>
                        {item}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              ) : pathname === "/my-learning" ? (
                <Tabs
                  value={learningTab}
                  onValueChange={setLearningTab}
                  className="category-tabs"
                >
                  <TabsList>
                    {["In progress", "Completed", "All courses"].map((item) => (
                      <TabsTrigger key={item} value={item}>
                        {item}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              ) : null}
              {(() => {
                let filtered = courses.filter(
                  (course) =>
                    (pathname !== "/saved" ||
                      state.saved.includes(course.id)) &&
                    (pathname !== "/my-learning" ||
                      state.enrolled.includes(course.id)) &&
                    (pathname !== "/courses" ||
                      category === "All courses" ||
                      course.category === category) &&
                    (level === "All levels" || course.level === level) &&
                    `${course.title} ${course.instructor} ${course.category}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                );
                if (
                  pathname === "/my-learning" &&
                  learningTab !== "All courses"
                )
                  filtered = filtered.filter((course) =>
                    learningTab === "Completed"
                      ? courseProgress(course, state) === 100
                      : courseProgress(course, state) < 100,
                  );
                if (sort === "Top rated")
                  filtered.sort((a, b) => Number(b.rating) - Number(a.rating));
                if (sort === "Title A–Z")
                  filtered.sort((a, b) => a.title.localeCompare(b.title));
                return filtered.length ? (
                  <div className="course-grid catalogue-grid">
                    {filtered.map(card)}
                  </div>
                ) : (
                  <div className="panel">
                    <Empty
                      title={
                        query
                          ? "No courses found"
                          : "A little space for something new"
                      }
                      text={
                        query
                          ? "Try a different name, instructor, or filter."
                          : "Explore the catalogue and find your next learning adventure."
                      }
                    />
                    {(query ||
                      level !== "All levels" ||
                      category !== "All courses") && (
                      <Button
                        variant="ghost"
                        className="button white reset-filters"
                        onClick={() => {
                          setQuery("");
                          setLevel("All levels");
                          setCategory("All courses");
                        }}
                      >
                        Clear filters
                      </Button>
                    )}
                  </div>
                );
              })()}
            </>
          )}
          {selectedCourse && (
            <CourseDetail
              key={selectedCourse.id}
              course={selectedCourse}
              state={state}
              onEnroll={() => enroll(selectedCourse)}
              onSave={() => saveCourse(selectedCourse.id)}
              onComplete={(index) => completeLesson(selectedCourse, index)}
            />
          )}
          {pathname.startsWith("/courses/") && !selectedCourse && (
            <Empty
              title="We couldn't find this course"
              text="There are plenty of other good places to start."
            />
          )}
          {pathname === "/profile" && (
            <Profile
              profile={profile}
              state={state}
              completed={finished.length}
              onSave={(next) => {
                setProfile(next);
                try {
                  sessionStorage.setItem(PROFILE_KEY, JSON.stringify(next));
                } catch {
                  /* Keep changes for this visit. */
                }
                setToast("Profile updated for this demo session.");
              }}
              onGoal={(goal) => update({ ...state, goal })}
              onLogout={() => {
                try {
                  sessionStorage.removeItem(PROFILE_KEY);
                } catch {
                  /* In-memory logout still works. */
                }
                setProfile(null);
                router.push("/login");
              }}
            />
          )}
          <footer className="app-footer">
            <span>
              Made for your next chapter. <strong>learnly.</strong>
            </span>
            <span>First-stage demo · Sample courses & activity</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

function CourseCard({
  course,
  state,
  onSave,
}: {
  course: Course;
  state: DemoState;
  onSave: () => void;
}) {
  const enrolled = state.enrolled.includes(course.id);
  return (
    <Card className="course-card group gap-0 p-0 shadow-none">
      <div className="course-cover">
        <Link
          href={`/courses/${course.id}`}
          aria-label={`View ${course.title}`}
        >
          <CourseArt course={course} />
        </Link>
        <Button
          variant="ghost"
          className={`save-button p-0 ${state.saved.includes(course.id) ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={`${state.saved.includes(course.id) ? "Unsave" : "Save"} ${course.title}`}
          aria-pressed={state.saved.includes(course.id)}
        >
          <Icon name="bookmark" size={17} />
        </Button>
      </div>
      <div className="course-card-body">
        <div className="course-meta">
          <span className={`category-text ${course.color}`}>
            {course.category}
          </span>
          <span>
            <Icon name="star" size={13} />
            {course.rating}
          </span>
        </div>
        <Link href={`/courses/${course.id}`} className="course-title">
          <h3>{course.title}</h3>
        </Link>
        <div className="instructor">
          <span className={`tiny-avatar ${course.color}`}>
            {course.initials}
          </span>
          {course.instructor}
        </div>
        {enrolled ? (
          <div className="course-card-progress">
            <div className="progress-row">
              <Progress
                value={courseProgress(course, state)}
                className="progress-track"
                aria-label={`${course.title} progress`}
              />
              <small>{courseProgress(course, state)}%</small>
            </div>
            <Link href={`/courses/${course.id}`}>
              {courseProgress(course, state) === 100
                ? "Review course"
                : "Continue learning"}{" "}
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        ) : (
          <div className="course-card-footer">
            <span>
              <Icon name="book" size={14} />
              {course.lessons.length} lessons
            </span>
            <span>
              <Icon name="clock" size={14} />
              {course.duration}
            </span>
            <span>{course.level}</span>
          </div>
        )}
      </div>
    </Card>
  );
}

function Login({ onLogin }: { onLogin: (profile: DemoProfile) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() && email.trim())
      onLogin({ name: name.trim(), email: email.trim() });
  }
  return (
    <div className="login-shell">
      <div className="login-story">
        <Logo />
        <div className="login-story-copy">
          <Badge className="border border-white/25 bg-white/10 text-white backdrop-blur-md">
            A SPACE TO LEARN. A PLACE TO GROW.
          </Badge>
          <h1>
            Stay curious.
            <br />Build your next
            <br />
            <em>big thing.</em>
          </h1>
          <p>
            Build skills that move you forward.
            <br />
            One small, meaningful step at a time.
          </p>
          <div className="login-proof">
            <div className="flex -space-x-3">
              {["SC", "AM", "OB"].map((initials, index) => (
                <Avatar
                  key={initials}
                  className="size-10 border-2 border-white/40"
                >
                  <AvatarFallback
                    className={
                      [
                        "bg-orange-200 text-orange-800",
                        "bg-indigo-200 text-indigo-800",
                        "bg-emerald-200 text-emerald-800",
                      ][index]
                    }
                  >
                    {initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-amber-300">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Icon name="star" size={12} key={star} />
                ))}
              </div>
              <span>Thoughtful teachers. Fresh perspectives.</span>
            </div>
          </div>
        </div>
        <div className="login-quote">
          <Icon name="spark" size={20} />
          <p>
            “The beautiful thing about learning is that
            <br className="hidden sm:block" /> every day can be a new
            beginning.”
          </p>
        </div>
        <span className="login-photo-credit">
          A FRESH PERSPECTIVE STARTS HERE
        </span>
      </div>
      <div className="login-form-side">
        <Badge variant="outline" className="demo-badge">
          <span /> Student demo
        </Badge>
        <div className="login-form-wrap">
          <div className="login-welcome-icon">
            <Icon name="graduate" size={28} />
          </div>
          <span className="eyebrow">YOUR NEXT CHAPTER</span>
          <h2>Good to have you here.</h2>
          <p>Make yourself at home. Let's learn something great.</p>
          <form onSubmit={submit}>
            <label htmlFor="student-name">
              Your name
              <Input
                id="student-name"
                required
                maxLength={60}
                autoComplete="name"
                placeholder="e.g. Dheeraj"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label htmlFor="student-email">
              Email address
              <Input
                id="student-email"
                required
                type="email"
                maxLength={200}
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <Button type="submit" size="lg" className="w-full">
              Enter student workspace <Icon name="arrow" size={18} />
            </Button>
          </form>
          <div className="login-divider">
            <span>just looking around?</span>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() =>
              onLogin({ name: "Dheeraj", email: "student@example.com" })
            }
          >
            Explore with a demo account <Icon name="arrow" size={17} />
          </Button>
          <div className="demo-explainer">
            <Icon name="help" size={16} />
            <p>
              Frontend preview, no password required. This is demo access, not a
              secure account.
            </p>
          </div>
        </div>
        <span className="login-footer">
          Your pace. Your potential. Your Learnly.{" "}
          <span>© {new Date().getFullYear()}</span>
        </span>
      </div>
    </div>
  );
}

function CourseDetail({
  course,
  state,
  onEnroll,
  onSave,
  onComplete,
}: {
  course: Course;
  state: DemoState;
  onEnroll: () => void;
  onSave: () => void;
  onComplete: (index: number) => void;
}) {
  const completed = state.completed[course.id] ?? [];
  const firstIncomplete = course.lessons.findIndex(
    (_, index) => !completed.includes(index),
  );
  const [lesson, setLesson] = useState(
    firstIncomplete < 0 ? 0 : firstIncomplete,
  );
  const [preview, setPreview] = useState(false);
  const enrolled = state.enrolled.includes(course.id);
  return (
    <>
      <Link className="back-link" href="/courses">
        ← Back to all courses
      </Link>
      <div className="detail-heading">
        <span className={`category-text ${course.color}`}>
          {course.category} <span> / </span> {course.level}
        </span>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <div className="detail-meta">
          <span className={`tiny-avatar ${course.color}`}>
            {course.initials}
          </span>
          <strong>{course.instructor}</strong>
          <span>
            <Icon name="star" size={15} />
            {course.rating} sample rating
          </span>
          <span>
            <Icon name="clock" size={15} />
            {course.duration}
          </span>
        </div>
      </div>
      <div className="detail-layout">
        <div>
          <div className="lesson-stage">
            <CourseArt course={course} />
            <div className="lesson-stage-overlay">
              <span className="pill">INTERACTIVE LESSON PREVIEW</span>
              <h2>
                {preview
                  ? course.lessons[lesson]
                  : "A new perspective is waiting."}
              </h2>
              <Button
                variant="ghost"
                className="preview-play p-0"
                onClick={() => setPreview(!preview)}
                aria-label={
                  preview ? "Close lesson preview" : "Open lesson preview"
                }
              >
                <Icon name={preview ? "close" : "play"} size={27} />
              </Button>
              <p>
                {preview
                  ? "Read the lesson notes below to explore this demo."
                  : "Open a preview and get a feel for the course."}
              </p>
            </div>
          </div>
          <div className="lesson-toolbar">
            <div>
              <span className="muted tiny">
                LESSON {lesson + 1} OF {course.lessons.length}
              </span>
              <h3>{course.lessons[lesson]}</h3>
            </div>
            {enrolled && (
              <Button
                variant="ghost"
                className={`button ${completed.includes(lesson) ? "white" : "primary"}`}
                disabled={completed.includes(lesson)}
                onClick={() => onComplete(lesson)}
              >
                <Icon name="check" size={16} />
                {completed.includes(lesson) ? "Completed" : "Mark complete"}
              </Button>
            )}
          </div>
          {preview && (
            <section className="lesson-notes panel">
              <span className="eyebrow">A SMALL EXERCISE</span>
              <h2>Notice it. Question it. Make it yours.</h2>
              <p>
                For this sample lesson, choose a website or app you use often.
                Look at it through the lens of{" "}
                <strong>{course.category.toLowerCase()}</strong>.
              </p>
              <ol>
                <li>Write down one thing that works well and why.</li>
                <li>
                  Find one thing you would change to make the experience
                  clearer.
                </li>
                <li>Sketch or describe your improvement in three sentences.</li>
              </ol>
              <p className="demo-note">
                Text-based demo content. Video streaming will be connected in a
                future phase.
              </p>
              {enrolled && lesson < course.lessons.length - 1 && (
                <Button
                  variant="outline"
                  className="button white"
                  onClick={() => setLesson(lesson + 1)}
                >
                  Next lesson <Icon name="arrow" size={15} />
                </Button>
              )}
            </section>
          )}
          <section className="course-about">
            <h2>Small lessons. Lasting skills.</h2>
            <p>
              {course.description} Each lesson gives you a practical starting
              point, a fresh perspective, and something to try right away.
            </p>
            <div className="course-benefits">
              <span>
                <Icon name="check" />
                Learn at your own pace
              </span>
              <span>
                <Icon name="check" />
                Practical exercises
              </span>
              <span>
                <Icon name="check" />
                Clear explanations
              </span>
              <span>
                <Icon name="check" />
                Track your progress
              </span>
            </div>
          </section>
        </div>
        <aside className="curriculum panel">
          <div className="enroll-box">
            <span className="pill mint-pill">INCLUDED IN THE DEMO</span>
            <h2>
              {enrolled
                ? "Your next step is right here."
                : "Ready for a new chapter?"}
            </h2>
            <p>
              {enrolled
                ? `${completed.length} of ${course.lessons.length} lessons complete`
                : "Explore the course and start learning at your own pace."}
            </p>
            {enrolled ? (
              <>
                <Progress
                  value={courseProgress(course, state)}
                  className="progress-track"
                  aria-label={`${course.title} progress`}
                />
                <Button
                  variant="default"
                  className="button primary"
                  onClick={() => setPreview(true)}
                >
                  Continue learning <Icon name="play" size={16} />
                </Button>
              </>
            ) : (
              <Button
                variant="default"
                className="button primary"
                onClick={() => {
                  onEnroll();
                  setPreview(true);
                }}
              >
                Enroll in this course <Icon name="arrow" size={16} />
              </Button>
            )}
            <Button variant="ghost" className="save-detail" onClick={onSave}>
              <Icon name="bookmark" size={16} />
              {state.saved.includes(course.id)
                ? "Saved to your wishlist"
                : "Save for later"}
            </Button>
          </div>
          <div className="curriculum-heading">
            <h3>Course content</h3>
            <small>{course.lessons.length} lessons</small>
          </div>
          <ol>
            {course.lessons.map((title, index) => (
              <li key={title}>
                <Button
                  variant="ghost"
                  disabled={!enrolled && index > 0}
                  className={lesson === index ? "active-lesson" : ""}
                  onClick={() => {
                    setLesson(index);
                    setPreview(true);
                  }}
                >
                  <span
                    className={`lesson-number ${completed.includes(index) ? "done" : ""}`}
                  >
                    {completed.includes(index) ? (
                      <Icon name="check" size={13} />
                    ) : (
                      String(index + 1).padStart(2, "0")
                    )}
                  </span>
                  <span>
                    {title}
                    <small>
                      {!enrolled && index > 0
                        ? "Enroll to unlock demo"
                        : index === 0
                          ? "Preview available"
                          : "Lesson & exercise"}
                    </small>
                  </span>
                  <Icon name="play" size={12} />
                </Button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}

function Profile({
  profile,
  state,
  completed,
  onSave,
  onGoal,
  onLogout,
}: {
  profile: DemoProfile;
  state: DemoState;
  completed: number;
  onSave: (profile: DemoProfile) => void;
  onGoal: (goal: number) => void;
  onLogout: () => void;
}) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">YOUR OWN LITTLE CORNER</div>
          <h1>
            Make it yours<span className="heading-dot">.</span>
          </h1>
          <p>A few details. A little intention. Your learning journey.</p>
        </div>
      </div>
      <div className="profile-layout">
        <section className="panel profile-summary">
          <Avatar className="avatar large-avatar">
            <AvatarFallback>
              {profile.name.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          <span className="pill mint-pill">Curious by nature</span>
          <div className="profile-stats">
            <span>
              <strong>{state.enrolled.length}</strong>Courses
            </span>
            <span>
              <strong>{completed}</strong>Completed
            </span>
            <span>
              <strong>{state.saved.length}</strong>Saved
            </span>
          </div>
          <Button variant="outline" className="button white" onClick={onLogout}>
            <Icon name="logout" size={16} />
            Sign out of demo
          </Button>
        </section>
        <div>
          <Panel title="Personal details">
            <form
              className="profile-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (name.trim())
                  onSave({ name: name.trim(), email: email.trim() });
              }}
            >
              <label>
                Full name
                <Input
                  required
                  maxLength={60}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                Email address
                <Input
                  required
                  type="email"
                  maxLength={200}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <Button
                variant="default"
                className="button primary"
                type="submit"
              >
                Save changes <Icon name="check" size={16} />
              </Button>
            </form>
          </Panel>
          <Panel title="A goal that fits your day" className="profile-goal">
            <p className="muted">
              Choose your daily intention. You can always change it.
            </p>
            <div className="goal-options">
              {[15, 30, 45, 60].map((minutes) => (
                <Button
                  variant="ghost"
                  key={minutes}
                  className={state.goal === minutes ? "selected" : ""}
                  onClick={() => onGoal(minutes)}
                  aria-pressed={state.goal === minutes}
                >
                  {minutes} min
                </Button>
              ))}
            </div>
          </Panel>
          <p className="demo-note">
            Demo profile only. Progress and saved courses are shared in this
            browser; profiles are not separate accounts.
          </p>
        </div>
      </div>
    </>
  );
}
