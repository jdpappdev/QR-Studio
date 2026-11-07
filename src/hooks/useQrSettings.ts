import { useState } from 'react';
import { DEFAULT_SETTINGS } from '../lib/presets';
import type { QrSettings } from '../types/qr';

const STORAGE_KEY = 'qr-studio-settings-v1';

function loadSettings(): QrSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) as Partial<QrSettings> } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function persistSettings(settings: QrSettings) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* Browser storage can be unavailable or full. */ }
}

export function useQrSettings() {
  const [settings, setSettings] = useState<QrSettings>(loadSettings);
  function update(patch: Partial<QrSettings>) {
    setSettings((current) => {
      const next = { ...current, ...patch };
      persistSettings(next);
      return next;
    });
  }
  function replace(next: QrSettings) {
    setSettings(next);
    persistSettings(next);
  }
  return { settings, update, replace };
}
