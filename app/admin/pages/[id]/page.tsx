import { notFound } from 'next/navigation';
import PageForm from '@/components/PageForm';
import ConfirmSubmit from '@/components/ConfirmSubmit';
import { deletePage } from '@/app/admin/actions';
import { getPageById } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function EditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { id } = await params;
  const { error, saved } = await searchParams;
  const page = await getPageById(Number(id));
  if (!page) notFound();

  return (
    <>
      <div className="row between">
        <h1>Edit: {page.title}</h1>
        {page.published && <a href={`/pages/${page.slug}`} target="_blank" rel="noreferrer">View ↗</a>}
      </div>
      {saved && <p className="notice">Saved.</p>}
      <PageForm page={page} error={error} />
      <form action={deletePage} className="card">
        <input type="hidden" name="id" value={page.id} />
        <ConfirmSubmit message={`Delete "${page.title}"? This cannot be undone.`}>Delete page</ConfirmSubmit>
      </form>
    </>
  );
}
