'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface RainbowTextProps {
  text: string;
  className?: string;
}

export const RainbowText: React.FC<RainbowTextProps> = ({ text, className }) => {
  return (
    <h1 className={cn("text-primary", className)}>
      {text}
    </h1>
  );
};
