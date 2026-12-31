import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdChip, EdEmptyState, EdIcon, EdIconButton } from 'editorial-ui';
import ConfidenceBadge from '../components/ConfidenceBadge';
import { usePassages } from '../components/cardParts';
import { useOpenPassage } from '../components/PassagePopup';
import RadioChips from '../components/RadioChips';
import { MEMORY_SETS, SET_FOR, type ShelfId } from '../content/memorize';
import { dueVerses } from '../lib/due';
import { isGone, memoryOf, memoryTitle, SHELVES, shelfOf } from '../lib/memory';
import { useAudience } from '../lib/profile';
import { daysTo, inDays, isDue, progress, useProgress } from '../lib/progress';
import { verseId } from '../lib/verses';

const clip = (s: string) => (s.length > 90 ? `${s.slice(0, 90).replace(/\s+\S*$/, '').replace(/[\s,;:—–]+$/, '')}…` : s);

/** Whose words they are, and how to add others. */
const ABOUT: Record<ShelfId, string> = {
  bible: 'Tap to add or remove. The words are the Berean Standard Bible’s. For any other passage, open it in a lesson and tap Memorize.',
  quran: 'In Marmaduke Pickthall’s translation of 1930. To quote a friend’s own book accurately is to take that friend seriously. For any other passage, open it in a lesson and tap Memorize.',
  hadith: 'English translations of the hadith are under copyright, so the words here are our own summaries. Learn the number and what it reports, then look up the hadith together. For any other, open it in a lesson and tap Memorize.',
  book: 'Short quotations, word for word as the lessons give them. Read the lesson too, so that you know what comes before and after.',
};

/** What the learner is memorizing: practice it, manage the list, and add to it. */
export default function Memorize() {
  const p = useProgress();
  const audience = useAudience();
  const all = usePassages();
  const open = useOpenPassage();
  const [shelf, setShelf] = useState<ShelfId>('bible');

  const saved = p.verses;
  const here = saved.filter((r) => !isGone(r, all ?? undefined));
  const top = useRef<HTMLHeadingElement>(null);
  const remove = (ref: string, row: Element) => {
    // The keyboard goes on to the next one, since this one's button goes with it.
    const next = (row.nextElementSibling ?? row.previousElementSibling)?.querySelector('button') ?? top.current;
    next?.focus({ preventScroll: true });
    progress.toggleVerse(ref);
  };
  const due = dueVerses(p);
  const when = (ref: string) => {
    if (!here.includes(ref)) return 'no longer in the app';
    const id = verseId(ref);
    if (!p.drills[id]) return 'new';
    if (isDue(p, id)) return 'due now';
    return `review ${inDays(daysTo(p.review[id]?.due ?? 0))}`;
  };
  const mine = SHELVES.map((s) => ({ ...s, refs: saved.filter((r) => shelfOf(r) === s.id) })).filter((s) => s.refs.length);
  const first = audience && SET_FOR[audience];
  const sets = MEMORY_SETS.filter((s) => s.shelf === shelf).sort((a, b) => Number(b.title === first) - Number(a.title === first));

  return (
    <>
      <Link to="/play" className="back">← Practice</Link>
      <h1 ref={top} tabIndex={-1}>Memorize</h1>
      <p className="muted">
        An answer lands better when you can quote the passage and say where it is. Here a passage loses a few words at a time until you
        can say it without them. Whatever you miss comes back until you have it, and then again some days later, when it does the most good.
      </p>

      {saved.length === 0 ? (
        <section className="card">
          <EdEmptyState
            icon={<EdIcon name="Bookmark" size="xl" />}
            title="Nothing saved yet"
            body="Pick something below, or tap Memorize on any passage you open in a lesson."
          />
        </section>
      ) : (
        <>
          <div className="row">
            {due.length > 0 && <EdButton asChild variant="primary"><Link to="/verses/practice?due=1">Practice {due.length} due</Link></EdButton>}
            {due.length < here.length && <EdButton asChild variant={due.length ? 'secondary' : 'primary'}><Link to="/verses/practice">Practice {due.length ? 'from all' : 'all'} {here.length}</Link></EdButton>}
          </div>
          {mine.map(({ id, label, refs }) => (
            <section key={id} aria-label={label}>
              {mine.length > 1 && <h2 className="eyebrow">{label}</h2>}
              <div className="list">
                {refs.map((ref) => {
                  const text = (memoryOf(ref, all ?? {}))?.text;
                  return (
                    <div key={ref} className="list-row verse-row">
                      <Link to={`/verses/practice?ref=${encodeURIComponent(ref)}`} className="list-row-body verse-open">
                        <span className="list-row-title">{memoryTitle(ref)}</span>
                        {text && <span className="list-row-summary">{clip(text)}</span>}
                        <span className="list-row-meta"><span>{when(ref)}</span></span>
                      </Link>
                      <ConfidenceBadge level={p.confidence[verseId(ref)]} />
                      <EdIconButton aria-label={`Remove ${memoryTitle(ref)}`} icon={<EdIcon name="X" size="sm" />} onClick={(e) => remove(ref, e.currentTarget.closest('.verse-row')!)} />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </>
      )}

      <section className="track-section">
        <h2 className="section-title">Add something to learn</h2>
        <RadioChips label="From" value={shelf} onChange={setShelf} options={SHELVES} />
        <p className="muted">{ABOUT[shelf]}</p>
        {sets.map((set) => (
          <div key={set.title} className="starter-set">
            <h3 className="eyebrow">{set.title}</h3>
            {shelf === 'bible' ? (
              <div className="format-toggle">
                {set.items.map(({ ref }) => (
                  <EdChip key={ref} kind="toggle" selected={saved.includes(ref)} onSelectedChange={() => progress.toggleVerse(ref)}>{ref}</EdChip>
                ))}
              </div>
            ) : (
              <div className="list">
                {set.items.map(({ ref, about }) => {
                  const on = saved.includes(ref);
                  return (
                    <div key={ref} className="list-row plain">
                      <button type="button" className="list-row-body verse-open" onClick={(e) => open(ref, e.currentTarget)}>
                        <span className="list-row-title">{memoryTitle(ref)}</span>
                        <span className="list-row-summary">{shelf === 'book' ? `“${clip(about!)}”` : about}</span>
                      </button>
                      <EdIconButton
                        aria-label={`Memorize ${memoryTitle(ref)}`} aria-pressed={on} variant={on ? 'filled' : 'bordered'}
                        icon={<EdIcon name={on ? 'BookmarkCheck' : 'Plus'} size="md" />} onClick={() => progress.toggleVerse(ref)}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </section>
    </>
  );
}
