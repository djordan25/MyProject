import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { getTopic, getTrack, type Track } from '../content';
import type { Answer } from '../lib/cards';
import { drawExam, examAnswer, examCard, examLength, examLessons, examStatus, loadAttempt, saveAttempt, type Attempt, type ExamAnswer, type ExamItem } from '../lib/exam';
import { buzz } from '../lib/haptics';
import { useKept } from '../lib/kept';
import { EXAM_PASS, progress, useProgress } from '../lib/progress';
import CardView, { CardButton, EndCard } from '../components/Cards';
import RefText from '../components/RefText';
import { RoundScreen, useLeave } from '../components/Round';
import { useCards } from '../components/useCards';
import NotFound from './NotFound';

const pct = (x: number) => `${Math.round(x * 100)}%`;
const rightIn = (answers: ExamAnswer[]) => answers.filter((a) => a.right).length;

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
  // Kept, so that a look at one of the lessons it lists does not lose the rest.
  const [review, setReview] = useKept<Attempt | null>('review', () => null);
  const back = <Link to={`/track/${track.id}`} className="back">← {track.title}</Link>;

  const start = () => {
    const fresh = { items: drawExam(examLessons(track)), answers: [] };
    saveAttempt(track.id, fresh);
    setSaved(null);
    setReview(null);
    setAttempt(fresh);
  };

  if (review) return <>{back}<Review attempt={review} onAgain={start} /></>;
  if (attempt) return <Paper track={track} attempt={attempt} onChange={setAttempt} onAgain={start} onReview={() => { setReview(attempt); window.scrollTo(0, 0); }} />;

  if (status.state === 'locked') {
    return (
      <>
        {back}
        <h1>Final exam</h1>
        <section className="card locked-card">
          <span className="lock-tile"><EdIcon name="Lock" size="md" aria-hidden /></span>
          <h2>{status.left} step{status.left === 1 ? '' : 's'} of the path still to clear</h2>
          <p className="muted">The exam covers every lesson in {track.title}, so it opens once each topic and section challenge is cleared.</p>
          <div className="row center"><EdButton asChild variant="primary"><Link to={`/track/${track.id}`}>Back to the path</Link></EdButton></div>
        </section>
      </>
    );
  }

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

/** The questions, one card at a time and with no way back, then how it went. */
function Paper({ track, attempt, onChange, onAgain, onReview }: { track: Track; attempt: Attempt; onChange: (a: Attempt) => void; onAgain: () => void; onReview: () => void }) {
  const leave = useLeave(`/track/${track.id}`);
  const { items, answers } = attempt;
  const at = answers.length;
  const card = useMemo(() => (items[at] ? examCard(items[at]) : undefined), [items, at]);
  const ground = card?.kind ?? 'finish';
  const stage = useCards(0, ground, at);

  const answer = (a: Answer) => {
    if (!card) return;
    const given = examAnswer(card, a);
    const next = { items, answers: [...answers, given] };
    progress.recordAnswer(items[at].id, given.right);
    progress.recordPractice(); // the exam itself may not be finished until another day
    if (next.answers.length < items.length) saveAttempt(track.id, next);
    else {
      const correct = rightIn(next.answers);
      saveAttempt(track.id, null);
      progress.recordExam(track.id, correct / items.length, correct);
      buzz(correct / items.length >= EXAM_PASS ? 'success' : 'miss');
    }
    onChange(next);
    stage.feed.current?.goTo(0, { instant: true, focus: false });
  };

  const right = rightIn(answers);
  const passed = right / items.length >= EXAM_PASS;
  const review = right < items.length && <CardButton variant={passed ? 'secondary' : 'ink'} onClick={onReview}>See what to go back to</CardButton>;
  const again = <CardButton variant="secondary" onClick={onAgain}>Take a new exam</CardButton>;
  const done = <CardButton variant={passed ? 'ink' : 'secondary'} onClick={leave}>Done</CardButton>;
  return (
    <RoundScreen label={`${track.title}: final exam`} stage={stage} ground={ground} className="exam" total={items.length} done={at} leave={leave} status={card && `${at + 1} of ${items.length}`}>
      {card ? <CardView key={card.key} card={card} answer={undefined} blind onAnswer={answer} onNext={leave} /> : (
        <EndCard
          key="end" finale={passed && 'track'} title={passed ? 'Exam passed' : 'Not this time'}
          line={`${passed ? 'You answered from the whole track. Real people will ask more than this, so keep reading your Bible.' : `You need ${Math.ceil(items.length * EXAM_PASS)} of ${items.length} to pass.`}${right < items.length ? ' The questions you missed will come back in your reviews.' : ''}`}
          tally={[[`${right}/${items.length}`, 'right'], [pct(EXAM_PASS), 'to pass']]}
          actions={passed ? <>{done}{review}{again}</> : <>{review}{again}{done}</>}
        />
      )}
    </RoundScreen>
  );
}

/** Every miss with its answer, under the lesson it comes from. */
function Review({ attempt: { items, answers }, onAgain }: { attempt: Attempt; onAgain: () => void }) {
  const missed = items.map((item, k) => ({ item, answer: answers[k] })).filter((m) => !m.answer.right);
  // Lessons with the most misses first: that is where to go back to.
  const lessons = [...new Set(missed.map((m) => m.item.topicId))]
    .map((id) => ({ id, missed: missed.filter((m) => m.item.topicId === id), asked: items.filter((x) => x.topicId === id).length }))
    .sort((a, b) => b.missed.length - a.missed.length);
  return (
    <>
      <h1>What to go back to</h1>
      <p className="muted">You answered {rightIn(answers)} of {items.length}. The lessons with the most misses come first.</p>
      {lessons.map((l) => (
        <section key={l.id} className="card exam-review">
          <h3><Link to={`/topic/${l.id}`}>{getTopic(l.id)?.title}</Link></h3>
          <p className="muted">Missed {l.missed.length} of {l.asked}</p>
          <ul>{l.missed.map((m) => <li key={m.item.id}><Miss {...m} /></li>)}</ul>
        </section>
      ))}
      <div className="row end"><EdButton variant="primary" onClick={onAgain}>Take a new exam</EdButton></div>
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
