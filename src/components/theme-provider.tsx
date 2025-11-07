'use client';

import { useEffect, type ReactNode } from 'react';

// This provider is a simple client component that ensures the theme
// is correctly applied on initial load, preventing flicker.
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const storedThemeName = localStorage.getItem('app-theme') || 'SoraX';
    if (storedThemeName === 'Sakura') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return <>{children}</>;
}
