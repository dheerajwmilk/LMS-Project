import 'server-only';
import { getDatabase } from '@/lib/database';

export async function checkDatabase(): Promise<'unconfigured' | 'reachable' | 'unavailable'> {
  if (!process.env.DATABASE_URL) return 'unconfigured';
  try {
    await getDatabase().$queryRaw`SELECT 1`;
    return 'reachable';
  } catch {
    return 'unavailable';
  }
}
