import { saveSettings } from '@/app/admin/actions';
import { getSettings } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const { error, saved } = await searchParams;
  const s = await getSettings();

  return (
    <>
      <h1>Site settings</h1>
      {saved && <p className="notice">Saved.</p>}
      <form action={saveSettings} className="card form">
        <label>
          Company name
          <input name="company_name" defaultValue={s.company_name} maxLength={120} required />
        </label>
        <label>
          Tagline
          <input name="tagline" defaultValue={s.tagline} maxLength={200} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row">
          <button type="submit">Save settings</button>
        </div>
      </form>
    </>
  );
}
