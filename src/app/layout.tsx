import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';
import { Press_Start_2P } from 'next/font/google';
import { cn } from '@/lib/utils';

const pressStart2P = Press_Start_2P({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-press-start',
});

export const metadata = {
  title: 'Relief Button',
  description: 'An app to help you relax and reduce stress.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true} className="dark">
      <body
        className={cn(
          'h-dvh bg-background text-foreground antialiased overflow-hidden font-sans',
          pressStart2P.variable
        )}
        suppressHydrationWarning={true}
      >
        <div className="relative flex h-dvh flex-col bg-background text-foreground">
          <Header />
          <main className="flex-1 flex flex-col justify-center items-center">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
