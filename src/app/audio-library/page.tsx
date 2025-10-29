
'use client';

import { AudioLibraryClient } from '@/components/AudioLibraryClient';

export default function AudioLibraryPage() {
  return (
    <div className={`container flex-1 flex flex-col justify-center items-center py-12 text-center`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-glow font-display">
          Audio Library
        </h1>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl">
          Relax with our collection of guided meditations and calming soundscapes.
        </p>
      </section>
      <AudioLibraryClient />
    </div>
  );
}
