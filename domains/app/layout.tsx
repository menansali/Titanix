import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--f-text', display: 'swap' });
const interTight = Inter_Tight({
  subsets: ['latin', 'cyrillic'],
  weight: ['500'],
  variable: '--f-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Наскоро · Titanix Studio',
  description: 'Нови веб-страници од Titanix Studio, наскоро.',
};

export const viewport: Viewport = {
  themeColor: '#0e0e0d',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mk" className={`${inter.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}
