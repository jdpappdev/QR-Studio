import { useEffect, useMemo, useState } from 'react';
import { PreviewCard } from './components/PreviewCard';
import { RecentList } from './components/RecentList';
import { StylePanel } from './components/StylePanel';
import { UrlField } from './components/UrlField';
import { useQrSettings } from './hooks/useQrSettings';
import { useRecentQrs } from './hooks/useRecentQrs';
import { useTheme } from './hooks/useTheme';
import { resizeLogo, validateUrl } from './lib/qr';
import type { RecentQr } from './types/qr';

const MOBILE_LAYOUT_QUERY = '(max-width: 900px)';

export default function App() {
  const { settings, update, replace } = useQrSettings();
  const { recents, save, remove } = useRecentQrs();
  const { choice, setChoice, dark } = useTheme();
  const [notice, setNotice] = useState('');
  const [mobileLayout, setMobileLayout] = useState(() => window.matchMedia(MOBILE_LAYOUT_QUERY).matches);
  const error = useMemo(() => settings.value.length ? validateUrl(settings.value) : null, [settings.value]);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_LAYOUT_QUERY);
    const syncLayout = () => setMobileLayout(media.matches);
    media.addEventListener('change', syncLayout);
    return () => media.removeEventListener('change', syncLayout);
  }, []);

  async function onLogo(file: File | null) {
    if (!file) { update({ logoDataUrl: null }); return; }
    if (file.size > 10 * 1024 * 1024) { setNotice('That image is over 10 MB. Choose a smaller file.'); return; }
    try {
      const logoDataUrl = await resizeLogo(file);
      update({ logoDataUrl, correction: 'H' });
      setNotice('Logo added · error correction set to H.');
    } catch { setNotice('That image could not be opened. Try a PNG, JPG, or WebP.'); }
  }

  function saveCurrent() {
    if (validateUrl(settings.value)) { setNotice('Add a valid URL before saving this QR code.'); return; }
    save(settings);
    setNotice('Saved to your recent QR codes.');
  }

  function restore(item: RecentQr) {
    replace(item.settings);
    setNotice('QR code configuration restored.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const preview = <PreviewCard key="preview" settings={settings} />;
  const controls = <div className="controls-column" key="controls">
    <section className="destination-card"><div className="panel-heading"><div><p className="eyebrow">FIRST, WHERE TO?</p><h2>Set your destination</h2></div><span className="step-mark">01</span></div><UrlField value={settings.value} error={error} onChange={(value) => update({ value })} /></section>
    <StylePanel settings={settings} onChange={update} onLogo={(file) => void onLogo(file)} />
  </div>;
  const workspaceItems = mobileLayout ? [preview, controls] : [controls, preview];

  return <main className="app-shell">
    <header className="topbar">
      <a href="#top" className="brand" id="top" aria-label="QR Studio home"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /><i /></span><span>qr<span className="brand-light">studio</span><sup>®</sup></span></a>
      <nav className="top-actions" aria-label="App settings"><span className="private-label"><i /> 100% in your browser</span><label className="theme-select-label" htmlFor="theme-choice">Theme</label><select id="theme-choice" value={choice} onChange={(e) => setChoice(e.target.value as typeof choice)} aria-label="Color theme"><option value="system">◐ System</option><option value="light">☼ Light</option><option value="dark">☾ Dark</option></select><span className="theme-indicator" aria-hidden="true">{dark ? '☾' : '☼'}</span></nav>
    </header>
    <section className="intro"><div className="intro-copy"><p className="eyebrow"><span>THE LITTLE TOOL WITH A BIG REACH</span><i /></p><h1>Make it yours.<br /><em>Make it scan.</em></h1><p className="intro-description">A QR code that feels like you. Made in a moment, right here in your browser.</p></div><div className="intro-index"><span>01 — 03</span><i /><span>DESIGN / GENERATE / GO</span></div></section>
    <div className="workspace">{workspaceItems}</div>
    <RecentList recents={recents} onRestore={restore} onRemove={remove} onSave={saveCurrent} />
    <footer className="footer"><span>QR STUDIO <i>©</i> 2026</span><span>MADE WITH CARE, KEPT PRIVATE</span><a href="#top">BACK TO TOP ↑</a></footer>
    <div className={`toast ${notice ? 'visible' : ''}`} role="status" aria-live="polite">{notice}</div>
  </main>;
}
