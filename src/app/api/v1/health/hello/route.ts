import { jsonResponse } from '@/lib/http';

export const dynamic = 'force-dynamic';

export function GET() {
  return jsonResponse({ message: 'Hello from my LMS backend', learning: 'Next.js Route Handlers' });
}
