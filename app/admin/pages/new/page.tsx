import PageForm from '@/components/PageForm';

export const dynamic = 'force-dynamic';

export default async function NewPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <>
      <h1>New page</h1>
      <PageForm error={error} />
    </>
  );
}
