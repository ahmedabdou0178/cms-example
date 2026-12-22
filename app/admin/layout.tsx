import Link from 'next/link';
import { logout } from '@/app/actions/auth';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <div className="admin">
      <header className="topbar">
        <nav>
          <Link href="/admin" className="brand">CMS</Link>
          <Link href="/admin">Pages</Link>
          <Link href="/admin/pages/new">New page</Link>
          <Link href="/admin/settings">Site settings</Link>
          <Link href="/" target="_blank">View site ↗</Link>
        </nav>
        <form action={logout}>
          <span className="muted">{user.username}</span>
          <button type="submit" className="secondary">Log out</button>
        </form>
      </header>
      <div className="container">{children}</div>
    </div>
  );
}
