import { useState, useEffect, useCallback } from 'react';

export type Theme = 'light' | 'dark';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme | null;
      if (savedTheme) {
        setTheme(savedTheme);
        applyTheme(savedTheme);
      }
    }
  }, []);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    
    if (newTheme === 'dark') {
      root.style.setProperty('--color-bg', '#1a1a1a');
      root.style.setProperty('--color-text', '#f5f5f5');
      root.style.setProperty('--color-text-light', '#ccc');
      root.style.setProperty('--color-inactive', '#2a2a2a');
      root.style.setProperty('--color-eliminated', '#444');
    } else {
      root.style.setProperty('--color-bg', '#f5f5f5');
      root.style.setProperty('--color-text', '#1a1a1a');
      root.style.setProperty('--color-text-light', '#666');
      root.style.setProperty('--color-inactive', '#f0f0f0');
      root.style.setProperty('--color-eliminated', '#999');
    }
  };

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const newTheme: Theme = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      applyTheme(newTheme);
      return newTheme;
    });
  }, []);

  return {
    theme,
    toggleTheme,
  };
}
