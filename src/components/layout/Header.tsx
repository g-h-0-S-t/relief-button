import { Logo } from '@/components/Logo';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/audio-library" className="text-muted-foreground transition-colors hover:text-foreground">
            Audio Library
          </Link>
        </nav>
      </div>
    </header>
  );
}
