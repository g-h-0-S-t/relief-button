'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { relaxationTechniques, RelaxationTechnique } from '@/lib/data';
import { motion } from 'framer-motion';
import { techniqueIcons } from '@/lib/icons';

export function ReliefButtonPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTechnique, setSelectedTechnique] = useState<RelaxationTechnique | null>(null);

  const handleButtonClick = () => {
    const randomIndex = Math.floor(Math.random() * relaxationTechniques.length);
    setSelectedTechnique(relaxationTechniques[randomIndex]);
    setIsOpen(true);
  };

  const IconComponent = selectedTechnique ? techniqueIcons[selectedTechnique.type] : null;

  return (
    <>
      <div className="flex justify-center items-center pb-20 md:pb-32">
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
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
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
