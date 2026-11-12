# Student frontend demo

The reference-inspired frontend is named Learnly. It uses white cards, blue accents, muted green backgrounds, compact navigation, local photographic course covers, and responsive layouts. It uses Tailwind CSS v4, official shadcn/ui primitives built on Radix, Lucide icons, Recharts, and Sonner notifications. Photos are downloaded locally; runtime does not fetch them from an external image host.

## Demo journey

1. Open `/` or `/login` and choose **Explore with a demo account**, or enter a name and email.
2. The dashboard at `/dashboard` shows sample enrollments, live demo progress, a sample activity chart, a configurable daily goal, and a checklist.
3. `/courses` supports search, category and level filters, and sorting.
4. Bookmark courses to find them under `/saved`.
5. Open `/courses/data-stories`, enroll, view the text lesson preview, and mark a lesson complete.
6. `/my-learning` shows enrolled courses, with in-progress and completed views.
7. `/profile` supports profile edits, a daily goal, and demo sign-out.

## What is real in this prototype?

Navigation, search, filtering, saving, demo enrollment, lesson completion, and preferences work in the browser. Progress persists in localStorage; the demo profile persists in sessionStorage for the current tab. Storage failure falls back to in-memory use.

This is not secure authentication. Profiles share the same demo progress on a browser, and no password is requested. All courses, instructors, ratings, and activity are sample data. The lesson experience is an interactive text preview, not a video stream. No server database is written.

## Code reading order

1. `src/lib/demo-courses.ts`: typed sample courses and initial demo progress.
2. `src/components/course-art.tsx`: reusable artwork.
3. `src/components/student-app.tsx`: browser state, shell, screens, and interactions.
4. `src/app/(student)/[...screen]/page.tsx`: allowed student URLs.
5. `src/app/globals.css`: visual design and responsive breakpoints.

The `/docs` API reference and existing `/api/v1/*` endpoints remain available. A future phase should replace browser-only state with real auth, per-user enrollment and progress APIs, and protected video playback.

## UI library upgrade

- shadcn components are installed as editable source in `src/components/ui`, using the official registry.
- Tailwind v4 is configured through `postcss.config.mjs`, theme tokens, and `src/app/globals.css`.
- Cards, buttons, inputs, tabs, selects, progress indicators, avatars, the mobile Sheet, and notification Popover use those primitives.
- `learning-charts.tsx` uses Recharts for the progress ring and weekly chart. Weekly activity remains clearly labeled sample data.
- `icon.tsx` now maps existing icon names to Lucide React components.
- Course cover photos and the banner are in `public/images`; source photo IDs are recorded in `sources.json`.
- Set LMS_BUILD_DIR to a distinct directory for preview builds when another production server is already running.
