import { useId } from 'react';
import { AWARDS, nearestAward } from '../lib/awards';
import { useKept } from '../lib/kept';
import { useProgress } from '../lib/progress';
import AwardSeal from './AwardSeal';

/** Every award as its seal. Tapping one says what it is for, or how far the learner has got toward it. */
export default function Awards() {
  const p = useProgress();
  const words = useId();
  const [picked, setPicked] = useKept<string | null>('award', () => null);
  const id = picked ?? nearestAward(p).id;
  const has = (award: string) => Boolean(p.awards?.[award]);
  const { title, earned, task, of, at } = AWARDS.find((a) => a.id === id)!;
  return (
    <section>
      <div className="section-head">
        <h2>Awards</h2>
        <span className="mono muted">{AWARDS.filter((a) => has(a.id)).length} of {AWARDS.length}</span>
      </div>
      <div className="awards">
        {AWARDS.map((a) => (
          <button key={a.id} type="button" aria-pressed={a.id === id} aria-controls={words} aria-label={`${a.title}${has(a.id) ? ', earned' : ''}`} onClick={() => setPicked(a.id)}>
            <AwardSeal id={a.id} on={has(a.id)} />
          </button>
        ))}
      </div>
      <p id={words} className="award-words" aria-live="polite">
        <span key={id}><strong>{title}</strong> {has(id) ? earned : of > 1 ? `${task}: ${Math.min(at(p), of)} of ${of}` : task}{!has(id) && '.'}</span>
      </p>
    </section>
  );
}
