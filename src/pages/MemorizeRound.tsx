import { CardButton, EndCard } from '../components/Cards';
import { usePassages } from '../components/cardParts';
import Round, { EndActions, useDraw } from '../components/Round';
import { useOptions } from '../components/RoundOptions';
import { citeCard, memoryCards, reciteCard } from '../lib/cards';
import { dueVerses } from '../lib/due';
import { memoryOf, placesFor } from '../lib/memory';
import type { Passage } from '../lib/passages';
import { currentProgress, useProgress } from '../lib/progress';
import { shuffle } from '../lib/shuffle';

/** As many as can be learned at one sitting. The rest wait for another round. */
const MOST = 6;

/** What the learner is memorizing, said until it is right: one passage, those that are due, or any of them. */
export default function MemorizeRound() {
  const all = usePassages();
  // The passages have to be there first, since the cards that ask where words are from are made of them.
  return all === undefined ? <div className="feed round" aria-busy /> : <Passages all={all ?? {}} />;
}

function Passages({ all }: { all: Record<string, Passage> }) {
  const p = useProgress();
  const [params] = useOptions();
  const one = params.get('ref');
  const dueOnly = params.has('due');
  const [cards, again] = useDraw(() => {
    const now = currentProgress();
    const due = dueVerses(now);
    const refs = one ? [one] : dueOnly ? due : [...due, ...shuffle(now.verses.filter((r) => !due.includes(r)))];
    return memoryCards(refs.slice(0, MOST).map((ref) => {
      const m = memoryOf(ref, all);
      const places = m && placesFor(m, now.verses, all);
      return { said: reciteCard(ref), cited: places ? citeCard(m, places) : undefined };
    }));
  }, params.toString());
  const left = one ? 0 : dueVerses(p).length;
  return (
    <Round
      label="Memorize" parent="/verses" cards={cards} practice repeat skippable
      empty={{ title: 'Nothing is due', line: 'What you are learning comes back here when it is time to say it again.' }}
      end={({ right, total, leave }) => (
        <EndCard
          title={left ? 'Round complete' : 'Done for today'}
          line={left ? 'You got every one of these right before the end. There are more waiting.' : 'You got every one right before the end. Come back when it’s due: getting it right again after a few days does more than repeating it now.'}
          tally={[[`${right}/${total}`, 'right the first time']]}
          actions={<EndActions next={left > 0 && <CardButton onClick={again}>{`Next ${Math.min(left, MOST)}`}</CardButton>} leave={leave} />}
        />
      )}
    />
  );
}
