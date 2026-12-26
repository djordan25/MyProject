import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdChip, EdEmptyState, EdIcon, EdIconButton } from 'editorial-ui';
import { loadPassages, type Passage } from '../lib/passages';
import { isDue, progress, useProgress } from '../lib/progress';
import { STARTER_SETS, verseId, verseText } from '../lib/verses';
import ConfidenceBadge from '../components/ConfidenceBadge';

const DAY = 24 * 60 * 60 * 1000;
const clip = (s: string) => (s.length > 90 ? `${s.slice(0, 90).replace(/\s+\S*$/, '')}…` : s);

/** The learner's memory verses: practice them, manage the list, and add from starter sets. */
export default function Verses() {
  const p = useProgress();
  const [texts, setTexts] = useState<Record<string, Passage>>({});
  useEffect(() => {
    loadPassages().then(setTexts).catch(() => undefined);
  }, []);

  const saved = p.verses;
  const due = saved.filter((r) => isDue(p, verseId(r)));
  const when = (ref: string) => {
    const id = verseId(ref);
    if (!p.drills[id]) return 'new';
    if (isDue(p, id)) return 'due now';
    return `review in ${Math.max(1, Math.ceil(((p.review[id]?.due ?? 0) - Date.now()) / DAY))}d`;
  };

  return (
    <>
      <Link to="/play" className="back">← Practice</Link>
      <h1>Memory verses</h1>
      <p className="muted">
        An answer lands better when you can quote the verse. Save passages here, then recall them with less and less help.
        They come back for review the same way objections do, and one due verse joins today’s cards.
      </p>

      {saved.length === 0 ? (
        <section className="card">
          <EdEmptyState
            icon={<EdIcon name="Bookmark" size="xl" />}
            title="No verses saved yet"
            body="Pick a few starter verses below, or tap Memorize on any Bible passage you open in a lesson."
          />
        </section>
      ) : (
        <>
          <div className="row">
            {due.length > 0 && <EdButton asChild variant="primary"><Link to="/verses/practice?due=1">Practice {due.length} due</Link></EdButton>}
            {due.length < saved.length && <EdButton asChild variant={due.length ? 'secondary' : 'primary'}><Link to="/verses/practice">Practice all {saved.length}</Link></EdButton>}
          </div>
          <div className="list">
            {saved.map((ref) => (
              <div key={ref} className="list-row verse-row">
                <Link to={`/verses/practice?ref=${encodeURIComponent(ref)}`} className="list-row-body verse-open" aria-label={`Practice ${ref}`}>
                  <span className="list-row-title">{ref}</span>
                  {texts[ref] && <span className="list-row-summary">{clip(verseText(texts[ref]))}</span>}
                  <span className="list-row-meta"><span>{when(ref)}</span></span>
                </Link>
                <ConfidenceBadge level={p.confidence[verseId(ref)]} />
                <EdIconButton aria-label={`Remove ${ref}`} icon={<EdIcon name="X" size="sm" />} onClick={() => progress.toggleVerse(ref)} />
              </div>
            ))}
          </div>
        </>
      )}

      <section className="track-section">
        <h2 className="section-title">Starter verses</h2>
        <p className="muted">Tap to add or remove. Texts are from the Berean Standard Bible.</p>
        {STARTER_SETS.map((set) => (
          <div key={set.title} className="starter-set">
            <span className="eyebrow">{set.title}</span>
            <div className="format-toggle">
              {set.refs.map((r) => (
                <EdChip key={r} kind="toggle" selected={saved.includes(r)} onSelectedChange={() => progress.toggleVerse(r)}>{r}</EdChip>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
