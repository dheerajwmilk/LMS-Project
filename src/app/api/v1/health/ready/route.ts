import { errorResponse, jsonResponse } from '@/lib/http';
import { checkDatabase } from '@/services/health';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const result = await checkDatabase();
  if (result === 'unconfigured') return errorResponse(request, 503, 'Database is not configured');
  if (result === 'unavailable') return errorResponse(request, 503, 'Database is unavailable');
  return jsonResponse({ status: 'ok', database: 'reachable' });
}
