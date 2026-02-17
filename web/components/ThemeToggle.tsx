'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <button
      onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-lg bg-secondary hover:opacity-90 transition-opacity"
      aria-label="Toggle theme"
    >
      {mounted ? (
        currentTheme === 'dark' ? '🌙' : '☀️'
      ) : (
        <span className="w-5 h-5 block" />
      )}
    </button>
  );
}
