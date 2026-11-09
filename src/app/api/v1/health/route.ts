import { jsonResponse } from '@/lib/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export function GET() {
  return jsonResponse({ status: 'ok', service: 'lms-backend', timestamp: new Date().toISOString() });
}
