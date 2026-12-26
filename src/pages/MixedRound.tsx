import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { EndCard } from '../components/Cards';
import Revisit from '../components/Revisit';
import Round, { EndActions, useDraw } from '../components/Round';
import { dueItems, dueTotal } from '../lib/due';
import { orderedTopics, useAudience } from '../lib/profile';
import { daysPracticed, useProgress } from '../lib/progress';
import { begunIn, mixedRound, praise } from '../lib/rounds';

/** Ten cards of every kind from the lessons begun. The Practice page names the objection it opens with, having shown it. */
export default function MixedRound() {
  const p = useProgress();
  const scope = orderedTopics(useAudience());
  const opening = useRef<string | undefined>(useLocation().state?.opening);
  const [cards, again] = useDraw(() => mixedRound(scope, p, opening.current));
  const another = () => {
    opening.current = undefined;
    again();
  };
  return (
    <Round
      label="A round of everything" parent="/play" cards={cards} named practice skippable
      end={({ right, total, turns, sealed, leave }) => (
        <EndCard
          title={praise(right / total, ['Everything right!', 'Well done', 'Round complete'])} line="Anything you missed comes back first next time. The rest return after a day, then after longer gaps."
          tally={[[`${right}/${total}`, 'right or solid'], [dueTotal(dueItems(begunIn(scope, p), p)), 'due for review'], [`${daysPracticed(p)}/7`, 'days this week']]}
          actions={<EndActions again={another} leave={leave} />} sealed={sealed}
        >
          <Revisit turns={turns} />
        </EndCard>
      )}
    />
  );
}
