# Manual verification

The owner runs the development server and performs runtime testing. Use a free port rather than stopping an existing process.

| Request | Expected |
| --- | --- |
| GET / | Project homepage |
| GET /docs | API reference |
| GET /api/v1/health | 200, status ok, service lms-backend |
| GET /api/v1/health/ready without DATABASE_URL | 503, Database is not configured |
| GET /api/v1/health/ready with a reachable database | 200, database reachable |
| GET /api/v1/health/ready with an invalid/unreachable database | 503, Database is unavailable |
| GET /api/v1/health/hello | 200, English greeting |
| GET /api/v1/health/hello/Dheeraj | 200, Hello, Dheeraj! |
| GET /api/v1/health/tai-aala | 200, preserved practice route |
| GET /api/v1/missing | 404 JSON error |

```powershell
curl.exe -i http://localhost:3000/api/v1/health
curl.exe -i http://localhost:3000/api/v1/health/ready
curl.exe -i http://localhost:3000/api/v1/health/hello/Dheeraj
curl.exe -i http://localhost:3000/api/v1/missing
```

Check X-Request-Id and Cache-Control: no-store on API responses. For helper-generated errors, the requestId in the JSON must match the header. Check X-Content-Type-Options and X-Frame-Options on responses.

Readiness runs SELECT 1 only. It does not create, modify, delete, or verify application tables. Never run migration, seeding, or test cleanup without separate approval. No write-route tests are applicable yet.
