import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdChip, EdEmptyState, EdIcon, EdStatusBadge, EdTextField } from 'editorial-ui';
import { flattenFollowUps, topics, type Objection, type Topic } from '../content';
import LessonSheet from '../components/LessonSheet';
import ObjectionSheet from '../components/ObjectionSheet';
import QuickAnswers from '../components/QuickAnswers';
import RadioChips from '../components/RadioChips';
import { glossary } from '../content/glossary';
import { useKept } from '../lib/kept';
import { lockedTopicIds } from '../lib/path';
import { useProgress } from '../lib/progress';
import { fold, wordsOf } from '../lib/searchText';

interface Entry {
  kind: 'Lesson' | 'Objection' | 'Glossary';
  topic: string;
  title: string;
  text: string;
  to: string;
  /** Where in the lessons it is. */
  at?: { topic: Topic; section: number; objection?: Objection };
}

const index: Entry[] = [
  ...glossary.map((g) => ({ kind: 'Glossary' as const, topic: 'Islamic terms', title: g.term, text: g.meaning, to: '/glossary' })),
  ...topics.flatMap((t) => [
  ...t.lesson.map((s, section) => ({
    kind: 'Lesson' as const,
    topic: t.title,
    title: s.heading,
    text: [...s.body, ...(s.argument ?? []), ...(s.references ?? [])].join(' '),
    to: `/topic/${t.id}`,
    at: { topic: t, section },
  })),
  ...t.objections.map((objection) => ({
    kind: 'Objection' as const,
    topic: t.title,
    title: objection.objection,
    text: [objection.response, ...objection.keyPoints, ...(objection.references ?? []), ...flattenFollowUps(objection.followUps).flatMap((f) => [f.reply, f.answer])].join(' '),
    to: `/topic/${t.id}/objections`,
    at: { topic: t, section: -1, objection },
  })),
  ]),
];

const SUGGESTIONS = ['resurrection', 'Trinity', 'Bukhari 4987', 'Quran 4:157', 'hallucination', 'problem of evil'];
// Status red/amber/green mean confidence in this app, so result kinds use the neutral tones.
const TONE = { Lesson: 'brand', Objection: 'neutral', Glossary: 'info' } as const;

/** What each entry is searched by, worked out on the first search. */
let hay: string[] | null = null;

/** Wraps each searched word in <mark>. */
function Highlight({ text, words }: { text: string; words: string[] }) {
  if (!words.length) return <>{text}</>;
  const parts: ReactNode[] = [];
  let from = 0;
  for (const m of fold(text).matchAll(new RegExp(words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'))) {
    const to = m.index + m[0].length;
    parts.push(text.slice(from, m.index), <mark key={m.index}>{text.slice(m.index, to)}</mark>);
    from = to;
  }
  return <>{parts}{text.slice(from)}</>;
}

function snippet(text: string, word: string): string {
  const i = fold(text).indexOf(word);
  if (i < 0) return text.slice(0, 140) + (text.length > 140 ? '…' : '');
  const start = Math.max(0, i - 60);
  return (start > 0 ? '…' : '') + text.slice(start, i + 100) + (i + 100 < text.length ? '…' : '');
}

/** Finds lessons and objections containing every word typed (also matches references, e.g. "Bukhari 4987"). */
export default function Search() {
  // Both are kept, so that going back from a result returns to the rest of them.
  const [q, setQ] = useKept('query', () => '');
  // 'said': in-the-moment help that shows the closest answer; 'all': a plain search of everything.
  const [mode, setMode] = useKept<'said' | 'all'>('mode', () => 'said');
  const words = wordsOf(q);
  // The page of a lesson further along the path is still locked. What it says is not: it opens here instead.
  const p = useProgress();
  const locked = useMemo(() => lockedTopicIds(p), [p]);
  const [open, setOpen] = useState<Entry['at']>();
  const results = useMemo(() => {
    if (!words.length) return [];
    hay ??= index.map((e) => fold(`${e.title} ${e.text}`));
    return index.filter((_, i) => words.every((w) => hay![i].includes(w)));
  }, [q]);

  return (
    <>
      <h1>Search</h1>
      <div className="search-modes">
        <RadioChips
          label="Search mode"
          value={mode}
          onChange={setMode}
          options={[{ id: 'said', label: 'They just said…' }, { id: 'all', label: 'Everything' }]}
        />
      </div>
      <div className="search-field">
        <EdTextField
          label="Search"
          visuallyHidden
          type="search"
          autoFocus={!q}
          fullWidth
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={mode === 'said' ? 'Type roughly what they said…' : 'Lessons, objections, references…'}
          prefix={<EdIcon name="Search" size="sm" />}
        />
      </div>
      {mode === 'said' ? <QuickAnswers q={q} onPick={setQ} /> : (
        <>
      {!words.length && (
        <div className="filters" aria-label="Try searching for">
          <span className="muted">Try</span>
          {SUGGESTIONS.map((t) => <EdChip key={t} kind="toggle" onClick={() => setQ(t)}>{t}</EdChip>)}
        </div>
      )}
      {words.length > 0 && (
        <p className="deck-count">{results.length} result{results.length === 1 ? '' : 's'}{results.length > 40 ? ' · showing 40' : ''}</p>
      )}
      {words.length > 0 && results.length === 0 && (
        <section className="card">
          <EdEmptyState icon={<EdIcon name="SearchX" size="xl" />} title="No matches" body="Every word must appear. Try fewer words, or a reference like “John 14:6.”" />
        </section>
      )}
      {results.length > 0 && (
        <div className="list">
          {results.slice(0, 40).map((r, i) => {
            const row = (
              <span className="list-row-body">
                <span className="search-kind"><EdStatusBadge tone={TONE[r.kind]}>{r.kind}</EdStatusBadge><span className="mono muted">{r.topic}</span></span>
                <span className="list-row-title"><Highlight text={r.title} words={words} /></span>
                <span className="list-row-summary"><Highlight text={snippet(r.text, words[0])} words={words} /></span>
              </span>
            );
            return r.at && locked.has(r.at.topic.id)
              ? <button key={i} type="button" className="list-row search-row" onClick={() => setOpen(r.at)}>{row}</button>
              : <Link key={i} to={r.to} className="list-row search-row">{row}</Link>;
          })}
        </div>
      )}
      {open && (open.objection
        ? <ObjectionSheet objection={open.objection} topic={open.topic} onClose={() => setOpen(undefined)} />
        : <LessonSheet topic={open.topic} section={open.section} onClose={() => setOpen(undefined)} />)}
        </>
      )}
    </>
  );
}
