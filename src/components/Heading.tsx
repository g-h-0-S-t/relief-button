'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps {
  text: string;
  className?: string;
}

export const Heading: React.FC<HeadingProps> = ({ text, className }) => {
  return (
    <h1 className={cn("text-primary", className)}>
      {text}
    </h1>
  );
};
