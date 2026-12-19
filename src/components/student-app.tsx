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
import { WeeklyChart } from "./weekly-chart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
    <span className="brand wordmark">
      <span>learn</span>ly
    </span>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Icon name="book" size={18} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Button asChild>
        <Link href="/courses">
          Explore courses <Icon name="arrow" size={16} />
        </Link>
      </Button>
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
      setToast("Changes last for this visit only. Browser storage is unavailable");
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
        ? "Removed from saved courses"
        : "Saved for later",
    );
  }
  function enroll(course: Course) {
    if (!state.enrolled.includes(course.id))
      update({ ...state, enrolled: [...state.enrolled, course.id] });
    setToast(`Enrolled in ${course.title}`);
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
        ? "Course completed"
        : "Lesson marked complete",
    );
  }

  if (!ready)
    return (
      <div className="app-loading">
        <Logo />
        <p>Loading your workspace</p>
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
  const upNext = enrolled.find(
    (course) => courseProgress(course, state) < 100,
  );
  const alsoInProgress = enrolled.filter(
    (course) => course !== upNext && courseProgress(course, state) < 100,
  );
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
      <span className="nav-caption">Learn</span>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item ${pathname === item.href || (item.href === "/courses" && pathname.startsWith("/courses/")) ? "active" : ""}`}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <Icon name={item.icon} size={16} />
            <span>{item.label}</span>
            {item.href === "/my-learning" && <b>{enrolled.length}</b>}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <Link
          href="/profile"
          className={`nav-item ${pathname === "/profile" ? "active" : ""}`}
        >
          <Icon name="settings" size={16} />
          <span>Profile and preferences</span>
        </Link>
        <Button
          variant="ghost"
          className="nav-item"
          onClick={() =>
            setToast(
              "Explore a course, enroll and mark a lesson complete. Progress is saved in this browser",
            )
          }
        >
          <Icon name="help" size={16} />
          <span>Help and getting started</span>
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
              <Icon name="menu" size={18} />
            </Button>
            <span className="breadcrumb">
              <span>Workspace</span>
              <Icon name="chevron" size={14} />
              <strong>{pageTitle}</strong>
            </span>
          </div>
          <div className="topbar-right">
            <span className="demo-badge">Demo</span>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="icon-button"
                  aria-label="Show notifications"
                >
                  <Icon name="bell" size={16} />
                  <i className="notification-dot" />
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" sideOffset={8} className="notification w-80 p-4">
                <p className="notification-meta">Demo notification</p>
                <h3>Pick up where you left off</h3>
                <p className="notification-text">
                  Even 15 minutes counts toward your daily goal.
                </p>
                <Button asChild className="mt-4 w-full">
                  <Link href="/my-learning">
                    Continue learning <Icon name="arrow" size={16} />
                  </Link>
                </Button>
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
              <DashboardIntro upNext={upNext} completed={upNext ? state.completed[upNext.id] ?? [] : []} enrolled={enrolled.length} done={doneLessons} total={totalLessons} finished={finished.length} library={courses.length} goal={state.goal} onGoal={(goal) => update({ ...state, goal })} />
              <div className="learning-layout">
                <Panel
                  title="This week"
                  action={<span className="panel-meta">Sample activity</span>}
                  className="chart-panel"
                >
                  <WeeklyChart goal={state.goal} />
                </Panel>
                <div className="side-stack">
                  <Panel
                    title="Also in progress"
                    action={
                      <Link className="text-link" href="/my-learning">
                        View all <Icon name="arrow" size={14} />
                      </Link>
                    }
                    className="continue-panel"
                  >
                    {alsoInProgress.slice(0, 3).map((course) => (
                      <Link
                        className="continue-course"
                        href={`/courses/${course.id}`}
                        key={course.id}
                      >
                        <CourseArt course={course} compact />
                        <div className="continue-info">
                          <h3>{course.title}</h3>
                          <div className="progress-row">
                            <Progress
                              value={courseProgress(course, state)}
                              className="progress-track"
                              aria-label={`${course.title} progress`}
                            />
                            <small>{courseProgress(course, state)}%</small>
                          </div>
                        </div>
                      </Link>
                    ))}
                    {alsoInProgress.length === 0 && (
                      <p className="panel-empty">
                        Nothing else in progress. Finish your current course or
                        pick another from the library.
                      </p>
                    )}
                  </Panel>
                  <Panel
                    title="Your next steps"
                    action={<span className="panel-meta">{state.tasks.length} of 3 done</span>}
                    className="tasks-panel"
                  >
                    {[
                      "Finish one lesson",
                      "Explore a new topic",
                      "Make time for practice",
                    ].map((task) => (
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
                            <Icon name="check" size={12} />
                          )}
                        </span>
                        <strong>{task}</strong>
                      </Button>
                    ))}
                  </Panel>
                </div>
              </div>
              <div className="section-heading">
                <div>
                  <h2>More courses to try</h2>
                  <p>From the library, not enrolled yet</p>
                </div>
                <Link className="text-link" href="/courses">
                  Browse all courses <Icon name="arrow" size={14} />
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
                  <h1>{pageTitle}</h1>
                  <p>
                    {pathname === "/courses"
                      ? "Practical courses in design, development, marketing and data"
                      : pathname === "/saved"
                        ? "Courses you saved to come back to"
                        : "Courses you are enrolled in and how far along you are"}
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
              <div className="catalogue-controls">
                <label className="search-input">
                  <Icon name="search" size={16} />
                  <Input
                    placeholder="Search courses"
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
                          : "No courses here yet"
                      }
                      text={
                        query
                          ? "Try a different name, instructor or filter"
                          : "Save or enroll in a course from the library and it shows up here"
                      }
                    />
                    {(query ||
                      level !== "All levels" ||
                      category !== "All courses") && (
                      <Button
                        variant="outline"
                        className="reset-filters"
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
              title="Course not found"
              text="It may have been removed from the sample library"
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
                setToast("Profile updated for this demo session");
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
            <span>Learnly</span>
            <span>First-stage demo · Sample courses and activity</span>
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
    <Card className="course-card has-cover gap-0 p-0 shadow-none">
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
          <Icon name="bookmark" size={16} />
        </Button>
      </div>
      <div className="course-card-body">
        <div className="course-meta">
          <span>{course.level}</span>
          <span>
            <Icon name="star" size={12} />
            {course.rating}
          </span>
        </div>
        <Link href={`/courses/${course.id}`} className="course-title">
          <h3>{course.title}</h3>
        </Link>
        <div className="instructor">
          <span className="tiny-avatar">{course.initials}</span>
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
            <span>{course.lessons.length} lessons</span>
            <span>{course.duration}</span>
          </div>
        )}
      </div>
    </Card>
  );
}

function Login({ onLogin }: { onLogin: (profile: DemoProfile) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const sample = courses[1];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() && email.trim())
      onLogin({ name: name.trim(), email: email.trim() });
  }
  return (
    <div className="login-shell">
      <div className="login-story">
        <Link href="/" aria-label="Learnly home">
          <Logo />
        </Link>
        <div className="login-story-copy">
          <h1>Pick up exactly where you left off</h1>
          <p>
            Your courses, saved lessons and daily goal stay in one place, so
            every session starts with a clear next step.
          </p>
        </div>
        <div className="login-card" aria-hidden="true">
          <div className="up-next-head">
            <span>Up next</span>
            <span>{sample.category}</span>
          </div>
          <strong>{sample.title}</strong>
          <p className="up-next-lesson">
            <span>Lesson 3 of {sample.lessons.length}</span>
            <mark className="hl">{sample.lessons[2]}</mark>
          </p>
          <ol className="lesson-track">
            {sample.lessons.map((lesson, index) => (
              <li key={lesson} className={index < 2 ? "is-done" : index === 2 ? "is-current" : ""}>
                {index < 2 && <Icon name="check" size={10} />}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="login-form-side">
        <div className="login-form-wrap">
          <h2>Sign in to your workspace</h2>
          <p>Use any name and email. This demo has no passwords.</p>
          <form onSubmit={submit}>
            <label htmlFor="student-name">
              Your name
              <Input
                id="student-name"
                required
                maxLength={60}
                autoComplete="name"
                placeholder="Your name"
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
              Enter student workspace <Icon name="arrow" size={16} />
            </Button>
          </form>
          <div className="login-divider">
            <span>or</span>
          </div>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() =>
              onLogin({ name: "Dheeraj", email: "student@example.com" })
            }
          >
            Explore with a demo account
          </Button>
          <p className="demo-explainer">
            Frontend preview with no password. This is demo access, not a
            secure account.
          </p>
        </div>
        <span className="login-footer">© {new Date().getFullYear()} Learnly</span>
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
  const enrolled = state.enrolled.includes(course.id);
  const unlocked = enrolled || lesson === 0;
  return (
    <>
      <Link className="back-link" href="/courses">
        <Icon name="chevron" size={14} />
        All courses
      </Link>
      <div className="detail-heading">
        <span className="detail-kicker">
          {course.category} · {course.level}
        </span>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <div className="detail-meta">
          <span className="tiny-avatar">{course.initials}</span>
          <strong>{course.instructor}</strong>
          <span>
            <Icon name="star" size={14} />
            {course.rating} sample rating
          </span>
          <span>
            <Icon name="clock" size={14} />
            {course.duration}
          </span>
        </div>
      </div>
      <div className="detail-layout">
        <div>
          <article className="lesson-reader" aria-labelledby="lesson-title">
            <header className="reader-head">
              <span className="reader-meta">
                Lesson {lesson + 1} of {course.lessons.length}
                {completed.includes(lesson) && (
                  <span className="reader-done">
                    <Icon name="check" size={12} /> Completed
                  </span>
                )}
              </span>
              <h2 id="lesson-title">{course.lessons[lesson]}</h2>
              <ol className="lesson-track reader-track" aria-label={`${completed.length} of ${course.lessons.length} lessons complete`}>
                {course.lessons.map((title, index) => (
                  <li key={title} className={completed.includes(index) ? "is-done" : index === lesson ? "is-current" : ""}>
                    <button
                      type="button"
                      aria-label={`Lesson ${index + 1}: ${title}`}
                      disabled={!enrolled && index > 0}
                      onClick={() => setLesson(index)}
                    />
                  </li>
                ))}
              </ol>
            </header>
            {unlocked ? (
              <>
                <div className="reader-body">
                  <p className="reader-lead">
                    This lesson is part of <strong>{course.title}</strong>. Read
                    the notes, then try the exercise before you move on.
                  </p>
                  <p>
                    For this sample lesson, choose a website or app you use
                    often. Look at it through the lens of{" "}
                    <strong>{course.category.toLowerCase()}</strong> and notice
                    the decisions someone made for you.
                  </p>
                  <section className="reader-exercise" aria-label="Exercise">
                    <span>Exercise</span>
                    <ol>
                      <li>Write down one thing that works well and why.</li>
                      <li>
                        Find one thing you would change to make the experience
                        clearer.
                      </li>
                      <li>
                        Sketch or describe your improvement in three sentences.
                      </li>
                    </ol>
                  </section>
                  <p className="demo-note">
                    Text-based demo content. Video streaming will be connected
                    in a future phase.
                  </p>
                </div>
                <footer className="reader-foot">
                  <Button
                    variant="outline"
                    disabled={lesson === 0}
                    onClick={() => setLesson(lesson - 1)}
                    aria-label="Previous lesson"
                  >
                    <span className="flip"><Icon name="arrow" size={14} /></span>
                    Previous
                  </Button>
                  <div className="reader-foot-right">
                    {enrolled ? (
                      <Button
                        variant={completed.includes(lesson) ? "outline" : "default"}
                        disabled={completed.includes(lesson)}
                        onClick={() => onComplete(lesson)}
                      >
                        <Icon name="check" size={14} />
                        {completed.includes(lesson) ? "Completed" : "Mark complete"}
                      </Button>
                    ) : (
                      <Button onClick={onEnroll}>
                        Enroll to track progress <Icon name="arrow" size={14} />
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      disabled={lesson === course.lessons.length - 1 || !enrolled}
                      onClick={() => setLesson(lesson + 1)}
                    >
                      Next <Icon name="arrow" size={14} />
                    </Button>
                  </div>
                </footer>
              </>
            ) : (
              <div className="reader-locked">
                <p>Enroll to read this lesson and track your progress</p>
                <Button onClick={onEnroll}>
                  Enroll in this course <Icon name="arrow" size={14} />
                </Button>
              </div>
            )}
          </article>
          <section className="course-about">
            <h2>About this course</h2>
            <p>
              {course.description} Each lesson gives you a practical starting
              point, a fresh perspective, and something to try right away.
            </p>
            <div className="course-benefits">
              <span>
                <Icon name="check" size={16} />
                Learn at your own pace
              </span>
              <span>
                <Icon name="check" size={16} />
                Practical exercises
              </span>
              <span>
                <Icon name="check" size={16} />
                Clear explanations
              </span>
              <span>
                <Icon name="check" size={16} />
                Track your progress
              </span>
            </div>
          </section>
        </div>
        <aside className="curriculum panel">
          <div className="enroll-box">
            <h2>{enrolled ? "Your progress" : "Start this course"}</h2>
            <p>
              {enrolled
                ? `${completed.length} of ${course.lessons.length} lessons complete`
                : "Enroll to unlock every lesson and track your progress"}
            </p>
            {enrolled ? (
              <>
                <Progress
                  value={courseProgress(course, state)}
                  className="progress-track"
                  aria-label={`${course.title} progress`}
                />
                <Button
                  size="lg"
                  onClick={() => {
                    setLesson(firstIncomplete < 0 ? 0 : firstIncomplete);
                    document.getElementById("lesson-title")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  Continue learning <Icon name="arrow" size={14} />
                </Button>
              </>
            ) : (
              <Button
                size="lg"
                onClick={() => {
                  onEnroll();
                }}
              >
                Enroll in this course <Icon name="arrow" size={16} />
              </Button>
            )}
            <Button variant="ghost" className="save-detail" onClick={onSave}>
              <Icon name="bookmark" size={16} />
              {state.saved.includes(course.id)
                ? "Saved for later"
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
                  }}
                >
                  <span
                    className={`lesson-number ${completed.includes(index) ? "done" : ""}`}
                  >
                    {completed.includes(index) ? (
                      <Icon name="check" size={12} />
                    ) : (
                      String(index + 1)
                    )}
                  </span>
                  <span>
                    {lesson === index ? <mark className="hl">{title}</mark> : title}
                    <small>
                      {!enrolled && index > 0
                        ? "Enroll to unlock"
                        : index === 0
                          ? "Preview available"
                          : "Lesson & exercise"}
                    </small>
                  </span>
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
          <h1>Your profile</h1>
          <p>Your details and daily learning goal</p>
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
          <Button variant="outline" onClick={onLogout}>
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
              <Button type="submit">Save changes</Button>
            </form>
          </Panel>
          <Panel title="Daily goal" className="profile-goal">
            <p className="muted">
              How many minutes a day you want to learn. You can change it any
              time.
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
            browser. Profiles are not separate accounts.
          </p>
        </div>
      </div>
    </>
  );
}
