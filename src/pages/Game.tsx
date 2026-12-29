import { Link, useParams } from 'react-router-dom';
import { EndCard } from '../components/Cards';
import Revisit from '../components/Revisit';
import Round, { EndActions, useDraw, type Turn } from '../components/Round';
import type { Topic } from '../content';
import { placed, type Card, type CardOf } from '../lib/cards';
import { HAND } from '../lib/games';
import { orderedTopics, useAudience } from '../lib/profile';
import { progress, useProgress, XP, type Progress } from '../lib/progress';
import { buildRound, mapRound, praise, sortRound, timelineRound } from '../lib/rounds';
import NotFound from './NotFound';

interface GameRules {
  /** Where its best score is kept. */
  key: string;
  label: string;
  draw: (scope: Topic[], p: Progress) => Card[];
  praise: [all: string, most: string, fewer: string];
  line: string;
}

const GAMES: Record<string, GameRules> = {
  'sound-or-weak': { key: 'sort', label: 'Sound or weak?', draw: sortRound, praise: ['Sound judgment', 'Well judged', 'Worth another look'], line: 'A weak argument costs you the hearing your good ones deserve.' },
  build: { key: 'build', label: 'Build the argument', draw: buildRound, praise: ['Every step in place', 'Well reasoned', 'Worth another look'], line: 'An argument you can rebuild is one you can explain.' },
  where: { key: 'map', label: 'Where was it?', draw: mapRound, praise: ['You know the ground', 'Well placed', 'Worth another look'], line: 'Knowing where things happened makes the story easier to hold together.' },
  timeline: { key: 'timeline', label: 'Timeline', draw: timelineRound, praise: ['All in order', 'Well placed', 'Worth another look'], line: 'Knowing what came first shows who could have known what.' },
};

/** In Timeline each event in its place counts, and the best is kept for a single hand. In the others each card counts. */
function scoreOf(game: GameRules, turns: Turn[]): { got: number; of: number; best: number } {
  if (game.key !== 'timeline') {
    const got = turns.filter((t) => t.right).length;
    return { got, of: turns.length, best: got };
  }
  const hands = turns.map((t) => placed(t.card as CardOf<'order'>, t.answer));
  return { got: hands.reduce((a, b) => a + b, 0), of: hands.length * HAND, best: Math.max(...hands) };
}

export default function Game() {
  const name = useParams().game ?? '';
  const game = Object.keys(GAMES).includes(name) && GAMES[name];
  return game ? <GameRound key={game.key} game={game} /> : <NotFound />;
}

function GameRound({ game }: { game: GameRules }) {
  const p = useProgress();
  const audience = useAudience();
  const [cards, again] = useDraw(() => game.draw(orderedTopics(audience), p));
  return (
    <Round
      label={game.label} parent="/play" cards={cards} named
      onDone={({ turns }) => {
        const { got, of, best } = scoreOf(game, turns);
        // Cards that are scheduled for review have already paid for each right answer.
        const paid = turns.some((t) => 'id' in t.card && t.card.id);
        progress.recordGame(game.key, best, (paid ? 0 : got * XP.gameCorrect) + (got === of ? 5 : 0));
      }}
      end={({ turns, leave }) => {
        const { got, of } = scoreOf(game, turns);
        return (
          <EndCard
            title={praise(got / of, game.praise)} line={game.line} actions={<EndActions again={again} leave={leave} />}
            tally={game.key === 'timeline' ? [[`${got}/${of}`, 'in place'], [`${p.games.timeline ?? 0}/${HAND}`, 'your best hand']] : [[`${got}/${of}`, 'right'], [p.games[game.key] ?? 0, 'your best']]}
          >
            {game.key === 'timeline' ? <p><Link replace to="/timeline">See the whole timeline</Link></p> : <Revisit turns={turns} />}
          </EndCard>
        );
      }}
    />
  );
}
