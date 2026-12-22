import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="center">
      <h1>Page not found</h1>
      <p><Link href="/">Back to home</Link></p>
    </main>
  );
}
