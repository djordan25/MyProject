import { EndCard } from '../components/Cards';
import Revisit from '../components/Revisit';
import Round, { EndActions, useDraw } from '../components/Round';
import { useOptions } from '../components/RoundOptions';
import { openTopic } from '../lib/path';
import { orderedTopics, useAudience } from '../lib/profile';
import { useProgress } from '../lib/progress';
import { begunIn, memoryRound, praise } from '../lib/rounds';

/** Key lines, argument steps and passages from memory, in one lesson or in every lesson begun. */
export default function MemoryRound() {
  const p = useProgress();
  const audience = useAudience();
  const [params] = useOptions();
  const topic = openTopic(p, params.get('topic'));
  const [cards, again] = useDraw(() => (topic ? memoryRound([topic], 8, p) : memoryRound(begunIn(orderedTopics(audience), p), 10, p)), topic?.id);
  return (
    <Round
      label={topic ? `From memory: ${topic.title}` : 'From memory'} parent={topic ? `/topic/${topic.id}/quiz` : '/play'} cards={cards} named={!topic}
      end={({ right, total, turns, leave }) => (
        <EndCard
          title={praise(right / total, ['All from memory!', 'Well done!', 'Keep practicing'])} line={`${right === total ? 'These' : 'Misses come back first next time. The rest'} return for review after a day, then after longer gaps.`}
          tally={[[`${right}/${total}`, 'from memory']]} actions={<EndActions again={again} leave={leave} />}
        >
          {!topic && <Revisit turns={turns} />}
        </EndCard>
      )}
    />
  );
}
