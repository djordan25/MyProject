import { buzz } from '../lib/haptics';
import AwardSeal from './AwardSeal';
import Seal from './Seal';

/** Short lines that fly out from under the seal as it lands. */
const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * What finishing something looks like: the cards that were played come together in a pile, and a seal is pressed onto it.
 * On a round's last card it waits until that card is the one on the screen (see “Finale” in styles.css).
 */
export default function Finale({ seal }: { seal?: 'topic' | 'track' }) {
  return (
    <div className="finale" aria-hidden>
      <i /><i /><i /><i />
      <svg viewBox="0 0 120 120">{RAYS.map((a) => <path key={a} d="M60 24V12" transform={`rotate(${a} 60 60)`} />)}</svg>
      <span onAnimationStart={() => buzz('success')}>{seal ? <Seal tone={seal} size={74} /> : <AwardSeal id="done" on />}</span>
    </div>
  );
}
