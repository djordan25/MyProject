import { EdButton, EdChip, EdIcon } from 'editorial-ui';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { topics, tracks, topicsInTrack } from '../content';
import Quiz from '../components/Quiz';
import { progress, useProgress, XP } from '../lib/progress';
import { dueIn } from '../lib/quizDraw';
import { lockedTopicIds } from '../lib/path';

const LENGTHS = [10, 25, 50, 100];

/** Random questions drawn from every topic in a track or sub-track (or from everything). */
export default function MixedQuiz() {
  const [params] = useSearchParams();
  const track = tracks.find((t) => t.id === params.get('track'));
  const parent = track?.parent ? tracks.find((t) => t.id === track.parent) : undefined;
  const [round, setRound] = useState(0);
  const [length, setLength] = useState(LENGTHS[0]);
  // Only questions that are due again (every missed one is), to work on what has not yet stuck.
  const [onlyMissed, setOnlyMissed] = useState(false);
  const p = useProgress();
  const lockedKey = [...lockedTopicIds(p)].join(',');
  // Questions come only from topics that are open on the path.
  const bank = useMemo(() => {
    const locked = new Set(lockedKey.split(','));
    return (track ? topicsInTrack(track) : topics).filter((t) => !locked.has(t.id)).flatMap((t) => t.quiz);
  }, [track, lockedKey]);
  // Fixed while a quiz runs, so answering a due question does not reshuffle the round.
  const dueKey = onlyMissed ? `${round}-${length}` : '';
  const due = useMemo(() => dueIn(bank, p), [bank, dueKey]);
  const live = onlyMissed ? due : bank;
  const dueNow = dueIn(bank, p).length;

  return (
    <>
      <Link to={track ? `/track/${track.id}` : '/play'} className="back">← {track ? track.title : 'Practice'}</Link>
      <h1>Mixed quiz</h1>
      <p className="muted">
        Random questions from the topics you have opened in {track ? `${parent ? `${parent.title}: ` : ''}${track.title}` : 'all tracks'}, drawn from a bank of {bank.length}. Questions you missed come back first, and ones you got right return after a few days, then weeks.
      </p>
      {(dueNow > 0 || onlyMissed) && (
        <div className="row">
          <span className="muted">Ask:</span>
          <EdChip kind="radio" selected={!onlyMissed} onSelectedChange={() => { setOnlyMissed(false); setRound((r) => r + 1); }}>Everything</EdChip>
          <EdChip kind="radio" selected={onlyMissed} onSelectedChange={() => { setOnlyMissed(true); setRound((r) => r + 1); }}>Due for review ({dueNow})</EdChip>
        </div>
      )}
      <div className="row">
        <span className="muted">Questions:</span>
        {LENGTHS.filter((n, i) => i === 0 || n <= live.length).map((n) => (
          <EdChip
            key={n}
            kind="radio"
            selected={n === length}
            onSelectedChange={() => {
              setLength(n);
              setRound((r) => r + 1);
            }}
          >
            {n}
          </EdChip>
        ))}
      </div>
      {live.length ? (
        <Quiz key={`${round}-${length}-${onlyMissed}`} questions={live} limit={length} onFinish={(_, correct) => progress.award(correct * XP.quizCorrect)} />
      ) : (
        <p className="card muted">Nothing is due for review. Well done.</p>
      )}
      <div className="row">
        <EdButton variant="secondary" leadingIcon={<EdIcon name="Shuffle" size="sm" />} onClick={() => setRound((r) => r + 1)}>New set of questions</EdButton>
      </div>
    </>
  );
}
