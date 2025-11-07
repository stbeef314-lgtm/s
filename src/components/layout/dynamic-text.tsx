'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const words = ['Future', 'Vision', 'Dream', 'Startup'];

const DynamicText = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setFade(true);
      }, 500); // fade-out duration
    }, 2500); // 2s display + 0.5s fade

    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={cn(
        'inline-block text-primary transition-opacity duration-500',
        fade ? 'opacity-100' : 'opacity-0'
      )}
    >
      {words[index]}
    </span>
  );
};

export default DynamicText;
