type Props = { value: string; error: string | null; onChange: (value: string) => void };

export function UrlField({ value, error, onChange }: Props) {
  return <div className="field-block">
    <label htmlFor="destination">Your destination <span className="field-count">01 / 03</span></label>
    <div className={`url-input-wrap ${error ? 'has-error' : ''}`}>
      <span className="url-prefix" aria-hidden="true">↗</span>
      <input id="destination" type="url" inputMode="url" autoComplete="url" placeholder="yoursite.com" value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'url-error' : 'url-hint'} />
      <span className="url-scheme" aria-hidden="true">HTTPS</span>
    </div>
    {error ? <p className="field-error" id="url-error" role="alert">{error}</p> : <p className="field-hint" id="url-hint">We’ll add https:// for you.</p>}
  </div>;
}
