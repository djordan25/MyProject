import { useMemo, useState, type ReactNode } from 'react';
import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { getTopic, trackForTopic, type Objection, type Topic } from '../content';
import AwardSeal from '../components/AwardSeal';
import Back from '../components/Back';
import ConfidenceBadge from '../components/ConfidenceBadge';
import Emblem from '../components/Emblem';
import LessonBody from '../components/LessonBody';
import LessonMeter from '../components/LessonMeter';
import ObjectionSheet from '../components/ObjectionSheet';
import RefList from '../components/RefList';
import RefText from '../components/RefText';
import Seal from '../components/Seal';
import StartCard from '../components/StartCard';
import { coverOf } from '../lib/feed';
import { settle } from '../lib/feedState';
import { buzz } from '../lib/haptics';
import { placeVisuals } from '../lib/lessonSteps';
import { isNative } from '../lib/native';
import { goLink, nextIn, nextTitle } from '../lib/nextUp';
import { stepLink, stepTitle, TEST_OUT, topicAccess, topicCleared, topicStarted, trackPath } from '../lib/path';
import { useAudience } from '../lib/profile';
import { objectionScore, overdueReviews, progress, SEAL_QUIZ, topicSealed, useProgress } from '../lib/progress';
import NotFound from './NotFound';

const percent = (n: number) => `${Math.round(100 * n)}%`;

