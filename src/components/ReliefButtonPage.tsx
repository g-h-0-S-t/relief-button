'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { relaxationTechniques, RelaxationTechnique, milestoneMessages } from '@/lib/data';
import { motion } from 'framer-motion';
import { techniqueIcons } from '@/lib/icons';
import { Award } from 'lucide-react';

export function ReliefButtonPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTechnique, setSelectedTechnique] = useState<RelaxationTechnique | null>(null);
  const [clickCount, setClickCount] = useState(0);
  const [milestoneMessage, setMilestoneMessage] = useState<string | null>(null);

  useEffect(() => {
    // This effect runs only on the client, after hydration
    const storedCount = localStorage.getItem('reliefClickCount');
    setClickCount(storedCount ? parseInt(storedCount, 10) : 0);
  }, []);

  const handleButtonClick = () => {
    const newClickCount = clickCount + 1;
    setClickCount(newClickCount);
    localStorage.setItem('reliefClickCount', newClickCount.toString());

    let specialMessage = null;
    if (milestoneMessages[newClickCount]) {
      specialMessage = milestoneMessages[newClickCount];
    }
    setMilestoneMessage(specialMessage);

    const randomIndex = Math.floor(Math.random() * relaxationTechniques.length);
    setSelectedTechnique(relaxationTechniques[randomIndex]);
    setIsOpen(true);
  };

  const IconComponent = selectedTechnique ? techniqueIcons[selectedTechnique.type] : null;

  return (
    <>
      <div className="flex flex-col justify-center items-center pb-20 md:pb-32 gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Button
            onClick={handleButtonClick}
            className="h-52 w-52 md:h-64 md:w-64 rounded-full bg-primary text-primary-foreground border-4 border-white shadow-2xl flex flex-col gap-2"
            aria-label="Get a relaxation technique"
          >
            <span className="text-3xl font-bold font-headline">Press</span>
            <span className="text-sm">for relief</span>
          </Button>
        </motion.div>
        <p className="text-muted-foreground font-medium">
          Pressed <span className="font-bold text-accent">{clickCount}</span> times
        </p>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
           {milestoneMessage && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="bg-accent text-accent-foreground rounded-full p-3 shadow-lg"
              >
                <Award className="h-8 w-8" />
              </motion.div>
            </div>
          )}
          <DialogHeader className={milestoneMessage ? 'pt-8' : ''}>
             {milestoneMessage && (
              <div className="text-center mb-4">
                <p className="font-bold text-lg text-accent">{milestoneMessage}</p>
              </div>
            )}
            <DialogTitle className="flex items-center gap-3 text-2xl font-headline">
              {IconComponent}
              {selectedTechnique?.title}
            </DialogTitle>
            <DialogDescription className="pt-4 text-base text-muted-foreground">
              {selectedTechnique?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-center">
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
