import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

// Used by PaaS health checks. Returns 503 if the database is unreachable.
export async function GET() {
  try {
    await query('select 1');
    return Response.json({ status: 'ok' });
  } catch {
    return Response.json({ status: 'db_unreachable' }, { status: 503 });
  }
}
