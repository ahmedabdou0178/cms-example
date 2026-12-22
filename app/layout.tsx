import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Company CMS',
  description: 'Company website managed with a Next.js CMS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
