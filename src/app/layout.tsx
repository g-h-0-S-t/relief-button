import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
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
        <div className={`relative flex h-full flex-col bg-background`}>
          <Header />
          <main className={`flex-1 flex flex-col`}>{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
