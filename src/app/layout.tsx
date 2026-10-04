import type { Metadata } from 'next';
import './globals.css';
import { ConcertProvider } from '@/components/concert-provider';
export const metadata: Metadata = {
  title: 'South Cotabato Family Rondalla | A concert for a cause',
  description:
    'An evening of strings, a future of possibilities. Discover the South Cotabato Family Rondalla benefit concert. Website preview; bookings are not yet open.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-PH" data-scroll-behavior="smooth">
      <body>
        <ConcertProvider>{children}</ConcertProvider>
      </body>
    </html>
  );
}
