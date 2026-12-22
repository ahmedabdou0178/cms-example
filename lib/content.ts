import 'server-only';
import { query } from './db';

export type Page = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  body: string;
  published: boolean;
  updated_at: string;
};

export type Settings = { company_name: string; tagline: string };

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function getSettings(): Promise<Settings> {
  const rows = await query<Settings>('select company_name, tagline from site_settings where id = 1');
  return rows[0] ?? { company_name: 'My Company', tagline: '' };
}

export async function listPages(publishedOnly: boolean): Promise<Page[]> {
  return query<Page>(
    `select id, slug, title, summary, body, published, updated_at from pages
     ${publishedOnly ? 'where published = true' : ''}
     order by updated_at desc`,
  );
}

export async function getPublishedPage(slug: string): Promise<Page | null> {
  const rows = await query<Page>(
    'select id, slug, title, summary, body, published, updated_at from pages where slug = $1 and published = true',
    [slug],
  );
  return rows[0] ?? null;
}

export async function getPageById(id: number): Promise<Page | null> {
  const rows = await query<Page>(
    'select id, slug, title, summary, body, published, updated_at from pages where id = $1',
    [id],
  );
  return rows[0] ?? null;
}
