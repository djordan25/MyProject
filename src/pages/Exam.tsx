import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { getTopic, getTrack, type Track } from '../content';
import { drawExam, examLength, examLessons, examStatus, loadAttempt, saveAttempt, type Attempt, type ChoiceItem, type ExamAnswer, type ExamItem } from '../lib/exam';
import { EXAM_PASS, progress, useProgress } from '../lib/progress';
import { buzz } from '../lib/haptics';
import { KeyGap, OrderSteps } from '../components/Recall';
import ProgressBar from '../components/ProgressBar';
import RefText from '../components/RefText';
import Seal from '../components/Seal';
import NotFound from './NotFound';

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** The end-of-track exam. Nothing is graded until the end; then every miss is shown with its answer and its lesson. */
export default function Exam() {
  const track = getTrack(useParams().trackId);
  // Keyed, so that moving to another track's exam starts from that track's own attempt.
  return track ? <TrackExam key={track.id} track={track} /> : <NotFound />;
}

function TrackExam({ track }: { track: Track }) {
  const p = useProgress();
  const status = examStatus(p, track);
  const [saved, setSaved] = useState(() => loadAttempt(track.id));
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const back = <Link to={`/track/${track.id}`} className="back">← {track.title}</Link>;

  const start = () => {
    const fresh = { items: drawExam(examLessons(track)), answers: [] };
    saveAttempt(track.id, fresh);
    setSaved(null);
    setAttempt(fresh);
    window.scrollTo(0, 0);
  };

  if (!attempt && status.state === 'locked') {
    return (
      <>
        {back}
        <h1>Final exam</h1>
        <section className="card locked-card">
          <span className="lock-tile lg"><EdIcon name="Lock" size="md" aria-hidden /></span>
          <h2>{status.left} step{status.left === 1 ? '' : 's'} of the path still to clear</h2>
          <p className="muted">The exam covers every lesson in {track.title}, so it opens once each topic and section challenge is cleared.</p>
          <div className="row center"><EdButton asChild variant="primary"><Link to={`/track/${track.id}`}>Back to the path</Link></EdButton></div>
        </section>
      </>
    );
  }

  if (!attempt) {
    const lessons = examLessons(track).length;
    const count = examLength(lessons);
    return (
      <>
        {back}
        <h1>Final exam</h1>
        <section className="card">
          <div className="eyebrow">{track.title}</div>
          <h2>{count} questions from {lessons === 1 ? 'the whole lesson' : `all ${lessons} lessons`}</h2>
          <ul>
            <li>About two thirds are multiple choice. The rest are from memory: a missing word with its first letter given, or an argument to put in order.</li>
            <li>Nothing is graded until the end, and you cannot go back to a question.</li>
            <li>Score {pct(EXAM_PASS)} to pass and earn the track’s exam seal. You can take it as often as you like, with new questions each time.</li>
            <li>No time limit. If you leave, your place is kept on this device.</li>
          </ul>
          {status.best > 0 && <p className="muted">Your best so far: {pct(status.best)}.</p>}
          <div className="row end">
            {saved && <EdButton variant="secondary" onClick={start}>Start again</EdButton>}
            <EdButton variant="primary" onClick={saved ? () => setAttempt(saved) : start}>
              {saved ? `Continue from question ${saved.answers.length + 1}` : 'Start the exam'}
            </EdButton>
          </div>
        </section>
      </>
    );
  }

  const { items, answers } = attempt;
  const i = answers.length;
  if (i >= items.length) return <>{back}<Result track={track} attempt={attempt} onAgain={start} /></>;

  const answer = (right: boolean, given = '') => {
    const next = { items, answers: [...answers, { right, given }] };
    progress.recordAnswer(items[i].id, right);
    if (next.answers.length === items.length) {
      const correct = next.answers.filter((a) => a.right).length;
      saveAttempt(track.id, null);
      progress.recordExam(track.id, correct / items.length, correct);
      buzz(correct / items.length >= EXAM_PASS ? 'success' : 'miss');
    } else saveAttempt(track.id, next);
    setAttempt(next);
    window.scrollTo(0, 0);
  };

  const item = items[i];
  return (
    <>
      <div className="session-head">
        {back}
        <span className="muted">Question {i + 1} of {items.length}</span>
      </div>
      <ProgressBar value={i / items.length} label={`${i} of ${items.length} answered`} />
      <div className="spacer" />
      <section className="card quiz recall">
        {item.kind === 'choice' && <Choice key={i} item={item} onAnswer={answer} />}
        {item.kind === 'key' && <><div className="eyebrow">Fill the gap</div><KeyGap key={i} item={item} result={null} onAnswer={answer} exam /></>}
        {item.kind === 'order' && <><div className="eyebrow">Put the steps in order</div><OrderSteps key={i} item={item} result={null} onAnswer={answer} exam /></>}
      </section>
    </>
  );
}

