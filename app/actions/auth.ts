'use server';

import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { query } from '@/lib/db';
import { SESSION_COOKIE, sessionCookieOptions, signSession } from '@/lib/session';

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get('username') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const next = String(formData.get('next') ?? '/admin');
  // Only allow redirects inside /admin (prevents open redirect).
  const target = next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';

  if (!username || !password) return { error: 'Username and password are required.' };

  const rows = await query<{ id: number; username: string; password_hash: string }>(
    'select id, username, password_hash from admin_users where username = $1',
    [username],
  );
  const user = rows[0];
  const ok = user ? await bcrypt.compare(password, user.password_hash) : false;

  if (!user || !ok) return { error: 'Invalid username or password.' };

  const token = await signSession({ id: user.id, username: user.username });
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
  redirect(target);
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect('/login');
}
