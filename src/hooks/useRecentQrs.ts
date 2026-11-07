import { useEffect, useState } from 'react';
import type { QrSettings, RecentQr } from '../types/qr';

const STORAGE_KEY = 'qr-studio-recents-v1';

function readRecents(): RecentQr[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.slice(0, 8) as RecentQr[] : [];
  } catch { return []; }
}

export function useRecentQrs() {
  const [recents, setRecents] = useState<RecentQr[]>(readRecents);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(recents)); } catch { /* Keep this session usable when storage is full. */ }
  }, [recents]);
  function save(settings: QrSettings) {
    setRecents((items) => [{ id: crypto.randomUUID(), savedAt: Date.now(), settings: { ...settings } }, ...items].slice(0, 8));
  }
  function remove(id: string) { setRecents((items) => items.filter((item) => item.id !== id)); }
  return { recents, save, remove };
}
