import { AWARDS } from '../lib/awards';
import { useProgress } from '../lib/progress';
import AwardSeal from './AwardSeal';

/** Every award, with how far the learner has got toward those not yet earned. */
export default function Awards() {
  const p = useProgress();
  const earned = AWARDS.filter((a) => p.awards?.[a.id]);
  return (
    <section>
      <div className="progress-head">
        <h2>Awards</h2>
        <span className="mono muted">{earned.length} of {AWARDS.length}</span>
      </div>
      <p className="muted">Each one marks something you can do, not time spent.</p>
      <ul className="awards">
        {AWARDS.map((a) => {
          const on = Boolean(p.awards?.[a.id]);
          return (
            <li key={a.id}>
              <AwardSeal id={a.id} on={on} />
              <strong>{a.title}</strong>
              <small className="muted">{on ? a.earned : a.of > 1 ? `${a.task}: ${Math.min(a.at(p), a.of)} of ${a.of}` : a.task}</small>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
