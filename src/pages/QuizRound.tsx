import { Link } from 'react-router-dom';
import { EdSwitch } from 'editorial-ui';
import { getTrack, topicsInTrack, type Topic } from '../content';
import { CardButton, EndCard } from '../components/Cards';
import RadioChips from '../components/RadioChips';
import Revisit from '../components/Revisit';
import Round, { EndActions, useDraw } from '../components/Round';
import { Option, TrackOption, useOptions } from '../components/RoundOptions';
import { openTopic, stepLink, stepTitle, TEST_OUT, topicAccess, topicCleared } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { currentProgress, progress, SEAL_QUIZ, useProgress } from '../lib/progress';
import { dueIn, missedIn } from '../lib/quizDraw';
import { begunIn, praise, quizRound } from '../lib/rounds';

const LENGTHS = [10, 25, 50, 100];
const LESSON_LENGTH = 10;
const pct = (x: number) => `${Math.round(x * 100)}%`;
const PRAISE = ['Perfect score!', 'Well done!', 'Keep practicing'] as const;

/** A quiz on one lesson, or on every lesson begun. */
export default function QuizRound() {
  const p = useProgress();
  const [params] = useOptions();
  const topic = openTopic(p, params.get('topic'));
  return topic ? <LessonQuiz key={topic.id} topic={topic} /> : <MixedQuiz />;
}

/** Ten questions from one lesson. The score counts toward clearing it. */
function LessonQuiz({ topic }: { topic: Topic }) {
  const p = useProgress();
  const [cards, again] = useDraw(() => quizRound(topic.quiz, LESSON_LENGTH, currentProgress()));
  const { next } = topicAccess(p, topic.id);
  const toDo = topic.objections.filter((o) => !p.drills[o.id]).length;
  const onward =
    topicCleared(p, topic) ? next && next.state !== 'locked' && <CardButton asChild><Link replace to={stepLink(next)}>Next: {next.kind === 'boss' ? 'the section challenge' : stepTitle(next)}</Link></CardButton>
      : toDo > 0 && (p.quizBest[topic.id] ?? 0) >= SEAL_QUIZ && <CardButton asChild><Link replace to={`/practice?topic=${topic.id}`}>Practice the objections</Link></CardButton>;
  return (
    <Round
      label={`Quiz: ${topic.title}`} parent={`/topic/${topic.id}/quiz`} cards={cards}
      onDone={({ right, total }) => progress.recordQuiz(topic.id, right / total)}
      end={({ right, total, turns, sealed, leave }) => {
        const score = right / total;
        const back = missedIn(topic.quiz, p).length;
        return (
          <EndCard
            title={praise(score, PRAISE)}
            line={score >= TEST_OUT ? 'That score clears the lesson by itself.' : score >= SEAL_QUIZ ? `That passes the quiz. ${pct(TEST_OUT)} clears the lesson by itself.` : `${pct(SEAL_QUIZ)} passes the quiz. Each one draws ${total} of ${topic.quiz.length} questions, and those you missed come back first.`}
            tally={[[`${right}/${total}`, 'right'], [pct(p.quizBest[topic.id] ?? score), 'your best'], [back, 'to come back']]}
            actions={<EndActions next={onward} again={again} leave={leave} />} sealed={sealed}
          >
            {!onward && <Revisit turns={turns} />}
          </EndCard>
        );
      }}
    />
  );
}

/** Questions from every lesson begun, in one track or in all of them. */
function MixedQuiz() {
  const p = useProgress();
  const audience = useAudience();
  const [params, set] = useOptions();
  const track = getTrack(params.get('track') ?? undefined);
  const bank = begunIn(track ? topicsInTrack(track) : orderedTopics(audience), p).flatMap((t) => t.quiz);
  const due = dueIn(bank, p).length;
  const onlyDue = params.has('due');
  const length = Number(params.get('length')) || LENGTHS[0];
  const [cards, again] = useDraw(() => quizRound(onlyDue ? dueIn(bank, p) : bank, length, p), params.toString());
  return (
    <Round
      label="Mixed quiz" parent={track ? `/track/${track.id}` : '/play'} cards={cards} named status={(turns) => `${turns.filter((t) => t.right).length} right`}
      options={
        <>
          <TrackOption value={track?.id ?? null} onChange={(id) => set('track', id)} />
          <Option label="Questions">
            <RadioChips label="Questions" value={length} onChange={(n) => set('length', String(n))} options={LENGTHS.filter((n, i) => !i || n <= bank.length).map((n) => ({ id: n, label: n }))} />
          </Option>
          <EdSwitch layout="row" label="Only what is due for review" description={`${due} question${due === 1 ? '' : 's'} due now`} checked={onlyDue} onCheckedChange={(on) => set('due', on ? '1' : null)} />
        </>
      }
      empty={{ title: 'Nothing is due', line: 'Every question you have answered here is up to date. Well done.' }}
      end={({ right, total, turns, leave }) => (
        <EndCard
          title={praise(right / total, PRAISE)} line={`${right === total ? 'These questions' : 'The ones you missed come back first next time. The rest'} return after a day, then after longer and longer gaps.`}
          tally={[[`${right}/${total}`, 'right'], [due, 'due for review']]} actions={<EndActions again={again} leave={leave} />}
        >
          <Revisit turns={turns} />
        </EndCard>
      )}
    />
  );
}
