import { Link } from 'react-router-dom';
import { EdIcon, type EdIconName } from 'editorial-ui';
import type { Ground } from './Cards';

/** A small tile that opens one thing. Its icon has the color of the cards it is played on, or a quiet one where it is only read. One that is `shut` opens nothing yet, and its note says when it will. */
export default function Tile({ to, icon, on, note, shut = false, children }: { to: string; icon: EdIconName; on?: Ground; note?: string; shut?: boolean; children: string }) {
  const inside = (
    <>
      <span className={`tile-icon ${on && !shut ? `on-${on}` : 'plain'}`} aria-hidden><EdIcon name={shut ? 'Lock' : icon} size="md" /></span>
      <span>{children}{note && <small>{note}</small>}</span>
    </>
  );
  return shut ? <div className="tile shut">{inside}</div> : <Link to={to} className="tile">{inside}</Link>;
}
