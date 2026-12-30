import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdChip, EdEmptyState, EdIcon, EdIconButton, EdTextField } from 'editorial-ui';
import { topics, type Objection, type Topic } from '../content';
import ObjectionSheet from '../components/ObjectionSheet';
import { localDate, progress, useProgress } from '../lib/progress';
import { quickAnswers } from '../lib/quickAnswer';
import { holdUpdate } from '../lib/update';

const BY_ID = new Map(topics.flatMap((topic) => topic.objections.map((objection) => [objection.id, { objection, topic }] as const)));
const clip = (s: string) => (s.length > 48 ? `${s.slice(0, 48).replace(/\s+\S*$/, '')}…` : s);

const blank = () => ({ open: false, who: '', date: localDate(Date.now()), notes: '', next: '', said: '', tagged: [] as string[] });
type Draft = ReturnType<typeof blank>;
const isEmpty = (d: Draft) => !d.who.trim() && !d.notes.trim() && !d.next.trim() && !d.tagged.length;
/** What has been typed but not saved, so that a tap on another page does not lose it. */
let unsaved = blank();

/** A private log of real conversations: who, what came up, how it went, and what to do next. */
export default function Journal() {
  const p = useProgress();
  const entries = p.conversations;
  const [draft, setDraft] = useState(() => (isEmpty(unsaved) ? blank() : unsaved));
  useEffect(() => {
    unsaved = draft;
    holdUpdate('conversation', !isEmpty(draft));
  }, [draft]);
  const edit = (part: Partial<Draft>) => setDraft((d) => ({ ...d, ...part }));
  const { open, who, date, notes, next, said, tagged } = draft;
  const empty = isEmpty(draft);
  const [reading, setReading] = useState<{ objection: Objection; topic: Topic } | null>(null);
  // Several lines of one objection may match: it is offered once.
  const matches = useMemo(
    () => quickAnswers(said, 12).filter((m, i, all) => !tagged.includes(m.objectionId) && all.findIndex((x) => x.objectionId === m.objectionId) === i).slice(0, 4),
    [said, tagged],
  );
  const showForm = open || entries.length === 0;

  const save = () => {
    progress.addConversation({ date: date || localDate(Date.now()), who: who.trim(), notes: notes.trim(), next: next.trim(), objectionIds: tagged });
    setDraft(blank());
  };

  return (
    <>
      <Link to="/progress" className="back">← Progress</Link>
      <div className="page-head">
        <h1>Conversations</h1>
        {!showForm && (
          <EdButton variant="primary" leadingIcon={<EdIcon name="Plus" size="sm" />} onClick={() => edit({ open: true })}>Log a conversation</EdButton>
        )}
      </div>
      <p className="muted">
        After a real conversation, note who it was with and what came up. Objections you tag become due for review, so the
        next practice session works on what you actually faced. Entries stay on this device and in your progress backup.
      </p>

      {showForm && (
        <section className="card journal-form" aria-label="Log a conversation">
          <div className="journal-two">
            <EdTextField label="Who with" fullWidth value={who} onChange={(e) => edit({ who: e.target.value })} placeholder="A first name or initials is enough" />
            <EdTextField label="When" type="date" fullWidth value={date} max={localDate(Date.now())} onChange={(e) => edit({ date: e.target.value })} />
          </div>
          <div>
            <EdTextField
              label="What came up"
              hint="Type roughly what they said, then tap the closest objection to tag it."
              fullWidth
              value={said}
              onChange={(e) => edit({ said: e.target.value })}
              placeholder="e.g. the Bible has been changed"
            />
            {matches.length > 0 && (
              <div className="journal-matches">
                {matches.map((m) => (
                  <button
                    key={m.objectionId}
                    type="button"
                    onClick={() => edit({ tagged: [...tagged, m.objectionId], said: '' })}
                  >
                    <span>“{BY_ID.get(m.objectionId)?.objection.objection ?? m.line}”</span>
                    <span className="list-row-meta">{m.topicTitle}</span>
                  </button>
                ))}
              </div>
            )}
            {tagged.length > 0 && (
              <div className="format-toggle journal-tags" aria-label="Tagged objections">
                {tagged.map((id) => (
                  <EdChip key={id} kind="input" onRemove={() => edit({ tagged: tagged.filter((x) => x !== id) })} removeLabel="Remove">
                    {clip(BY_ID.get(id)?.objection.objection ?? id)}
                  </EdChip>
                ))}
              </div>
            )}
          </div>
          <EdTextField label="Notes" hint="How it went, and what you would say differently." multiline minRows={3} fullWidth value={notes} onChange={(e) => edit({ notes: e.target.value })} />
          <EdTextField label="Next step" fullWidth value={next} onChange={(e) => edit({ next: e.target.value })} placeholder="Something to send, ask, or pray for" />
          <div className="row end">
            {entries.length > 0 && <EdButton variant="ghost" onClick={() => edit({ open: false })}>Cancel</EdButton>}
            <EdButton variant="primary" disabled={empty} onClick={save}>Save conversation</EdButton>
          </div>
        </section>
      )}

      {entries.length === 0 ? (
        <EdEmptyState compact icon={<EdIcon name="NotebookPen" size="lg" />} title="No conversations logged yet" body="Your first entry will appear here." />
      ) : (
        entries.map((c) => (
          <article key={c.id} className="card journal-entry">
            <div className="journal-head">
              <div>
                <span className="eyebrow">{new Date(`${c.date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <h2>{c.who || 'A conversation'}</h2>
              </div>
              <EdIconButton
                aria-label="Delete this entry"
                icon={<EdIcon name="Trash2" size="sm" />}
                onClick={() => confirm('Delete this entry?') && progress.removeConversation(c.id)}
              />
            </div>
            {c.objectionIds.length > 0 && (
              <>
                <span className="eyebrow">What came up</span>
                <ul>
                  {c.objectionIds.map((id) => {
                    const o = BY_ID.get(id);
                    return o ? (
                      <li key={id}>
                        <button type="button" className="link-btn" onClick={() => setReading(o)}>“{o.objection.objection}”</button> <span className="muted">· {o.topic.title}</span>
                      </li>
                    ) : null;
                  })}
                </ul>
              </>
            )}
            {c.notes && <p>{c.notes}</p>}
            {c.next && <p><strong>Next step:</strong> {c.next}</p>}
            {c.objectionIds.length > 0 && (
              <div className="row end">
                <EdButton asChild variant="secondary" size="sm">
                  <Link to={`/practice?ids=${c.objectionIds.join(',')}`}>Practice these <EdIcon name="ArrowRight" size="xs" /></Link>
                </EdButton>
              </div>
            )}
          </article>
        ))
      )}
      {reading && <ObjectionSheet {...reading} onClose={() => setReading(null)} />}
    </>
  );
}