/** A lesson: one page that says how far along it the learner is and what is left, and the pages its material is looked up on. */
export default function TopicPage() {
  const p = useProgress();
  const topic = getTopic(useParams().topicId);
  if (!topic) return <NotFound />;
  if (topicAccess(p, topic.id).state === 'locked') return <Locked topic={topic} />;
  const page = (title: string, body: ReactNode) => (
    <>
      <Back to={`/topic/${topic.id}`} />
      <p className="eyebrow">{topic.title}</p>
      <h1>{title}</h1>
      {body}
    </>
  );
  return (
    <Routes>
      <Route index element={<Overview topic={topic} />} />
      <Route path="text" element={page('The whole lesson', <Text topic={topic} />)} />
      <Route path="objections" element={page('Objections', <Objections topic={topic} />)} />
      <Route path="summary" element={page('Summary and notes', <Summary topic={topic} />)} />
      <Route path="quiz" element={<Navigate to={`/topic/${topic.id}`} replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

/** The page of the track a lesson is on. */
const trackLink = (topic: Topic) => `/track/${trackForTopic(topic.id)!.id}`;

function Locked({ topic }: { topic: Topic }) {
  const { blocker } = topicAccess(useProgress(), topic.id);
  return (
    <>
      <Back to={trackLink(topic)} />
      <h1 className="track-title"><Emblem topic={topic} size={64} /> {topic.title}</h1>
      <section className="card locked-card">
        <span className="lock-tile"><EdIcon name="Lock" size="md" aria-hidden /></span>
        <h2>This lesson is further along the path</h2>
        <p>
          Lessons open in order, so that each one builds on the last.
          {blocker ? <> Clear <strong>{stepTitle(blocker)}</strong> to move on.</> : null}
        </p>
        {blocker && (
          <div className="row center">
            <EdButton asChild variant="primary"><Link to={stepLink(blocker)}>Go to {blocker.kind === 'topic' ? 'that lesson' : 'the challenge'} <EdIcon name="ArrowRight" size="sm" aria-hidden /></Link></EdButton>
            {blocker.kind === 'topic' && (
              <EdButton asChild variant="secondary"><Link to={`/quiz?topic=${blocker.topic.id}`}>Test out of it</Link></EdButton>
            )}
          </div>
        )}
        <p className="muted">
          Already know the earlier material? Score {percent(TEST_OUT)} on a lesson’s quiz and it is cleared without the reading.
          Need an answer for a conversation today? <Link to="/search">Search</Link> is always open.
        </p>
      </section>
    </>
  );
}

/** One thing that clears the lesson: its number, or a tick once it is done, and the way to its material. */
const Step = ({ n, done, to, title, children }: { n: number; done: boolean; to: string; title: string; children: ReactNode }) => (
  <li>
    <Link to={to} className="list-row">
      <span className={`step-mark${done ? ' done' : ''}`}>{done ? <EdIcon name="Check" size="sm" aria-label="Done" /> : n}</span>
      <span className="list-row-body"><span className="list-row-title">{title}</span><span className="list-row-summary">{children}</span></span>
      <span aria-hidden className="muted">›</span>
    </Link>
  </li>
);
const Look = ({ to, title, children }: { to: string; title: string; children: ReactNode }) => (
  <Link to={to} className="list-row plain">
    <span className="list-row-body"><span className="list-row-title">{title}</span><span className="list-row-summary">{children}</span></span>
    <span aria-hidden className="muted">›</span>
  </Link>
);

/** Where the learner is in the lesson: one card that goes on with it, what clears it, and what can be looked up. */
function Overview({ topic }: { topic: Topic }) {
  const p = useProgress();
  const audience = useAudience();
  const track = trackForTopic(topic.id)!;
  const steps = trackPath(p, track).flat();
  const place = steps.findIndex((s) => s.kind === 'topic' && s.topic.id === topic.id) + 1;
  const cleared = topicCleared(p, topic);
  const started = topicStarted(p, topic);
  const next = cleared ? nextIn(track, p, audience) : null;
  const c = coverOf(p, topic);
  const best = p.quizBest[topic.id];
  const passed = (best ?? 0) >= SEAL_QUIZ;
  const base = `/topic/${topic.id}`;
  return (
    <>
      <Back to={trackLink(topic)} />
      <StartCard
        on={cleared ? 'finish' : 'idea'} label={topic.title} eyebrow={<>{track.title}<span className="flesson">Step {place} of {steps.length}{cleared && ' · cleared'}</span></>}
        to={!cleared ? `/learn/${topic.id}` : next ? goLink(next) : `/practice?topic=${topic.id}`} button={!cleared ? (started ? 'Continue the lesson' : 'Start the lesson') : next ? `Next: ${nextTitle(next)}` : 'Practice this lesson'}
      >
        <div className="start-head">
          <h1 className={topic.title.length > 28 ? 'long' : undefined}>{topic.title}</h1>
          <div className="fart"><Emblem topic={topic} size={64} /></div>
        </div>
        {started && !cleared ? <LessonMeter topic={topic} /> : <p className="flead">{topic.summary}</p>}
      </StartCard>
      {cleared && <SealStatus topic={topic} />}
      <div className="section-head"><h2>{cleared ? 'What cleared it' : 'What clears this lesson'}</h2></div>
      <ol className="list steps">
        <Step n={1} done={c.read} to={`${base}/text`} title="Read it">{c.read ? 'Every part read' : c.parts ? `${c.parts} of ${topic.lesson.length} parts read` : `${topic.lesson.length} parts`}</Step>
        <Step n={2} done={c.answered} to={`${base}/objections`} title="Answer its objections">{c.answered ? `All ${c.objections} answered` : c.objections ? `${c.objections} of ${topic.objections.length} answered` : `${topic.objections.length} to answer in your own words`}</Step>
        <Step n={3} done={passed} to={`/quiz?topic=${topic.id}`} title={passed ? 'Pass its quiz' : `Score ${percent(SEAL_QUIZ)} on its questions`}>{best !== undefined ? `Your best so far: ${percent(best)}` : c.asked ? `${percent(c.right / c.asked)} right in the cards so far` : 'Ten questions, different each time'}</Step>
      </ol>
      {!cleared && <p className="muted">Today’s cards and the button above take you through all three. Or do any of them here. Know it already? {percent(TEST_OUT)} on the quiz clears the lesson by itself.</p>}
      <div className="section-head"><h2>Go over it</h2></div>
      <div className="list">
        <Look to={`${base}/summary`} title="Summary and notes">The main points on one page, and room for your own</Look>
        <Look to={`/practice?topic=${topic.id}`} title="Practice the objections">As a conversation, with their comebacks</Look>
        <Look to={`/recall?topic=${topic.id}`} title="From memory">Fill the gaps with nothing to pick from</Look>
      </div>
    </>
  );
}

/** What a cleared lesson still needs for its seal, or how the seal is doing. */
function SealStatus({ topic }: { topic: Topic }) {
  const p = useProgress();
  const ids = topic.objections.map((o) => o.id);
  const overdue = overdueReviews(p, ids);
  if (topicSealed(p, topic.id, ids)) {
    return overdue.length ? (
      <p className="seal-done fading">
        <span className="seal-faded"><Seal size={24} /></span> Seal fading: {overdue.length} review{overdue.length === 1 ? ' is' : 's are'} overdue.{' '}
        <Link to={`/practice?ids=${overdue.join(',')}`}>Restore it</Link>
      </p>
    ) : <p className="seal-done"><Seal size={24} /> Sealed</p>;
  }
  const solid = ids.filter((id) => objectionScore(p, id) === 1).length;
  const toRead = !p.lessonsRead[topic.id];
  if (toRead && solid === ids.length) return <p className="seal-done muted">Read the rest of it to earn its seal.</p>;
  return <p className="seal-done muted">It earns its seal once {toRead ? 'you have read it all and ' : ''}every objection is Solid. {solid} of {ids.length} so far.</p>;
}

/** All of the lesson on one page, to read through or to look something up in. */
function Text({ topic }: { topic: Topic }) {
  const p = useProgress();
  const read = Boolean(p.lessonsRead[topic.id]);
  const visuals = useMemo(() => placeVisuals(topic), [topic]);
  const [finished, setFinished] = useState(false); // just now, on this page
  return (
    <>
      {topic.lesson.map((s, i) => (
        <section key={s.heading} className="card lesson">
          <h2>{s.heading}</h2>
          <LessonBody topic={topic} section={s} index={i} visuals={visuals} />
        </section>
      ))}
      {topic.furtherReading && (
        <section className="card">
          <h2>Further reading</h2>
          <ul>{topic.furtherReading.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>
      )}
      <div className="row end">
        {read ? (
          <span className={`lesson-done${finished ? ' now' : ''}`} role="status"><AwardSeal id="done" on /> Lesson read</span>
        ) : (
          <EdButton variant="secondary" leadingIcon={<EdIcon name="Check" size="sm" />} onClick={() => { progress.markLessonRead(topic.id); settle(topic.id); setFinished(true); buzz('success'); }}>Mark it as read</EdButton>
        )}
        <EdButton asChild variant="primary"><Link to={`/practice?topic=${topic.id}`}>Practice the objections <EdIcon name="ArrowRight" size="sm" aria-hidden /></Link></EdButton>
      </div>
    </>
  );
}

/** The lesson's objections, each opening to everything the lesson says about it, and where practice starts. */
function Objections({ topic }: { topic: Topic }) {
  const p = useProgress();
  const [open, setOpen] = useState<Objection | null>(null);
  const fresh = topic.objections.filter((o) => !p.drills[o.id]).length;
  return (
    <>
      <section className="card start-card">
        <h2>Practice them</h2>
        <p>
          Someone says it, you answer in your own words, then see a strong answer and hear their comeback.
          {fresh > 0 && ` ${fresh === topic.objections.length ? 'All' : fresh} of these ${fresh === 1 ? 'is' : 'are'} new to you.`}
        </p>
        <EdButton asChild variant="primary" size="xl" fullWidth><Link to={`/practice?topic=${topic.id}`}>Start a round</Link></EdButton>
      </section>
      <div className="list">
        {topic.objections.map((o) => (
          <button key={o.id} type="button" className="list-row" onClick={() => setOpen(o)}>
            <span className="list-row-body"><span className="list-row-title">“{o.objection}”</span></span>
            <ConfidenceBadge level={p.confidence[o.id]} />
            <span aria-hidden className="muted">›</span>
          </button>
        ))}
      </div>
      {open && <ObjectionSheet objection={open} topic={topic} onClose={() => setOpen(null)} />}
    </>
  );
}

/** One-page review: each argument and each objection with its key points. Prints cleanly. */
function Summary({ topic }: { topic: Topic }) {
  const p = useProgress();
  return (
    <>
      <div className="row no-print">
        <p className="muted">The lesson on one page. Tap a reference to read it.</p>
        {!isNative && <EdButton variant="secondary" leadingIcon={<EdIcon name="Printer" size="sm" />} onClick={() => window.print()}>Print</EdButton>}
      </div>
      <section className="card summary">
        <h2>Main points</h2>
        <ul>
          {topic.lesson.map((s) => (
            <li key={s.heading}>
              <strong>{s.heading}</strong>
              {s.argument && (
                <ol>
                  {s.argument.map((a) => <li key={a}><RefText text={a} /></li>)}
                </ol>
              )}
              <RefList refs={s.references} label="See" />
            </li>
          ))}
        </ul>
      </section>
      <section className="card summary">
        <h2>Objections and key points</h2>
        {topic.objections.map((o) => (
          <div key={o.id} className="summary-item">
            <strong>“{o.objection}”</strong>
            <ul>
              {o.keyPoints.map((k) => <li key={k}><RefText text={k} /></li>)}
            </ul>
            <RefList refs={o.references} label="See" />
          </div>
        ))}
      </section>
      <section className="card summary">
        <h2>My notes</h2>
        <textarea
          rows={5}
          value={p.notes[topic.id] ?? ''}
          onChange={(e) => progress.setNote(topic.id, e.target.value)}
          placeholder="Your own notes on this lesson. Saved on this device and included in your progress backup."
          aria-label="My notes"
        />
      </section>
    </>
  );
}
