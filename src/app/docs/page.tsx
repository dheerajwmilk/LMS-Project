const endpoints = [
  ['/api/v1/health', '200: application liveness, no database needed'],
  ['/api/v1/health/ready', '200: database reachable; 503: missing or unavailable database'],
  ['/api/v1/health/hello', '200: a simple JSON response'],
  ['/api/v1/health/hello/Dheeraj', '200: a name taken from the URL'],
  ['/api/v1/health/tai-aala', '200: the original practice URL'],
];

export default function Docs() {
  return <main className="api-docs"><p className="eyebrow">LMS / API REFERENCE</p><h1>Start with a request.</h1>
    <p>These read-only GET endpoints demonstrate the backend foundation. Readiness runs SELECT 1 only and does not verify database tables.</p>
    <ul>{endpoints.map(([path, description]) => <li key={path}><a href={path}><code>GET {path}</code></a><p>{description}</p></li>)}</ul>
    <p>This reference replaces the NestJS Swagger screen. Authentication and course endpoints are not implemented yet.</p>
  </main>;
}
