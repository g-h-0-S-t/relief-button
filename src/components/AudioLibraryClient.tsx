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
    // Effect to play/pause audio when isPlaying or currentTrack changes
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(error => console.error("Error playing audio:", error));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    // Cleanup effect
    const audioElement = audioRef.current;
    return () => {
      if (audioElement) {
        audioElement.pause();
        audioElement.src = '';
      }
    };
  }, []);

  const handlePlayPause = (track: AudioTrack) => {
    // If it's the same track, just toggle play/pause
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      // If there's an existing audio element, pause it and clean up
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      // Create a new Audio object for the new track
      const newAudio = new Audio(`/audio/${track.id}.mp3`);
      newAudio.onended = () => {
        setIsPlaying(false);
        setCurrentTrack(null);
        audioRef.current = null;
      };
      audioRef.current = newAudio;
      
      setCurrentTrack(track);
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
