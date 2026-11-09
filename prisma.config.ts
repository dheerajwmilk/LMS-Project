import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: {
    // Generation and validation work offline. Runtime never uses this fallback.
    url: process.env.DATABASE_URL ?? 'postgresql://unused:unused@localhost:5432/lms',
  },
});
