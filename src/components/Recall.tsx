import { useMemo, useState } from 'react';
import { EdButton, EdIcon, EdTextField } from 'editorial-ui';
import type { Topic } from '../content';
import { currentProgress, progress } from '../lib/progress';
import { recallRound, wordMatches, type RecallItem } from '../lib/recall';
import { shuffle } from '../lib/shuffle';
import { buzz } from '../lib/haptics';
import RefText from './RefText';

interface Props {
  /** Draw a round from these topics, */
  topics?: Topic[];
  /** or ask exactly these items (the daily session). */
  fixed?: RecallItem[];
  count?: number;
  onFinish?: (correct: number, total: number) => void;
}

const LABEL = { key: 'Fill the gap', order: 'Put the steps in order', verse: 'Name the passage' };

/** A round of recall practice: answers come from memory, not from a list. Each answer is scheduled for review. */
export default function Recall({ topics = [], fixed, count = 8, onFinish }: Props) {
  const [round, setRound] = useState(0);
  // Drawn once per round. Keyed on the topic ids, not the array, so that saving an answer (which re-renders the page
  // with a new array) does not redraw the round mid-answer.
  const ids = topics.map((t) => t.id).join(',');
  const items = useMemo(() => fixed ?? recallRound(topics, currentProgress(), count), [ids, fixed, count, round]);
  const [i, setI] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  if (!items.length) return <p className="card muted">This lesson has nothing to recall yet.</p>;

  if (done) {
    return (
      <section className="card quiz-result">
        <h2>{correct === items.length ? 'All from memory!' : correct / items.length >= 0.7 ? 'Well done!' : 'Keep practicing'}</h2>
        <p className="big">{correct} / {items.length}</p>
        <p className="muted">Misses come back first next time; the rest return for review after a day, then longer gaps.</p>
        <EdButton variant="primary" onClick={() => { setRound((r) => r + 1); setI(0); setResult(null); setCorrect(0); setDone(false); }}>
          Another round
        </EdButton>
      </section>
    );
  }

  const item = items[i];
  const answer = (right: boolean) => {
    setResult(right);
    progress.recordAnswer(item.id, right);
    buzz(right ? 'success' : 'miss');
    if (right) setCorrect((c) => c + 1);
  };
  const next = () => {
    if (i + 1 < items.length) {
      setI(i + 1);
      setResult(null);
    } else {
      setDone(true);
      onFinish?.(correct, items.length);
    }
  };

  return (
    <section className="card quiz recall">
      <div className="eyebrow">{LABEL[item.kind]} · {i + 1} of {items.length}</div>
      <p className="muted recall-heading">{item.heading}</p>
      {item.kind === 'key' && <KeyGap key={item.id} item={item} result={result} onAnswer={answer} />}
      {item.kind === 'order' && <OrderSteps key={item.id} item={item} result={result} onAnswer={answer} />}
      {item.kind === 'verse' && <VerseMatch key={item.id} item={item} result={result} onAnswer={answer} />}
      {result !== null && (
        <div className="row end">
          <EdButton variant="primary" trailingIcon={<EdIcon name="ArrowRight" size="sm" />} onClick={next}>
            {i + 1 < items.length ? 'Next' : fixed ? 'Continue' : 'See results'}
          </EdButton>
        </div>
      )}
    </section>
  );
}

type Step<K extends RecallItem['kind']> = { item: Extract<RecallItem, { kind: K }>; result: boolean | null; onAnswer: (right: boolean, given?: string) => void; /** In an exam the answer is not shown, and a gap always gives its first letter, so that a fair synonym is not graded wrong. */ exam?: boolean };

