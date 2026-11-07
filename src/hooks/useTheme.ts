import { useEffect, useState } from 'react';
import type { ThemeChoice } from '../types/qr';

const KEY = 'qr-studio-theme-v1';

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    try { return (localStorage.getItem(KEY) as ThemeChoice) || 'system'; } catch { return 'system'; }
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setSystemDark(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const dark = choice === 'dark' || (choice === 'system' && systemDark);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem(KEY, choice); } catch { /* Theme remains active for this session. */ }
  }, [choice, dark]);
  return { choice, setChoice, dark };
}
