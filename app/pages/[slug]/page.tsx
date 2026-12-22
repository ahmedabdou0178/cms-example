import Link from 'next/link';
import { notFound } from 'next/navigation';
import Paragraphs from '@/components/Paragraphs';
import { getPublishedPage, getSettings } from '@/lib/content';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  return { title: page ? `${page.title} | Company CMS` : 'Not found' };
}

export default async function PublicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [page, settings] = await Promise.all([getPublishedPage(slug), getSettings()]);
  if (!page) notFound();

  return (
    <div className="site">
      <header className="site-header">
        <div className="container row between">
          <Link href="/" className="site-name">{settings.company_name}</Link>
          <Link href="/">← Home</Link>
        </div>
      </header>
      <main className="container article">
        <h1>{page.title}</h1>
        {page.summary && <p className="lead">{page.summary}</p>}
        <div className="prose">
          <Paragraphs text={page.body} />
        </div>
      </main>
      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} {settings.company_name}</div>
      </footer>
    </div>
  );
}
