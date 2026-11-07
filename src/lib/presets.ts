import type { QrPreset, QrSettings } from '../types/qr';

export const DEFAULT_SETTINGS: QrSettings = {
  value: 'https://fieldnotes.studio',
  dotType: 'rounded',
  cornerSquareType: 'extra-rounded',
  cornerDotType: 'dot',
  foreground: '#172b25',
  gradientEnd: '#4d7864',
  useGradient: false,
  background: '#ffffff',
  correction: 'Q',
  logoDataUrl: null,
  logoSize: 0.28,
};

export const PRESETS: QrPreset[] = [
  { id: 'field', name: 'Field notes', note: 'Deep pine · rounded', settings: { dotType: 'rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot', foreground: '#172b25', gradientEnd: '#4d7864', useGradient: false, background: '#ffffff' } },
  { id: 'citrus', name: 'Citrus press', note: 'Inky green · bright', settings: { dotType: 'dots', cornerSquareType: 'extra-rounded', cornerDotType: 'dot', foreground: '#214d39', gradientEnd: '#8baa45', useGradient: true, background: '#f8f5e9' } },
  { id: 'terracotta', name: 'Terracotta', note: 'Warm clay · soft', settings: { dotType: 'classy', cornerSquareType: 'square', cornerDotType: 'square', foreground: '#67382b', gradientEnd: '#bd6745', useGradient: true, background: '#fbf4ed' } },
  { id: 'midnight', name: 'Midnight', note: 'Ink black · crisp', settings: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square', foreground: '#101921', gradientEnd: '#405a70', useGradient: false, background: '#f8fafb' } },
  { id: 'blueprint', name: 'Blueprint', note: 'Signal blue · clean', settings: { dotType: 'rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot', foreground: '#173f73', gradientEnd: '#337bb2', useGradient: true, background: '#f4f8fc' } },
  { id: 'plum', name: 'Wild plum', note: 'Bramble · blush', settings: { dotType: 'classy-rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot', foreground: '#54314f', gradientEnd: '#a35878', useGradient: true, background: '#fcf5f8' } },
];
