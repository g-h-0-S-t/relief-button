import type { Metadata } from 'next';
import { Press_Start_2P } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
});

export const metadata: Metadata = {
  title: 'Relief Button',
  description: 'An app to help you relax and reduce stress.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={'h-dvh bg-background text-foreground antialiased overflow-hidden'}
      >
        <div className={`relative flex h-full flex-col bg-background ${pressStart2P.className}`}>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
