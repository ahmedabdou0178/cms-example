import { savePage } from '@/app/admin/actions';
import type { Page } from '@/lib/content';

export default function PageForm({ page, error }: { page?: Page; error?: string }) {
  return (
    <form action={savePage} className="card form">
      {page && <input type="hidden" name="id" value={page.id} />}
      <label>
        Title
        <input name="title" defaultValue={page?.title ?? ''} maxLength={200} required />
      </label>
      <label>
        Slug (URL: /pages/&lt;slug&gt;)
        <input
          name="slug"
          defaultValue={page?.slug ?? ''}
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          maxLength={100}
          required
        />
      </label>
      <label>
        Summary (shown on the home page)
        <textarea name="summary" rows={2} maxLength={500} defaultValue={page?.summary ?? ''} />
      </label>
      <label>
        Body (blank line = new paragraph)
        <textarea name="body" rows={14} maxLength={100000} defaultValue={page?.body ?? ''} />
      </label>
      <label className="checkbox">
        <input type="checkbox" name="published" defaultChecked={page?.published ?? false} />
        Published (visible on the public site)
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row">
        <button type="submit">{page ? 'Save changes' : 'Create page'}</button>
      </div>
    </form>
  );
}
