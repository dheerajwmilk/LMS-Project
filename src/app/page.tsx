import Link from 'next/link';

export default function Home() {
  return <main>
    <p className="eyebrow">LMS / PHASE 1</p>
    <h1>Your learning platform starts here.</h1>
    <p>The Next.js foundation is ready. Explore the health APIs and practice route parameters before building authentication and courses.</p>
    <nav aria-label="Project links">
      <Link href="/docs">Explore API examples</Link>
      <a href="/api/v1/health">Check application health</a>
    </nav>
    <section><h2>Build one feature at a time</h2>
      <ol><li>Route Handlers and parameters</li><li>Request validation and services</li><li>Authentication and course access</li><li>Uploads and video processing</li></ol>
    </section>
  </main>;
}
