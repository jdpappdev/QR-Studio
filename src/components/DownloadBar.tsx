import QRCodeStyling from 'qr-code-styling';
import type { QrSettings } from '../types/qr';
import { normalizeUrl, qrOptions } from '../lib/qr';
import { useState } from 'react';

type Props = { qr: QRCodeStyling | null; settings: QrSettings; disabled: boolean };

export function DownloadBar({ qr, settings, disabled }: Props) {
  const [size, setSize] = useState(1024);
  const [message, setMessage] = useState('');
  async function download(extension: 'png' | 'svg' | 'jpeg') {
    if (!qr || disabled) return;
    try {
      const exportQr = extension === 'png'
        ? new QRCodeStyling(qrOptions(settings, normalizeUrl(settings.value), size))
        : qr;
      await exportQr.download({ name: 'qr-studio', extension });
      setMessage(`${extension.toUpperCase()} downloaded`);
    } catch { setMessage('Download could not be prepared. Try another format.'); }
  }
  async function copy() {
    if (!qr || disabled) return;
    try {
      if (!navigator.clipboard || typeof ClipboardItem === 'undefined') throw new Error('Clipboard images are unavailable in this browser.');
      const data = await qr.getRawData('png');
      if (!data) throw new Error('Could not create an image.');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': data })]);
      setMessage('QR image copied');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Clipboard copy failed.'); }
  }
  return <div className="download-area">
    <div className="download-controls"><label htmlFor="png-size">PNG size</label><select id="png-size" value={size} onChange={(e) => setSize(Number(e.target.value))}><option value="512">512 px</option><option value="1024">1024 px</option><option value="2048">2048 px</option></select>
      <button className="download-primary" disabled={disabled} onClick={() => void download('png')}><span>↓</span> Download PNG <span className="button-size">{size}</span></button>
    </div>
    <div className="secondary-downloads"><button disabled={disabled} onClick={() => void download('svg')}>SVG</button><span>·</span><button disabled={disabled} onClick={() => void download('jpeg')}>JPEG</button><span className="download-divider" /><button disabled={disabled} onClick={() => void copy()}><span>▢</span> Copy image</button></div>
    <p className="download-status" aria-live="polite">{message || 'Ready for screens, print, and everywhere in between.'}</p>
  </div>;
}
