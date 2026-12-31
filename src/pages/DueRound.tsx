import { useParams } from 'react-router-dom';
import { getTrack, ownTopics, topics, type Track } from '../content';
import { EndCard } from '../components/Cards';
import ReminderCard from '../components/ReminderCard';
import Round, { EndActions, useDraw } from '../components/Round';
import { reciteCard } from '../lib/cards';
import { dueItems, dueLabel, dueTotal, dueVerses } from '../lib/due';
import { daysPracticed, useProgress } from '../lib/progress';
import { dueCards } from '../lib/rounds';
import { buildDueSession, DUE_ROUND } from '../lib/session';
import NotFound from './NotFound';

/** A round of only what is due, in one track or (with no track) in all of them, and what is being memorized. Reached from the Progress page. */
export default function DueRound() {
  const { trackId } = useParams();
  const track = getTrack(trackId);
  return trackId && !track ? <NotFound /> : <Reviews key={trackId ?? 'all'} track={track} />;
}

function Reviews({ track }: { track?: Track }) {
  const p = useProgress();
  const scope = track ? ownTopics(track) : topics;
  const verses = track ? [] : dueVerses(p);
  const [cards, again] = useDraw(() => [...dueCards(buildDueSession(scope, p)), ...verses.slice(0, DUE_ROUND.verses).map(reciteCard)]);
  const left = dueItems(scope, p);
  const more = dueTotal(left) + verses.length > 0;
  return (
    <Round
      label={track ? `Reviews: ${track.title}` : 'Reviews'} parent="/progress" cards={cards} named practice skippable
      empty={{ title: 'Nothing is due', line: `${track ? `Everything you have practiced in ${track.title}` : 'Everything you have practiced'} is up to date. It comes back here when it is time to review it.` }}
      end={({ right, total, sealed, leave }) => (
        <EndCard
          title={more ? 'Round complete' : 'All caught up'} line={more ? `Still due: ${dueLabel(left, verses.length)}. Anything you missed stays here until you get it right.` : 'Nothing else is due here.'}
          tally={[[total, 'reviewed'], [right, 'right or solid'], [`${daysPracticed(p)}/7`, 'days this week']]} actions={<EndActions again={more ? again : undefined} leave={leave} />} sealed={sealed}
        >
          <ReminderCard offer />
        </EndCard>
      )}
    />
  );
}
