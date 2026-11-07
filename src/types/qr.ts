import type { CornerDotType, CornerSquareType, DotType, ErrorCorrectionLevel } from 'qr-code-styling';

export type QrSettings = {
  value: string;
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  cornerDotType: CornerDotType;
  foreground: string;
  gradientEnd: string;
  useGradient: boolean;
  background: string;
  correction: ErrorCorrectionLevel;
  logoDataUrl: string | null;
  logoSize: number;
};

export type QrPreset = {
  id: string;
  name: string;
  note: string;
  settings: Pick<QrSettings, 'dotType' | 'cornerSquareType' | 'cornerDotType' | 'foreground' | 'gradientEnd' | 'useGradient' | 'background'>;
};

export type RecentQr = {
  id: string;
  savedAt: number;
  settings: QrSettings;
};

export type ThemeChoice = 'system' | 'light' | 'dark';
