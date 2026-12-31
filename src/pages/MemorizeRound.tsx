import { useRef } from 'react';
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
  return all === undefined ? <div className="feed round" aria-busy /> : <Passages all={all} />;
}

function Passages({ all: loaded }: { all: Record<string, Passage> | null }) {
  const all = loaded ?? {};
  const p = useProgress();
  const [params] = useOptions();
  const one = params.get('ref');
  const dueOnly = params.has('due');
  /** What has come up already in rounds started from this page, so that the next one brings the others. */
  const had = useRef<string[]>([]);
  const [{ cards, dealt, waiting }, again] = useDraw(() => {
    const now = currentProgress();
    // Without its words there is nothing to say.
    const saved = now.verses.filter((r) => memoryOf(r, all));
    const due = dueVerses(now).filter((r) => saved.includes(r));
    const refs = one ? [one].filter((r) => memoryOf(r, all)) : dueOnly ? due : [...due, ...shuffle(saved.filter((r) => !due.includes(r) && !had.current.includes(r)))];
    const dealt = [...had.current, ...refs.slice(0, MOST)];
    const cards = memoryCards(refs.slice(0, MOST).map((ref) => {
      const m = memoryOf(ref, all);
      const places = m && placesFor(m, now.verses, all);
      return { said: reciteCard(ref), cited: places ? citeCard(m, places) : undefined };
    }));
    return { cards, dealt, waiting: refs.slice(MOST) };
  }, params.toString());
  had.current = dealt;
  const left = one ? 0 : dueOnly ? dueVerses(p).length : waiting.length;
  return (
    <Round
      label="Memorize" parent="/verses" cards={cards} practice repeat skippable
      empty={loaded === null ? { title: 'The words could not be loaded', line: 'Try again when you are online.' }
        : one ? { title: 'Not in the app', line: 'The words of this passage are no longer here. You can take it off your list.' }
          : { title: 'Nothing is due', line: 'What you are learning comes back here when it is time to say it again.' }}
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
