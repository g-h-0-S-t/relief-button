'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { milestoneMessages } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';

const milestoneJackpotMessages: { [key: number]: string } = {
  100: "JACKPOT!",
  200: "MEGA HIT!",
  300: "ULTRA COMBO!",
  400: "GODLIKE!",
  500: "LEGENDARY!",
  600: "MYTHICAL!",
  700: "DIVINE!",
  800: "UNSTOPPABLE!",
  900: "SUPREME!",
  1000: "TRANSCENDENT!",
};

export function ReliefButtonPage() {
  const [clickCount, setClickCount] = useState(0);
  const [milestoneMessage, setMilestoneMessage] = useState<string | null>(null);
  const [showMilestone, setShowMilestone] = useState(false);
  
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);
  const milestoneAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const storedCount = localStorage.getItem('reliefClickCount');
    setClickCount(storedCount ? parseInt(storedCount, 10) : 0);
    
    // Initialize audio on the client
    if (typeof window !== 'undefined') {
      clickAudioRef.current = new Audio('/audio/coin.mp3');
      milestoneAudioRef.current = new Audio('/audio/powerup.mp3');
    }
  }, []);

  const handleButtonClick = () => {
    clickAudioRef.current?.play();
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    localStorage.setItem('reliefClickCount', newClickCount.toString());

    let specialMessage = null;

    if (newClickCount > 0 && newClickCount % 100 === 0) {
      specialMessage = milestoneJackpotMessages[newClickCount] || "JACKPOT!";
      milestoneAudioRef.current?.play();
    } else if (newClickCount > 0 && newClickCount % 10 === 0) {
      specialMessage = milestoneMessages[newClickCount] || 'NICE!';
      milestoneAudioRef.current?.play();
    }
    
    if (specialMessage) {
      setMilestoneMessage(specialMessage);
      setShowMilestone(true);
      setTimeout(() => setShowMilestone(false), 2000); // Message disappears after 2 seconds
    }
  };

  return (
    <div className="flex flex-col justify-center items-center pb-20 md:pb-32 gap-8">
      <AnimatePresence>
        {showMilestone && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="text-4xl font-headline text-glow font-bold"
          >
            {milestoneMessage}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Button
          onClick={handleButtonClick}
          className="h-52 w-52 md:h-64 md:w-64 rounded-full bg-primary text-primary-foreground border-4 border-white/50 shadow-2xl flex flex-col gap-2 button-glow hover:bg-primary/80"
          aria-label="Increase click count"
        >
          <span className="text-5xl font-bold font-headline">{clickCount}</span>
        </Button>
      </motion.div>
    </div>
  );
}
