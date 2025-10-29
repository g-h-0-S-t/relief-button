'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { audioTracks, AudioTrack } from '@/lib/data';
import { placeholderImages, ImagePlaceholder } from '@/lib/placeholder-images';
import { audioIcons } from '@/lib/icons';
import { Button } from './ui/button';
import { Play, Pause, Music } from 'lucide-react';

const AudioTrackCard = ({
  track,
  image,
  isPlaying,
  onPlayPause,
}: {
  track: AudioTrack;
  image: ImagePlaceholder | undefined;
  isPlaying: boolean;
  onPlayPause: () => void;
}) => {
  const IconComponent = audioIcons[track.type];

  return (
    <motion.div whileHover={{ y: -5 }} className="h-full">
      <Card className="h-full flex flex-col overflow-hidden shadow-md transition-shadow hover:shadow-xl">
        {image ? (
          <div className="relative h-48 w-full">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-muted">
            <Music className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <CardHeader>
          <CardTitle className="font-headline text-xl">{track.title}</CardTitle>
          <CardDescription className="flex items-center gap-2 pt-1">
            {IconComponent} {track.type} &middot; {track.duration}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground">{track.description}</p>
        </CardContent>
        <CardFooter>
          <Button onClick={onPlayPause} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            {isPlaying ? (
              <>
                <Pause className="mr-2 h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" /> Play
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export function AudioLibraryClient() {
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // This effect should run only once on the client to initialize the Audio object.
    if (typeof window !== 'undefined' && !audioRef.current) {
      audioRef.current = new Audio();
    }

    const audioEl = audioRef.current;

    const handleTrackEnd = () => {
      setIsPlaying(false);
      setCurrentTrack(null);
    };

    if (audioEl) {
      audioEl.addEventListener('ended', handleTrackEnd);
    }

    // Cleanup function to remove event listener and pause audio
    return () => {
      if (audioEl) {
        audioEl.pause();
        audioEl.removeEventListener('ended', handleTrackEnd);
      }
    };
  }, []); // Empty dependency array ensures this runs only once on mount and cleans up on unmount.

  const handlePlayPause = (track: AudioTrack) => {
    if (currentTrack?.id === track.id) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      setCurrentTrack(track);
      if(audioRef.current) {
        audioRef.current.src = `/audio/${track.id}.mp3`; // Assuming mp3 files are in public/audio
      }
      audioRef.current?.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {audioTracks.map(track => {
        const image = placeholderImages.find(img => img.id === track.imageId);
        return (
          <AudioTrackCard
            key={track.id}
            track={track}
            image={image}
            isPlaying={isPlaying && currentTrack?.id === track.id}
            onPlayPause={() => handlePlayPause(track)}
          />
        );
      })}
    </div>
  );
}
