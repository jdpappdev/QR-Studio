import type { RecentQr } from '../types/qr';
import { normalizeUrl } from '../lib/qr';

type Props = { recents: RecentQr[]; onRestore: (item: RecentQr) => void; onRemove: (id: string) => void; onSave: () => void };

export function RecentList({ recents, onRestore, onRemove, onSave }: Props) {
  return <section className="recent-panel" aria-label="Recent QR codes">
    <div className="recent-heading"><div><p className="eyebrow">YOUR LIBRARY</p><h2>Recently made</h2></div><button className="save-current" onClick={onSave}>＋ Save current</button></div>
    {recents.length === 0 ? <p className="empty-recents">Your saved QR codes will find a home here.</p> : <ul className="recent-list">{recents.map((item) => <li key={item.id}><button className="recent-restore" onClick={() => onRestore(item)} aria-label={`Restore ${normalizeUrl(item.settings.value)}`}><span className="recent-thumb" style={{ color: item.settings.foreground, background: item.settings.background }}>▦</span><span className="recent-info"><b>{item.settings.value || 'Untitled code'}</b><small>{new Date(item.savedAt).toLocaleDateString()} · {item.settings.dotType} dots</small></span><span className="restore-arrow">↗</span></button><button className="remove-recent" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.settings.value} from recents`}>×</button></li>)}</ul>}
    <p className="recent-footnote">Saved only in this browser <span>·</span> Up to 8 codes</p>
  </section>;
}
