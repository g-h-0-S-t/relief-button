'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { tensMilestoneMessages, hundredsMilestoneMessages } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import ConfettiExplosion from 'react-confetti-explosion';
import { RefreshCcw } from 'lucide-react';

export function ReliefButtonPage() {
  const [clickCount, setClickCount] = useState(0);
  const [milestoneMessage, setMilestoneMessage] = useState<string | null>(null);
  const [showMilestone, setShowMilestone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const clickAudioRef = useRef<HTMLAudioElement | null>(null);
  const milestoneAudioRef = useRef<HTMLAudioElement | null>(null);
  const resetAudioRef = useRef<HTMLAudioElement | null>(null);


  useEffect(() => {
    const storedCount = localStorage.getItem('reliefClickCount');
    setClickCount(storedCount ? parseInt(storedCount, 10) : 0);
    
    // Initialize audio on the client
    if (typeof window !== 'undefined') {
      clickAudioRef.current = new Audio('/audio/coin.mp3');
      milestoneAudioRef.current = new Audio('/audio/powerup.mp3');
      resetAudioRef.current = new Audio('/audio/explosion.mp3');
    }
  }, []);

  const handleButtonClick = () => {
    clickAudioRef.current?.play();
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    localStorage.setItem('reliefClickCount', newClickCount.toString());

    let specialMessage = null;

    if (newClickCount > 0 && newClickCount % 100 === 0) {
      specialMessage = hundredsMilestoneMessages[Math.floor(Math.random() * hundredsMilestoneMessages.length)];
      milestoneAudioRef.current?.play();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000); // Confetti lasts for 3 seconds
    } else if (newClickCount > 0 && newClickCount % 10 === 0) {
      specialMessage = tensMilestoneMessages[Math.floor(Math.random() * tensMilestoneMessages.length)];
      milestoneAudioRef.current?.play();
    }
    
    if (specialMessage) {
      setMilestoneMessage(specialMessage);
      setShowMilestone(true);
      setTimeout(() => setShowMilestone(false), 2000); // Message disappears after 2 seconds
    }
  };

  const handleResetClick = () => {
    resetAudioRef.current?.play();
    setClickCount(0);
    localStorage.setItem('reliefClickCount', '0');
    setMilestoneMessage(null);
    setShowMilestone(false);
    setShowConfetti(false);
  }

  return (
    <div className="flex flex-col justify-center items-center pb-20 md:pb-28 gap-8 relative">
      {showConfetti && <ConfettiExplosion force={0.8} duration={3000} particleCount={250} width={1600} />}
      <AnimatePresence>
        {showMilestone && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="text-2xl sm:text-4xl font-headline text-glow font-bold h-10 text-center"
          >
            {milestoneMessage}
          </motion.div>
        )}
         {!showMilestone && <div className="h-10"></div>}
      </AnimatePresence>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Button
          onClick={handleButtonClick}
          className="h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 rounded-full bg-primary text-primary-foreground border-4 border-white/50 shadow-2xl flex flex-col gap-2 button-glow hover:bg-primary/80"
          aria-label="Increase click count"
        >
          <span className="text-4xl sm:text-5xl font-bold font-headline">{clickCount}</span>
        </Button>
      </motion.div>
      <Button variant="ghost" onClick={handleResetClick} aria-label="Reset click count">
        <RefreshCcw className="mr-2 h-4 w-4" /> Reset
      </Button>
    </div>
  );
}