export function KeyGap({ item, result, onAnswer, exam }: Step<'key'>) {
  const [typed, setTyped] = useState('');
  const [hint, setHint] = useState(Boolean(exam));
  const blank = hint ? `${item.word[0]}${'_'.repeat(Math.max(item.word.length - 1, 2))}` : '_'.repeat(Math.max(item.word.length, 4));
  return (
    <>
      <h2 className="recall-line">
        {item.before}
        <span className={`recall-gap${result === null ? '' : result ? ' right' : ' wrong'}`}>{result === null ? blank : item.word}</span>
        {item.after}
      </h2>
      {result === null ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) onAnswer(wordMatches(typed, item.word), typed.trim());
          }}
        >
          <EdTextField label="The missing word" fullWidth autoComplete="off" autoCapitalize="none" value={typed} onChange={(e) => setTyped(e.target.value)} />
          <div className="row end">
            {!hint && <EdButton type="button" variant="secondary" onClick={() => setHint(true)}>First letter</EdButton>}
            <EdButton type="button" variant="secondary" onClick={() => onAnswer(false)}>{exam ? 'Skip' : 'Show me'}</EdButton>
            <EdButton type="submit" variant="primary" disabled={!typed.trim()}>{exam ? 'Answer' : 'Check'}</EdButton>
          </div>
        </form>
      ) : (
        <p className="reveal">
          <strong>{result ? 'Right.' : typed.trim() ? `Not quite: you wrote “${typed.trim()}.”` : 'Here it is.'}</strong> The key line reads as above.
        </p>
      )}
    </>
  );
}

export function OrderSteps({ item, result, onAnswer, exam }: Step<'order'>) {
  const [pool] = useState(() => {
    // Never start in the right order.
    let s = shuffle(item.steps);
    while (s.every((x, k) => x === item.steps[k])) s = shuffle(item.steps);
    return s;
  });
  const [built, setBuilt] = useState<string[]>([]);
  const left = pool.filter((s) => !built.includes(s));
  return (
    <>
      <h2>Tap the steps in order, first premise to conclusion.</h2>
      <ol className="recall-built">
        {(result === null ? built : item.steps).map((s, k) => (
          <li key={s} className={result === null ? undefined : built[k] === s ? 'right' : 'wrong'}>
            {result === null ? (
              <button type="button" className="recall-step placed" onClick={() => setBuilt(built.filter((x) => x !== s))} aria-label={`Remove: ${s}`}>
                <RefText text={s} />
              </button>
            ) : (
              <RefText text={s} />
            )}
          </li>
        ))}
      </ol>
      {result === null && (
        <>
          <div className="options">
            {left.map((s) => (
              <button key={s} type="button" className="option recall-step" onClick={() => setBuilt([...built, s])}>
                <RefText text={s} />
              </button>
            ))}
          </div>
          <div className="row end">
            {built.length > 0 && <EdButton variant="secondary" onClick={() => setBuilt([])}>Start over</EdButton>}
            <EdButton variant="primary" disabled={left.length > 0} onClick={() => onAnswer(built.every((s, k) => s === item.steps[k]))}>
              {exam ? 'Answer' : 'Check'}
            </EdButton>
          </div>
        </>
      )}
      {result !== null && (
        <p className="reveal">
          <strong>{result ? 'Right, every step in place.' : 'Not quite.'}</strong> {result ? '' : 'This is the order the lesson gives; the steps you placed wrongly are marked.'}
        </p>
      )}
    </>
  );
}

function VerseMatch({ item, result, onAnswer }: Step<'verse'>) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <h2>Which passage does the lesson cite for this point?</h2>
      <blockquote className="recall-claim">{item.keyLine}</blockquote>
      <div className="options">
        {item.options.map((o, idx) => {
          const state = result === null ? '' : idx === item.answer ? 'correct' : idx === picked ? 'wrong' : 'dim';
          return (
            <button
              key={o}
              type="button"
              className={`option ${state}`}
              data-key={'ABCD'[idx]}
              disabled={result !== null}
              onClick={() => {
                setPicked(idx);
                onAnswer(idx === item.answer);
              }}
            >
              {o}
            </button>
          );
        })}
      </div>
      {result !== null && (
        <p className="reveal">
          <strong>{result ? 'Right.' : 'Not quite.'}</strong> The lesson cites <RefText text={item.options[item.answer]} /> for this point.
        </p>
      )}
    </>
  );
}
