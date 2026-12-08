import { EdButton, EdIcon } from 'editorial-ui';
import { useMemo, useState } from 'react';
import type { QuizQuestion } from '../content';
import { drawQuestions, missedIn, shuffleOptions } from '../lib/quizDraw';
import { currentProgress, progress } from '../lib/progress';
import RefText from './RefText';
import { buzz } from '../lib/haptics';

interface Props {
  questions: QuizQuestion[];
  /** Called once when the last question is answered, with the score as a fraction and the count of correct answers. */
  onFinish: (score: number, correct: number, total: number) => void;
  /** Ask at most this many questions per attempt, drawn at random from the bank. */
  limit?: number;
}

export default function Quiz({ questions, onFinish, limit }: Props) {
  const [round, setRound] = useState(0);
  // A fresh draw on every attempt, missed questions first, with the questions and their options in random order.
  const order = useMemo(
    () => drawQuestions(questions, limit ?? questions.length, currentProgress()).map(shuffleOptions),
    [questions, limit, round],
  );
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);

  if (done) {
    const score = correct / order.length;
    const toReview = missedIn(questions, currentProgress()).length;
    return (
      <section className="card quiz-result">
        <h2>{score === 1 ? 'Perfect score!' : score >= 0.7 ? 'Well done!' : 'Keep practising'}</h2>
        <p className="big">{correct} / {order.length}</p>
        {questions.length > order.length && (
          <p className="muted">Each attempt draws {order.length} of {questions.length} questions at random.</p>
        )}
        {toReview > 0 && (
          <p className="muted">{toReview === 1 ? 'One question you missed comes' : `${toReview} questions you missed come`} back first next time, until you get {toReview === 1 ? 'it' : 'them'} right.</p>
        )}
        {correct > 0 && <p className="muted">The ones you got right come back for review in a day, then after longer and longer gaps.</p>}
        <EdButton
          variant="primary"
          onClick={() => {
            setRound((r) => r + 1);
            setI(0);
            setPicked(null);
            setCorrect(0);
            setDone(false);
          }}
        >
          Try again
        </EdButton>
      </section>
    );
  }

  const q = order[i];
  const answered = picked !== null;

  const choose = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    progress.recordAnswer(q.id, idx === q.answer);
    buzz(idx === q.answer ? 'success' : 'miss');
    if (idx === q.answer) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (i + 1 < order.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      setDone(true);
      onFinish(correct / order.length, correct, order.length);
    }
  };

  return (
    <section className="card quiz">
      <div className="eyebrow">Question {i + 1} of {order.length}</div>
      <h2>{q.question}</h2>
      <div className="options">
        {q.options.map((opt, idx) => {
          const state = !answered ? '' : idx === q.answer ? 'correct' : idx === picked ? 'wrong' : 'dim';
          return (
            <button key={`${q.id}-${idx}`} className={`option ${state}`} data-key={'ABCDEF'[idx]} onClick={() => choose(idx)} disabled={answered}>
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="reveal">
          <p><strong>{picked === q.answer ? 'Correct.' : 'Not quite.'}</strong> <RefText text={q.explanation} /></p>
          <div className="row end">
            <EdButton variant="primary" trailingIcon={<EdIcon name="ArrowRight" size="sm" />} onClick={next}>{i + 1 < order.length ? 'Next question' : 'See results'}</EdButton>
          </div>
        </div>
      )}
    </section>
  );
}
