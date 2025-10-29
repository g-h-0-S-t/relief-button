import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/Header';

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
    <html lang="en">
      <body>
        <div className={'relative flex h-dvh flex-col bg-background text-foreground'}>
          <Header />
          <main className={`flex-1 flex flex-col`}>{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
