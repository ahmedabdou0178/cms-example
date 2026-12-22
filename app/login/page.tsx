import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const safeNext = next && next.startsWith('/admin') && !next.startsWith('//') ? next : '/admin';

  return (
    <main className="center">
      <h1>Admin login</h1>
      <LoginForm next={safeNext} />
    </main>
  );
}
