import { AudioLibraryClient } from '@/components/AudioLibraryClient';

export default function AudioLibraryPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline sm:text-5xl">Audio Library</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find a guided meditation or calming soundscape to soothe your mind.
        </p>
      </div>
      <AudioLibraryClient />
    </div>
  );
}
