
'use client';

import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { SidebarMenuButton } from '../ui/sidebar';

const themes = [
  { name: 'SoraX', primary: '330 80% 60%', background: '240 10% 2%', accent: '280 70% 50%' },
  { name: 'Forest', primary: '158 64% 52%', background: '150 15% 5%', accent: '140 50% 40%' },
  { name: 'Ocean', primary: '205 90% 55%', background: '220 20% 8%', accent: '210 80% 65%' },
  { name: 'Sunset', primary: '25 95% 55%', background: '20 15% 8%', accent: '0 80% 60%' },
  { name: 'Sakura', primary: '350 90% 65%', background: '350 10% 96%', accent: '340 80% 85%' },
  { name: 'Cyberpunk', primary: '255 89% 65%', background: '265 89% 10%', accent: '320 100% 50%' },
];

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState(themes[0]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const storedThemeName = localStorage.getItem('app-theme') || 'SoraX';
    const savedTheme = themes.find(t => t.name === storedThemeName) || themes[0];
    applyTheme(savedTheme, false);
  }, []);

  const applyTheme = (theme: typeof themes[0], save = true) => {
    setActiveTheme(theme);
    const root = document.documentElement;

    if (theme.name === 'Sakura') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }

    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--primary-gradient-start', theme.primary);
    root.style.setProperty('--primary-gradient-end', theme.primary);
    root.style.setProperty('--ring', theme.primary);
    root.style.setProperty('--sidebar-primary', theme.primary);
    root.style.setProperty('--sidebar-ring', theme.primary);
    root.style.setProperty('--chart-1', theme.primary);

    root.style.setProperty('--background', theme.background);
    root.style.setProperty('--sidebar-background', theme.background);

    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--sidebar-accent', theme.accent);
    root.style.setProperty('--chart-2', theme.accent);
    
    if (save) {
        localStorage.setItem('app-theme', theme.name);
    }
  };
  
  if (!isMounted) {
    return (
        <SidebarMenuButton tooltip="Modify Colors/Themes" disabled>
            <Palette />
            <span>Modify Colors/Themes</span>
        </SidebarMenuButton>
    );
  }


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <SidebarMenuButton tooltip="Modify Colors/Themes">
            <Palette />
            <span>Modify Colors/Themes</span>
        </SidebarMenuButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <Palette className="text-primary" />
            Modify Theme
          </DialogTitle>
          <DialogDescription>
            Select a new theme to instantly update your application's appearance.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4">
          {themes.map((theme) => (
            <div key={theme.name} className="flex flex-col items-center gap-2">
              <button
                onClick={() => applyTheme(theme)}
                className={cn(
                  'w-full h-20 rounded-md border-2 flex flex-col p-2 transition-all',
                  activeTheme?.name === theme.name ? 'border-primary ring-2 ring-primary' : 'border-border'
                )}
                style={{
                  backgroundColor: `hsl(${theme.background})`,
                }}
              >
                <div className="flex-grow flex items-center justify-center gap-2">
                    <div className="w-8 h-8 rounded-full" style={{ backgroundColor: `hsl(${theme.primary})` }}></div>
                    <div className="w-8 h-8 rounded-full" style={{ backgroundColor: `hsl(${theme.accent})` }}></div>
                </div>
              </button>
              <span className="text-sm font-medium">{theme.name}</span>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
