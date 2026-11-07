import { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import type { QrSettings } from '../types/qr';
import { contrastRatio, normalizeUrl, qrOptions, validateUrl } from '../lib/qr';
import { DownloadBar } from './DownloadBar';

type Props = { settings: QrSettings };

export function PreviewCard({ settings }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);
  const [qrInstance, setQrInstance] = useState<QRCodeStyling | null>(null);
  const validationError = validateUrl(settings.value);
  const ratio = contrastRatio(settings.foreground, settings.background);
  const warning = Math.min(ratio, contrastRatio(settings.gradientEnd, settings.background)) < 4.5 && settings.useGradient || ratio < 4.5;

  useEffect(() => {
    if (!hostRef.current) return;
    if (!qrRef.current) {
      qrRef.current = new QRCodeStyling(qrOptions(settings, normalizeUrl(settings.value)));
      setQrInstance(qrRef.current);
    }
    else qrRef.current.update(qrOptions(settings, normalizeUrl(settings.value)));
    hostRef.current.replaceChildren();
    if (!validationError) qrRef.current.append(hostRef.current);
  }, [settings, validationError]);

  return <section className="preview-column" aria-label="QR code preview">
    <div className="preview-topline"><span className="live-indicator"><i /> LIVE PREVIEW</span><span className="private-mark">◈ &nbsp;PRIVATE BY DESIGN</span></div>
    <div className="preview-card">
      <div className="preview-meta"><span>YOUR QR CODE</span><span>01 — ORIGINAL</span></div>
      <div className={`qr-stage ${validationError ? 'qr-invalid' : ''}`}>
        <div className="qr-paper"><div className="qr-frame"><div className="qr-host" ref={hostRef} aria-label="Generated QR code" role="img" />{validationError && <div className="qr-placeholder"><span>⌁</span><b>Your code will appear here</b><small>Enter a valid web address to get started</small></div>}</div></div>
        <span className="stage-corner top-left" /><span className="stage-corner top-right" /><span className="stage-corner bottom-left" /><span className="stage-corner bottom-right" />
        <span className="coordinate coord-top">N 40° 43′ 55″</span><span className="coordinate coord-bottom">E 73° 59′ 11″</span>
      </div>
      <div className="preview-caption"><span className="caption-icon">↗</span><div><b>Scannable, by design.</b><small>Preview updates as you create.</small></div><span className="format-chip">QR · 2D</span></div>
      {warning && !validationError && <div className="contrast-note" role="status"><span>!</span><p><b>Low contrast, perhaps</b> A stronger difference between the QR and background can make scanning easier. This is a visual guide, not a scan test.</p></div>}
      {settings.logoDataUrl && <div className="logo-note" role="status"><span>✳</span> Logo enabled · Error correction {settings.correction}</div>}
      <DownloadBar qr={qrInstance} settings={settings} disabled={Boolean(validationError)} />
    </div>
    <div className="privacy-note"><span>✳</span><p><b>Your work stays yours.</b> QR codes are made in your browser. Nothing is sent to a server.</p></div>
  </section>;
}

