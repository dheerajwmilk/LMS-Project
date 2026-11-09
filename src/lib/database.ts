import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

// Reuse the connection pool across Next.js development reloads.
const databaseGlobal = globalThis as unknown as { lmsPrisma?: PrismaClient };

export function getDatabase(): PrismaClient {
  if (databaseGlobal.lmsPrisma) return databaseGlobal.lmsPrisma;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not configured');
  if (!['postgres:', 'postgresql:'].includes(new URL(connectionString).protocol)) {
    throw new Error('DATABASE_URL must be a PostgreSQL URL');
  }

  databaseGlobal.lmsPrisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString, connectionTimeoutMillis: 3000, max: 10 }),
  });
  return databaseGlobal.lmsPrisma;
}
