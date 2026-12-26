import { Link } from 'react-router-dom';
import { EdIcon, type EdIconName } from 'editorial-ui';
import type { Ground } from './Cards';

/** A small tile that opens one thing. Its icon has the color of the cards it is played on, or a quiet one where it is only read. */
export default function Tile({ to, icon, on, note, children }: { to: string; icon: EdIconName; on?: Ground; note?: string; children: string }) {
  return (
    <Link to={to} className="tile">
      <span className={`tile-icon ${on ? `on-${on}` : 'plain'}`} aria-hidden><EdIcon name={icon} size="md" /></span>
      <span>{children}{note && <small>{note}</small>}</span>
    </Link>
  );
}
