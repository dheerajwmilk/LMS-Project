import { jsonResponse } from '@/lib/http';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  return jsonResponse({ message: `Hello, ${name}!` });
}
