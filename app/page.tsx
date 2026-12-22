import Link from 'next/link';
import Paragraphs from '@/components/Paragraphs';
import { getPublishedPage, getSettings, listPages } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, pages, home] = await Promise.all([
    getSettings(),
    listPages(true),
    getPublishedPage('home'),
  ]);
  const others = pages.filter((p) => p.slug !== 'home');

  return (
    <div className="site">
      <header className="site-header">
        <div className="container row between">
          <Link href="/" className="site-name">{settings.company_name}</Link>
          <nav>
            {others.slice(0, 5).map((p) => (
              <Link key={p.id} href={`/pages/${p.slug}`}>{p.title}</Link>
            ))}
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>{settings.company_name}</h1>
          {settings.tagline && <p className="tagline">{settings.tagline}</p>}
          {home && (
            <div className="prose">
              <Paragraphs text={home.body} />
            </div>
          )}
        </div>
      </section>

      <main className="container">
        <h2>Latest</h2>
        {others.length === 0 ? (
          <p className="muted">No published pages yet.</p>
        ) : (
          <div className="grid">
            {others.map((p) => (
              <Link key={p.id} href={`/pages/${p.slug}`} className="card link-card">
                <h3>{p.title}</h3>
                {p.summary && <p>{p.summary}</p>}
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} {settings.company_name}
        </div>
      </footer>
    </div>
  );
}
