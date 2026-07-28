import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'LankaExpress - Sri Lanka Bus Timetables & Seat Booking',
  description: 'Search Sri Lanka bus schedules, route maps, luxury bus seat booking, fare calculator, and live bus tracking.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

