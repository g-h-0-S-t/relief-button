'use client';

import React from 'react';

interface RainbowTextProps {
  text: string;
  className?: string;
}

export const RainbowText: React.FC<RainbowTextProps> = ({ text, className }) => {
  const colors = [
    'text-primary',
    'text-accent',
    'text-cyan-400',
    'text-lime-400',
    'text-yellow-400',
    'text-orange-400',
  ];

  return (
    <h1 className={className}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={`${colors[index % colors.length]} text-glow`}
          style={{ whiteSpace: 'pre' }} // Preserve spaces
        >
          {char}
        </span>
      ))}
    </h1>
  );
};