/** One of four, chosen and then confirmed, because there is no going back. */
function Choice({ item, onAnswer }: { item: ChoiceItem; onAnswer: (right: boolean, given: string) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <h2>{item.question}</h2>
      {item.claim && <blockquote className="recall-claim">{item.claim}</blockquote>}
      <div className="options" role="radiogroup" aria-label="Answers">
        {item.options.map((o, k) => (
          <button key={o} type="button" role="radio" aria-checked={picked === k} className={`option${picked === k ? ' picked' : ''}`} data-key={'ABCDEF'[k]} onClick={() => setPicked(k)}>
            {o}
          </button>
        ))}
      </div>
      <div className="row end">
        <EdButton variant="primary" disabled={picked === null} onClick={() => picked !== null && onAnswer(picked === item.answer, item.options[picked])}>Answer</EdButton>
      </div>
    </>
  );
}

function Result({ track, attempt: { items, answers }, onAgain }: { track: Track; attempt: Attempt; onAgain: () => void }) {
  const correct = answers.filter((a) => a.right).length;
  const passed = correct / items.length >= EXAM_PASS;
  const missed = items.map((item, k) => ({ item, answer: answers[k] })).filter((m) => !m.answer.right);
  // Lessons with the most misses first: that is where to go back to.
  const lessons = [...new Set(missed.map((m) => m.item.topicId))]
    .map((id) => ({ id, missed: missed.filter((m) => m.item.topicId === id), asked: items.filter((x) => x.topicId === id).length }))
    .sort((a, b) => b.missed.length - a.missed.length);
  return (
    <>
      <section className="card done">
        {passed ? <Seal tone="track" size={72} label="Exam seal" /> : <span className="lock-tile lg"><EdIcon name="RotateCcw" size="md" aria-hidden /></span>}
        <div className="eyebrow">{track.title}: final exam</div>
        <h1>{passed ? 'Exam passed' : 'Not this time'}</h1>
        <p className="big">{correct} / {items.length}</p>
        <p className="muted">
          {passed ? 'You answered from the whole track. ' : `You need ${Math.ceil(items.length * EXAM_PASS)} of ${items.length} to pass. `}
          {missed.length > 0 && 'The questions you missed are below, and will come back in your reviews.'}
        </p>
        <div className="row center">
          <EdButton variant={passed ? 'secondary' : 'primary'} onClick={onAgain}>Take a new exam</EdButton>
          <EdButton asChild variant={passed ? 'primary' : 'secondary'}><Link to={`/track/${track.id}`}>Back to the track</Link></EdButton>
        </div>
      </section>
      {lessons.length > 0 && <h2 className="section-title">What to go back to</h2>}
      {lessons.map((l) => (
        <section key={l.id} className="card exam-review">
          <h3><Link to={`/topic/${l.id}`}>{getTopic(l.id)?.title}</Link></h3>
          <p className="muted">Missed {l.missed.length} of {l.asked}</p>
          <ul>{l.missed.map((m) => <li key={m.item.id}><Miss {...m} /></li>)}</ul>
        </section>
      ))}
    </>
  );
}

function Miss({ item, answer }: { item: ExamItem; answer: ExamAnswer }) {
  const given = answer.given ? <p className="muted">You answered: {answer.given}</p> : item.kind === 'key' && <p className="muted">You skipped this one.</p>;
  if (item.kind === 'key') return <><p>{item.before}<strong>{item.word}</strong>{item.after}</p>{given}</>;
  if (item.kind === 'order') return <><p><strong>{item.heading}</strong>, in order:</p><ol>{item.steps.map((s) => <li key={s}><RefText text={s} /></li>)}</ol></>;
  return (
    <>
      <p><strong>{item.question}</strong></p>
      {item.claim && <p>{item.claim}</p>}
      {given}
      <p>Answer: {item.options[item.answer]}</p>
      {!item.claim && <p><RefText text={item.explanation} /></p>}
    </>
  );
}
