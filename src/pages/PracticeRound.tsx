import { Link } from 'react-router-dom';
import { getTrack, topics, topicsInTrack } from '../content';
import { CardButton, EndCard } from '../components/Cards';
import ListenRound from '../components/ListenRound';
import RadioChips from '../components/RadioChips';
import Round, { EndActions, useDraw } from '../components/Round';
import { Option, TrackOption, useOptions } from '../components/RoundOptions';
import { useDrillFormat, type DrillFormat } from '../lib/drillFormat';
import type { Drill } from '../lib/due';
import { openTopic } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { isDue, isWeak, SEAL_QUIZ, useProgress, type Progress } from '../lib/progress';
import { begunIn, drawObjections, drillCards } from '../lib/rounds';
import { shuffle } from '../lib/shuffle';
import { canSpeak } from '../lib/speech';

/** Objections in one round. A conversation follows each with the comebacks to it, so it holds fewer. */
const COUNT = { sparring: 5, cards: 10 };

const SHOW: { id: string; label: string; has: (p: Progress, id: string) => boolean; none: string }[] = [
  { id: 'all', label: 'All', has: () => true, none: 'No objections here yet' },
  { id: 'new', label: 'New', has: (p, id) => !p.drills[id], none: 'You have practiced every objection here' },
  { id: 'due', label: 'Due', has: (p, id) => Boolean(p.drills[id]) && isDue(p, id), none: 'Nothing is due' },
  { id: 'weak', label: 'Weak spots', has: isWeak, none: 'No weak spots right now' },
];

const FORMATS: { id: DrillFormat; label: string }[] = [
  { id: 'sparring', label: 'Conversation' },
  { id: 'cards', label: 'One at a time' },
  ...(canSpeak ? [{ id: 'listen' as const, label: 'Listen' }] : []),
];

/** Objections to answer in the learner's own words: from one lesson, a track, a chosen few (`ids`), or every lesson begun. */
export default function PracticeRound() {
  const p = useProgress();
  const audience = useAudience();
  const [params, set] = useOptions();
  const [saved, setFormat] = useDrillFormat();
  const format = saved === 'listen' && !canSpeak ? 'sparring' : saved;
  const topic = openTopic(p, params.get('topic'));
  const track = getTrack(params.get('track') ?? undefined);
  const ids = params.get('ids')?.split(',');
  const scope = topic ? [topic] : ids ? topics : begunIn(track ? topicsInTrack(track) : orderedTopics(audience), p);
  const pool = scope.flatMap((t): Drill[] => t.objections.map((objection) => ({ objection, topic: t }))).filter((d) => !ids || ids.includes(d.objection.id));
  const show = SHOW.find((s) => s.id === params.get('show')) ?? SHOW[0];
  const of = (s: (typeof SHOW)[number]) => pool.filter((d) => s.has(p, d.objection.id));
  const [{ deck, cards }, again] = useDraw(() => {
    if (format === 'listen') return { deck: shuffle(of(show)), cards: [] };
    const drawn = drawObjections(of(show), ids ? pool.length : COUNT[format], p); // the chosen few are all asked
    return { deck: drawn, cards: drillCards(drawn, format === 'sparring') };
  }, `${params} ${format}`);

  const label = topic ? `Objections: ${topic.title}` : 'Answer objections';
  const parent = topic ? `/topic/${topic.id}/objections` : track ? `/track/${track.id}` : '/play';
  const options = (
    <>
      {!topic && !ids && <TrackOption value={track?.id ?? null} onChange={(id) => set('track', id)} />}
      <Option label="Which ones">
        <RadioChips label="Which ones" value={show.id} onChange={(id) => set('show', id === 'all' ? null : id)} options={SHOW.map((s) => ({ id: s.id, label: s.label, count: of(s).length }))} />
      </Option>
      <Option label="How">
        <RadioChips label="How" value={format} onChange={setFormat} options={FORMATS} />
      </Option>
    </>
  );
  if (format === 'listen' && deck.length) return <ListenRound label={label} parent={parent} deck={deck} options={options} />;

  const toDo = pool.filter((d) => !p.drills[d.objection.id]).length;
  const quiz = topic && !toDo && (p.quizBest[topic.id] ?? 0) < SEAL_QUIZ && <CardButton asChild><Link replace to={`/quiz?topic=${topic.id}`}>Take the quiz</Link></CardButton>;
  return (
    <Round
      label={label} parent={parent} cards={cards} named={!topic} practice skippable options={options}
      empty={{ title: show.none, line: 'Objections come back for review based on how confident you said you were.' }}
      end={({ right, total, sealed, leave }) => (
        <EndCard
          title="Round complete" line="Each one comes back based on how sure of it you were."
          tally={[[`${right}/${total}`, 'solid'], [toDo, topic ? 'still new in this lesson' : 'still new to you'], [of(SHOW[2]).length, 'due for review']]}
          actions={<EndActions next={quiz} again={again} leave={leave} />} sealed={sealed}
        />
      )}
    />
  );
}
