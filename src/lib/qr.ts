import type { Options } from 'qr-code-styling';
import type { QrSettings } from '../types/qr';

export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^[^:]+\.\w+:\d/.test(trimmed) && !/^localhost:\d/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function validateUrl(input: string): string | null {
  const normalized = normalizeUrl(input);
  if (!normalized) return 'Enter a website address to make a QR code.';
  try {
    const url = new URL(normalized);
    if (!['http:', 'https:'].includes(url.protocol)) return 'Use a website address that starts with http or https.';
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return 'Add a complete domain, like yoursite.com.';
    return null;
  } catch {
    return 'That address does not look right. Try a complete website URL.';
  }
}

export function qrOptions(settings: QrSettings, value = normalizeUrl(settings.value), size = 420): Options {
  const foreground = settings.useGradient
    ? { type: 'linear' as const, rotation: Math.PI / 4, colorStops: [{ offset: 0, color: settings.foreground }, { offset: 1, color: settings.gradientEnd }] }
    : undefined;
  const color = settings.useGradient ? undefined : settings.foreground;
  return {
    width: size,
    height: size,
    type: 'svg',
    data: value || 'https://fieldnotes.studio',
    margin: 6,
    qrOptions: { errorCorrectionLevel: settings.correction },
    image: settings.logoDataUrl ?? undefined,
    imageOptions: { hideBackgroundDots: true, imageSize: settings.logoSize, margin: 6, crossOrigin: 'anonymous' },
    dotsOptions: { type: settings.dotType, color, gradient: foreground },
    cornersSquareOptions: { type: settings.cornerSquareType, color, gradient: foreground },
    cornersDotOptions: { type: settings.cornerDotType, color, gradient: foreground },
    backgroundOptions: { color: settings.background },
  };
}

export function relativeLuminance(hex: string): number {
  const channels = hex.replace('#', '').match(/.{2}/g)?.map((part) => parseInt(part, 16) / 255) ?? [0, 0, 0];
  const linear = channels.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function contrastRatio(foreground: string, background: string): number {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

export async function resizeLogo(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 256 / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Your browser could not prepare that image.');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL('image/png');
}
