import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySession, type SessionUser } from './session';

// Call at the top of every admin page and every server action that mutates data.
export async function requireAdmin(): Promise<SessionUser> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const user = token ? await verifySession(token) : null;
  if (!user) redirect('/login');
  return user;
}
