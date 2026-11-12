# LMS with Next.js

## Student frontend preview

The Learnly student demo is now available at `/`. It includes demo entry, a dashboard, a searchable course catalogue, course details, saved courses, enrollment and lesson-progress interactions, and profile preferences. See `docs/student-demo.md` for a walkthrough and limitations. This is browser-only demo access, not secure authentication; no server database writes occur.

The LMS foundation now uses Next.js App Router, TypeScript, and Prisma/PostgreSQL. This project lives in the current `LMS project` directory. The previous NestJS project remains in its original location as a reference.

## Run

Dependencies and generated Prisma code are prepared during setup. Start from this directory:

```powershell
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/docs.

Next.js development mode uses Fast Refresh and recompiles edited routes automatically. The owner starts the development server. Agents must ask before stopping or restarting a process, or running database writes, including test cleanup.

For a fresh checkout:

```powershell
npm ci --ignore-scripts
npm run db:generate
npm run dev
```

For a production build, run `npm run build`, then `npm start`. The build does not require a database or run migrations. To use another port, run `npm run dev -- --port 3001`.

## Structure

| Location | Purpose |
| --- | --- |
| src/app/page.tsx | React homepage |
| src/app/docs/page.tsx | Read-only API reference |
| src/app/api/v1/**/route.ts | HTTP Route Handlers |
| src/services/health.ts | Database readiness logic |
| src/lib/database.ts | Server-only Prisma client and connection pool |
| src/lib/http.ts | JSON responses, error shape, request IDs |
| prisma/schema.prisma | Preserved User and Course models |
| docs/learning.md | Next.js backend concepts and exercises |
| docs/manual-checks.md | Runtime verification checklist |

## Configuration

DATABASE_URL is optional for local liveness and practice routes. Set it in the shell or deployment environment when connecting to an existing PostgreSQL database. Never put it in a NEXT_PUBLIC_ variable. Next.js also supports its standard environment files, but none were created or changed in this migration. Prisma CLI configuration reads shell variables; it does not automatically load Next.js environment files.

The Prisma CLI's placeholder URL supports generation and validation only. Runtime does not use it. A future migration must explicitly provide the target DATABASE_URL and receive approval before execution.

## Migration decisions

- Nest controllers become route.ts files. GET exports replace @Get decorators.
- Services are plain server functions; Nest dependency injection and modules are no longer needed.
- PostgreSQL models are unchanged; only Prisma's generated module format changes to ESM.
- The Prisma pool is shared across development reloads and created lazily.
- Health and readiness keep their original paths and response semantics.
- The original /api/v1/health/tai-aala practice URL remains; its response is now English and refers to Next.js.
- /docs is a simple API reference, not Swagger. /docs-json is no longer provided.
- Basic response security headers replace Helmet. Frontend and APIs share an origin; cross-origin CORS configuration is not carried over.
- The Nest global validation pipe and JSON body limit are not automatically available in Next.js. There are no write routes yet. Add explicit request validation, size limits, auth, and authorization when implementing them.
- API helpers add request IDs and no-store headers. Unknown /api/v1/* paths return a consistent JSON 404. Framework-generated errors and unsupported-method responses retain Next.js behavior.
- Video conversion will remain in a separate worker or managed service.

No authentication, course CRUD, enrollment, or video features are implemented in Phase 1. No database migrations or seed scripts run on install, build, or startup.

## Checks

```powershell
npm run db:validate
npm run db:generate
npm run typecheck
npm run build
```

These check schema/code and generate local artifacts. They do not create database tables.
