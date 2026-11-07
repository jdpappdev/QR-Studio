import { describe, expect, test } from 'bun:test';
import { contrastRatio, normalizeUrl, qrOptions, validateUrl } from '../src/lib/qr';
import { DEFAULT_SETTINGS, PRESETS } from '../src/lib/presets';

describe('URL handling', () => {
  test('adds HTTPS to a bare domain', () => {
    expect(normalizeUrl('example.com/path')).toBe('https://example.com/path');
  });

  test('preserves explicit HTTP and HTTPS schemes', () => {
    expect(normalizeUrl('http://example.com')).toBe('http://example.com');
    expect(normalizeUrl('https://example.com')).toBe('https://example.com');
  });

  test('rejects incomplete domains and non-web schemes', () => {
    expect(validateUrl('intranet')).toContain('complete domain');
    expect(validateUrl('javascript:alert(1)')).toContain('http or https');
    expect(validateUrl('')).toContain('Enter a website');
  });
});

describe('QR settings', () => {
  test('creates styling options from typed settings', () => {
    const options = qrOptions({ ...DEFAULT_SETTINGS, value: 'example.com', useGradient: true });
    expect(options.data).toBe('https://example.com');
    expect(options.dotsOptions?.gradient?.colorStops).toHaveLength(2);
    expect(options.qrOptions?.errorCorrectionLevel).toBe('Q');
  });

  test('all six presets are available', () => {
    expect(PRESETS).toHaveLength(6);
    expect(new Set(PRESETS.map((preset) => preset.id)).size).toBe(6);
  });

  test('flags low contrast but recognizes an accessible ink and paper pair', () => {
    expect(contrastRatio('#172b25', '#ffffff')).toBeGreaterThan(4.5);
    expect(contrastRatio('#eeeeee', '#ffffff')).toBeLessThan(4.5);
  });
});
