import { PRESETS } from '../lib/presets';
import type { QrSettings } from '../types/qr';

type Props = { settings: QrSettings; onChange: (patch: Partial<QrSettings>) => void; onLogo: (file: File | null) => void };

const dotShapes = [
  { value: 'square', label: 'Square', icon: '▦' },
  { value: 'rounded', label: 'Rounded', icon: '▧' },
  { value: 'dots', label: 'Dots', icon: '⠿' },
  { value: 'classy', label: 'Classy', icon: '▨' },
] as const;

export function StylePanel({ settings, onChange, onLogo }: Props) {
  return <section className="editor-panel" aria-label="QR code settings">
    <div className="panel-heading"><div><p className="eyebrow">MAKE IT YOURS</p><h2>Design your code</h2></div><span className="step-mark">02</span></div>
    <div className="design-section">
      <div className="section-title"><span>01</span><h3>Start with a look</h3></div>
      <div className="preset-grid" role="group" aria-label="Ready-made styles">
        {PRESETS.map((preset) => <button className={`preset-card ${settings.foreground === preset.settings.foreground && settings.background === preset.settings.background && settings.dotType === preset.settings.dotType ? 'selected' : ''}`} key={preset.id} onClick={() => onChange(preset.settings)} aria-label={`Use ${preset.name} preset`} aria-pressed={settings.foreground === preset.settings.foreground && settings.background === preset.settings.background && settings.dotType === preset.settings.dotType}>
          <span className="preset-art" style={{ background: preset.settings.background, color: preset.settings.foreground }} aria-hidden="true"><span className={`mini-qr ${preset.settings.dotType === 'dots' ? 'mini-dots' : ''}`}>▦</span><i style={{ background: preset.settings.foreground }} /></span>
          <span className="preset-name">{preset.name}</span><span className="preset-note">{preset.note}</span>
        </button>)}
      </div>
    </div>

    <div className="design-section">
      <div className="section-title"><span>02</span><h3>Shape &amp; color</h3></div>
      <label className="control-label">Dots</label>
      <div className="shape-picker" role="group" aria-label="Dot shape">
        {dotShapes.map((shape) => <button key={shape.value} className={`shape-option ${settings.dotType === shape.value ? 'active' : ''}`} onClick={() => onChange({ dotType: shape.value })} aria-label={`${shape.label} dot shape`} aria-pressed={settings.dotType === shape.value}><span>{shape.icon}</span><small>{shape.label}</small></button>)}
      </div>
      <div className="two-controls">
        <label className="select-control">Corner frames
          <select value={settings.cornerSquareType} onChange={(e) => onChange({ cornerSquareType: e.target.value as QrSettings['cornerSquareType'] })} aria-label="Corner frame shape">
            <option value="square">Square</option><option value="extra-rounded">Soft</option><option value="dot">Round</option><option value="classy">Classy</option>
          </select>
        </label>
        <label className="select-control">Corner centers
          <select value={settings.cornerDotType} onChange={(e) => onChange({ cornerDotType: e.target.value as QrSettings['cornerDotType'] })} aria-label="Corner center shape">
            <option value="dot">Round</option><option value="square">Square</option><option value="extra-rounded">Soft</option><option value="classy">Classy</option>
          </select>
        </label>
      </div>
      <div className="color-row">
        <ColorControl id="foreground" label="Foreground" value={settings.foreground} onChange={(foreground) => onChange({ foreground })} />
        <ColorControl id="background" label="Background" value={settings.background} onChange={(background) => onChange({ background })} />
      </div>
      <label className="toggle-row"><span className="toggle-copy"><b>Two-color gradient</b><small>Add a little dimension</small></span><input type="checkbox" checked={settings.useGradient} onChange={(e) => onChange({ useGradient: e.target.checked })} aria-label="Use two-color gradient" /><span className="toggle-switch" aria-hidden="true" /></label>
      {settings.useGradient && <ColorControl id="gradient" label="Gradient finish" value={settings.gradientEnd} onChange={(gradientEnd) => onChange({ gradientEnd })} />}
    </div>

    <div className="design-section logo-section">
      <div className="section-title"><span>03</span><h3>Add your mark</h3><span className="optional">OPTIONAL</span></div>
      <label className="logo-upload" htmlFor="logo-upload"><span className="upload-icon">＋</span><span><b>{settings.logoDataUrl ? 'Change logo' : 'Upload a logo'}</b><small>PNG, JPG or WebP · up to 10 MB</small></span><span className="upload-arrow">↗</span></label>
      <input className="visually-hidden" id="logo-upload" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => { onLogo(e.target.files?.[0] ?? null); e.currentTarget.value = ''; }} />
      {settings.logoDataUrl && <div className="logo-adjust"><label htmlFor="logo-size">Logo size <span>{Math.round(settings.logoSize * 100)}%</span></label><input id="logo-size" type="range" min="0.18" max="0.38" step="0.01" value={settings.logoSize} onChange={(e) => onChange({ logoSize: Number(e.target.value) })} /><button className="text-button" onClick={() => onLogo(null)}>Remove logo</button></div>}
    </div>

    <div className="design-section correction-section">
      <div className="correction-heading"><div><h3>Error correction</h3><p>Higher levels help if your code gets smudged or covered.</p></div>{settings.logoDataUrl && <span className="auto-badge">LOGO · {settings.correction}</span>}</div>
      <div className="segmented" role="group" aria-label="Error correction level">
        {(['L', 'M', 'Q', 'H'] as const).map((level) => <button key={level} className={settings.correction === level ? 'active' : ''} onClick={() => onChange({ correction: level })} aria-pressed={settings.correction === level}>{level}</button>)}
      </div>
    </div>
  </section>;
}

function ColorControl({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (value: string) => void }) {
  return <label className="color-control" htmlFor={`color-${id}`}><span>{label}</span><span className="color-value"><i style={{ background: value }} /><code>{value.toUpperCase()}</code><input id={`color-${id}`} type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`${label} color`} /></span></label>;
}
