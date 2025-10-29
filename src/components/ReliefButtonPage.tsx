'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { tensMilestoneMessages, hundredsMilestoneMessages, thousandsMilestoneMessages } from '@/lib/data';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';
import { Heading } from './Heading';

const SHIMMER_COUNT = 50;
const BURST_PARTICLES = 30;

export function ReliefButtonPage() {
  const [clickCount, setClickCount] = useState(0);
  const [milestoneMessage, setMilestoneMessage] = useState<string | null>(null);
  const [showMilestone, setShowMilestone] = useState(false);
  const [showShimmer, setShowShimmer] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  useEffect(() => {
    const storedCount = localStorage.getItem('reliefClickCount');
    setClickCount(storedCount ? parseInt(storedCount, 10) : 0);
  }, []);

  const handleButtonClick = () => {
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    localStorage.setItem('reliefClickCount', newClickCount.toString());

    let specialMessage = null;

    if (newClickCount > 0 && newClickCount % 1000 === 0) {
      specialMessage = thousandsMilestoneMessages[Math.floor(Math.random() * thousandsMilestoneMessages.length)];
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 2000);
    } else if (newClickCount > 0 && newClickCount % 100 === 0) {
      specialMessage = hundredsMilestoneMessages[Math.floor(Math.random() * hundredsMilestoneMessages.length)];
      setShowShimmer(true);
      setTimeout(() => setShowShimmer(false), 3000);
    } else if (newClickCount > 0 && newClickCount % 10 === 0) {
      specialMessage = tensMilestoneMessages[Math.floor(Math.random() * tensMilestoneMessages.length)];
    }
    
    if (specialMessage) {
      setMilestoneMessage(specialMessage);
      setShowMilestone(true);
      setTimeout(() => setShowMilestone(false), 2500);
    }
  };

  const handleResetClick = () => {
    setClickCount(0);
    localStorage.setItem('reliefClickCount', '0');
    setMilestoneMessage(null);
    setShowMilestone(false);
    setShowShimmer(false);
    setShowBurst(false);
  }

  return (
    <div className="flex flex-col justify-center items-center gap-8 relative py-4 text-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {showShimmer &&
          Array.from({ length: SHIMMER_COUNT }).map((_, index) => (
            <div
              key={index}
              className="shimmer-particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        {showBurst &&
          Array.from({ length: 5 }).map((_, clusterIndex) => (
            <div key={clusterIndex} 
              style={{
                position: 'absolute',
                left: `${15 + Math.random() * 70}%`,
                top: `${15 + Math.random() * 70}%`,
              }}
            >
              {Array.from({ length: BURST_PARTICLES }).map((_, index) => {
                const angle = (index / BURST_PARTICLES) * 360;
                const distance = 50 + Math.random() * 50;
                return (
                  <div
                    key={index}
                    className="burst-particle"
                    style={
                      {
                        '--translateX': `${Math.cos(angle * Math.PI / 180) * distance}px`,
                        '--translateY': `${Math.sin(angle * Math.PI / 180) * distance}px`,
                        animationDelay: `${clusterIndex * 0.2}s`,
                        background: `hsl(${217 + Math.random() * 40}, 100%, ${70 + Math.random() * 30}%)`
                      } as React.CSSProperties
                    }
                  />
                )})}
            </div>
          ))
        }
      </div>

      <AnimatePresence>
        {showMilestone && milestoneMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            className="h-10"
          >
            <Heading text={milestoneMessage} className="text-2xl sm:text-4xl font-bold text-center" />
          </motion.div>
        ) : <div className="h-10"></div>}
      </AnimatePresence>
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Button
          onClick={handleButtonClick}
          className="h-40 w-40 sm:h-52 sm:w-52 md:h-64 md:w-64 rounded-full bg-primary text-primary-foreground border-4 border-white/20 shadow-lg flex flex-col gap-2 hover:bg-primary/90"
          aria-label="Increase click count"
        >
          <span className="text-4xl sm:text-5xl font-bold">{clickCount}</span>
        </Button>
      </motion.div>
      <Button variant="ghost" onClick={handleResetClick} aria-label="Reset click count">
        <RefreshCcw className="mr-2 h-4 w-4" /> Reset
      </Button>
    </div>
  );
}
