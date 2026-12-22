import Link from 'next/link';
import { listPages } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function AdminHome({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const { deleted } = await searchParams;
  const pages = await listPages(false);

  return (
    <>
      <div className="row between">
        <h1>Pages</h1>
        <Link href="/admin/pages/new" className="button">New page</Link>
      </div>
      {deleted && <p className="notice">Page deleted.</p>}
      {pages.length === 0 ? (
        <p className="muted">No pages yet. Create your first page.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Title</th><th>Slug</th><th>Status</th><th>Updated</th><th /></tr>
          </thead>
          <tbody>
            {pages.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td><code>/pages/{p.slug}</code></td>
                <td>
                  <span className={p.published ? 'badge ok' : 'badge'}>
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>{new Date(p.updated_at).toLocaleString()}</td>
                <td><Link href={`/admin/pages/${p.id}`}>Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
