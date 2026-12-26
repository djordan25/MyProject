import { EndCard } from '../components/Cards';
import Round, { EndActions, useDraw } from '../components/Round';
import { useOptions } from '../components/RoundOptions';
import { reciteCard } from '../lib/cards';
import { isDue, useProgress } from '../lib/progress';
import { verseId } from '../lib/verses';

/** The learner's memory verses, said with less and less help: one of them, those that are due, or all. */
export default function VerseRound() {
  const p = useProgress();
  const [params] = useOptions();
  const one = params.get('ref');
  const [cards] = useDraw(() => {
    const refs = one ? [one] : params.has('due') ? p.verses.filter((r) => isDue(p, verseId(r))) : p.verses;
    return refs.map(reciteCard);
  }, params.toString());
  return (
    <Round
      label="Memory verses" parent="/verses" cards={cards} practice skippable
      empty={{ title: 'Nothing is due', line: 'Your verses come back here when it is time to say them again.' }}
      end={({ right, total, leave }) => (
        <EndCard title="Round complete" line="Each verse comes back for review based on how confident you said you were." tally={[[`${right}/${total}`, 'solid']]} actions={<EndActions leave={leave} />} />
      )}
    />
  );
}
