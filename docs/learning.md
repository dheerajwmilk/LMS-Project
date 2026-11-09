# Learn the backend through Next.js

## Start with one route

Open src/app/api/v1/health/hello/route.ts. The folders define the URL:

```text
src/app/api/v1/health/hello/route.ts
        -> GET /api/v1/health/hello
```

The exported GET function handles a GET request. The jsonResponse helper uses Response.json and adds response headers. No Nest controller, decorator, or module registration is needed.

## Dynamic parameters

Open src/app/api/v1/health/hello/[name]/route.ts.

```typescript
export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> },
) {
  const { name } = await context.params;
  return Response.json({ message: `Hello, ${name}!` });
}
```

The [name] folder captures one URL segment. Parameters are asynchronous in this Next.js version, so await context.params. A URL value such as 101 is still a string until explicitly parsed and validated.

Exercise: create a course/[id]/route.ts inside the health directory and return courseId plus a message. This is a practice endpoint, not a database-backed course API.

## Separate HTTP from reusable work

The readiness route calls checkDatabase() from services/health.ts. That service uses lib/database.ts. The route decides which HTTP response to send; the service checks connectivity.

```text
Browser -> route.ts -> service function -> Prisma -> PostgreSQL
```

## Server code stays on the server

Database and service files import server-only. Importing them into a Client Component fails the build. Keep credentials on the server. React pages are Server Components by default; use Client Components only when browser interactions require them.

## Learning order

1. GET routes and dynamic parameters.
2. Query strings, such as ?page=2.
3. POST bodies and explicit validation.
4. Services and error handling.
5. Database queries and transactions.
6. Sessions, roles, and course ownership.
7. Direct uploads and background video jobs.

Official reference: https://nextjs.org/docs/app/getting-started/route-handlers

Official server/client guide: https://nextjs.org/docs/app/getting-started/server-and-client-components
