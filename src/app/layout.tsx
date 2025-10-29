import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { cn } from '@/lib/utils';
import { Press_Start_2P } from 'next/font/google';

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-headline',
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
    <html lang="en" className={cn('dark', pressStart2P.variable)}>
      <body
        className={'h-dvh bg-background text-foreground antialiased overflow-hidden'}
      >
        <div className={`relative flex h-full flex-col bg-background`}>
          <Header />
          <main className={`flex-1 flex flex-col`}>{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
