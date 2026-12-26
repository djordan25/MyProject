import { useState } from 'react';
import { EdSwitch } from 'editorial-ui';
import { EndCard } from '../components/Cards';
import Round, { EndActions, useDraw } from '../components/Round';
import { LessonOption, useOptions } from '../components/RoundOptions';
import { openTopic } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { progress, useProgress, XP } from '../lib/progress';
import { begunIn, praise, volleyRound, volleyScore } from '../lib/rounds';
import { shuffle } from '../lib/shuffle';
import { store } from '../lib/store';

const SECONDS = 30;
const TIMER_KEY = 'apologetics-volley-timer';

/** Volley: a lesson's objections played as a quick back-and-forth. Each right reply in a row is worth more; a miss starts the run again. */
export default function Volley() {
  const p = useProgress();
  const audience = useAudience();
  const [params, set] = useOptions();
  const lessons = begunIn(orderedTopics(audience), p);
  const [any] = useState(() => shuffle(lessons)[0]);
  const topic = openTopic(p, params.get('topic')) ?? any;
  const [timed, setTimed] = useState(() => store.get(TIMER_KEY) !== 'off');
  const [cards, again] = useDraw(() => volleyRound(topic), topic.id);
  const key = `volley:${topic.id}`;
  return (
    <Round
      label="Volley" parent="/play" cards={cards} seconds={timed ? SECONDS : 0}
      intro={{
        icon: 'Swords', title: topic.title,
        line: `They object, you pick the reply that opens the best answer, and they come back at you.${timed ? ` You have ${SECONDS} seconds a turn.` : ''} Every right answer in a row is worth more.`,
      }}
      status={(turns) => {
        const { score, combo } = volleyScore(turns);
        return <>{combo > 1 && <span className="rcombo">{combo} in a row</span>}<span aria-label={`Score ${score}`}>{score}</span></>;
      }}
      options={
        <>
          <LessonOption topics={lessons.includes(topic) ? lessons : [topic, ...lessons]} value={topic.id} onChange={(id) => set('topic', id)} />
          <EdSwitch layout="row" label="Clock" description={`${SECONDS} seconds a turn. Time left adds to your score.`} checked={timed} onCheckedChange={(on) => { setTimed(on); store.set(TIMER_KEY, on ? 'on' : 'off'); }} />
        </>
      }
      onDone={({ turns, right, total }) => progress.recordGame(key, volleyScore(turns).score, right * XP.gameCorrect + (right === total ? 5 : 0))}
      end={({ turns, right, total, leave }) => {
        const { score, best } = volleyScore(turns);
        return (
          <EndCard
            title={praise(right / total, ['A clean rally', 'Well played', 'Keep at it'])} line={`${topic.title}. Your best here: ${p.games[key] ?? score}.`}
            tally={[[score, 'points'], [`${right}/${total}`, 'right'], [best, 'in a row at best']]} actions={<EndActions again={again} leave={leave} />}
          />
        );
      }}
    />
  );
}
