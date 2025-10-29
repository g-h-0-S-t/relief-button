import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { Literata } from 'next/font/google';
import { cn } from '@/lib/utils';

const literata = Literata({
  subsets: ['latin'],
  variable: '--font-literata',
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
    <html lang="en" suppressHydrationWarning={true}>
      <body className={cn('h-dvh bg-background text-foreground antialiased overflow-hidden', literata.variable)}>
        <div className={'relative flex h-dvh flex-col bg-background text-foreground'}>
          <Header />
          <main className={`flex-1 flex flex-col`}>{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
