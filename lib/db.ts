import { Pool, type QueryResultRow } from '@/node_modules/@types/pg';

declare global {
  // eslint-disable-next-line no-var
  var __cmsPool: Pool | undefined;
}

// Reuse one pool across hot reloads in dev.
const pool =
  globalThis.__cmsPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    // Supabase requires SSL. Set DATABASE_SSL=false for a local Postgres.
    ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
    max: 10,
  });

if (process.env.NODE_ENV !== 'production') globalThis.__cmsPool = pool;

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []): Promise<T[]> {
  const result = await pool.query<T>(text, params);
  return result.rows;
}
