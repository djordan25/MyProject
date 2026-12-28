import { Link, Navigate, useParams } from 'react-router-dom';
import { trackForTopic, type Topic } from '../content';
import { CardButton, EndCard } from '../components/Cards';
import { RoundScreen, useLeave } from '../components/Round';
import { useDeal } from '../components/useDeal';
import { coverOf, ENOUGH_ASKED } from '../lib/feed';
import { behind, firstLeft, left, newLesson } from '../lib/feedState';
import { useKept } from '../lib/kept';
import { goLink, nextIn, nextTitle } from '../lib/nextUp';
import { openTopic, topicCleared } from '../lib/path';
import { useAudience } from '../lib/profile';
import { SEAL_QUIZ, useProgress } from '../lib/progress';
import { sealedIn } from '../lib/trackProgress';

/**
 * One lesson as the feed deals it: its next parts, objections and questions, for a learner who goes on along the path
 * past the day's own cards. Everything done here is done for the feed too.
 */
export default function LessonRound() {
  const id = useParams().topicId;
  const topic = openTopic(useProgress(), id ?? null);
  return topic ? <Lesson key={topic.id} topic={topic} /> : <Navigate to={`/topic/${id}`} replace />; // which says what opens it
}

const count = (n: number, what: string) => n > 0 && `${n} ${what}${n === 1 ? '' : 's'}`;

function Lesson({ topic }: { topic: Topic }) {
  const p = useProgress();
  const audience = useAudience();
  const [round, keep] = useKept('lesson', () => newLesson(topic));
  const { stage, ground, go, start, move, cards, sheet } = useDeal(round, keep);
  const leave = useLeave(`/topic/${topic.id}`);

  const skipped = left(round);
  const cleared = topicCleared(p, topic);
  const cover = coverOf(p, topic);
  const parts = topic.lesson.length;
  const objections = topic.objections.length;
  const asked = Math.min(cover.asked, ENOUGH_ASKED);
  const toDo = [count(parts - cover.parts, 'part'), count(objections - cover.objections, 'objection'), count(ENOUGH_ASKED - asked, 'question')].filter(Boolean);
  const next = nextIn(trackForTopic(topic.id)!, p, audience);
  const line = skipped ? 'You swiped past some. Go back to them, or stop here.'
    : cleared ? 'Read, answered and passed. Today’s cards will bring it back before you forget it.'
      : toDo.length ? `To clear this lesson: ${toDo.join(', ')} to go. Today’s cards will bring them too, if you stop here.`
        : `To clear this lesson, get ${Math.round(SEAL_QUIZ * 100)}% of its questions right. You are at ${Math.round((100 * cover.right) / cover.asked)}%, and the ones you missed come back first.`;
  const more = skipped ? <CardButton onClick={() => go(firstLeft(round))}>Go back to them</CardButton>
    : !cleared ? <CardButton onClick={() => start(newLesson(topic))}>Keep going</CardButton>
      : next && <CardButton asChild><Link replace to={goLink(next)}>Next: {nextTitle(next)}</Link></CardButton>;
  return (
    <RoundScreen label={topic.title} stage={stage} ground={ground} total={round.cards.length} done={behind(round).length} leave={leave} from={round.at} onAt={move} sheet={sheet}>
      {cards}
      <EndCard
        key="finish" title={skipped ? `${count(skipped, 'card')} left` : cleared ? 'Lesson cleared' : 'Further along'} line={line} finale={skipped ? false : undefined}
        tally={[[`${cover.parts}/${parts}`, 'parts read'], [`${cover.objections}/${objections}`, 'objections answered'], [`${asked}/${ENOUGH_ASKED}`, 'questions answered']]}
        sealed={sealedIn(p).filter((t) => !round.had?.includes(t.id))}
        actions={<>{more}<CardButton variant={more ? 'secondary' : 'ink'} onClick={leave}>Done</CardButton></>}
      />
    </RoundScreen>
  );
}
