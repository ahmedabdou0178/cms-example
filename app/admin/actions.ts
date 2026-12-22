'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { query } from '@/lib/db';
import { SLUG_RE } from '@/lib/content';

function back(path: string, error: string): never {
  redirect(`${path}?error=${encodeURIComponent(error)}`);
}

export async function savePage(formData: FormData) {
  await requireAdmin();

  const idRaw = String(formData.get('id') ?? '');
  const id = idRaw ? Number(idRaw) : null;
  const title = String(formData.get('title') ?? '').trim();
  const slug = String(formData.get('slug') ?? '').trim().toLowerCase();
  const summary = String(formData.get('summary') ?? '').trim();
  const body = String(formData.get('body') ?? '');
  const published = formData.get('published') === 'on';
  const formPath = id ? `/admin/pages/${id}` : '/admin/pages/new';

  if (!title) back(formPath, 'Title is required.');
  if (!SLUG_RE.test(slug)) back(formPath, 'Slug may only contain lowercase letters, numbers and single hyphens.');
  if (title.length > 200 || summary.length > 500 || body.length > 100_000) {
    back(formPath, 'Content is too long.');
  }

  let savedId = id;
  try {
    if (id) {
      await query(
        `update pages set title=$1, slug=$2, summary=$3, body=$4, published=$5, updated_at=now()
         where id=$6`,
        [title, slug, summary, body, published, id],
      );
    } else {
      const rows = await query<{ id: number }>(
        `insert into pages (title, slug, summary, body, published) values ($1,$2,$3,$4,$5) returning id`,
        [title, slug, summary, body, published],
      );
      savedId = rows[0].id;
    }
  } catch (err) {
    // 23505 = unique_violation (slug already used)
    if ((err as { code?: string }).code === '23505') back(formPath, 'That slug is already used by another page.');
    throw err;
  }

  revalidatePath('/');
  revalidatePath(`/pages/${slug}`);
  redirect(`/admin/pages/${savedId}?saved=1`);
}

export async function deletePage(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id)) return;
  await query('delete from pages where id = $1', [id]);
  revalidatePath('/');
  redirect('/admin?deleted=1');
}

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const companyName = String(formData.get('company_name') ?? '').trim();
  const tagline = String(formData.get('tagline') ?? '').trim();
  if (!companyName) back('/admin/settings', 'Company name is required.');
  if (companyName.length > 120 || tagline.length > 200) back('/admin/settings', 'Text is too long.');

  await query(
    `insert into site_settings (id, company_name, tagline, updated_at) values (1,$1,$2,now())
     on conflict (id) do update set company_name=excluded.company_name, tagline=excluded.tagline, updated_at=now()`,
    [companyName, tagline],
  );
  revalidatePath('/');
  redirect('/admin/settings?saved=1');
}
