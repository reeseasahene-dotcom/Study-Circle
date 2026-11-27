import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StudyCircle — Find your people. Learn together.',
  description: 'Meet your kind of learners, build a better study rhythm, and make progress together.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
