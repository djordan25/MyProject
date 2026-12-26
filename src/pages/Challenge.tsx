import { Link, useParams } from 'react-router-dom';
import { EdButton, EdIcon } from 'editorial-ui';
import { getTopic, getTrack, type Topic } from '../content';
import { CardButton, EndCard } from '../components/Cards';
import Revisit from '../components/Revisit';
import Round, { EndActions, useDraw } from '../components/Round';
import Seal from '../components/Seal';
import { examStatus } from '../lib/exam';
import { missesAllowed } from '../lib/games';
import { stepLink, stepTitle, trackPath, type BossStep, type PathStep } from '../lib/path';
import { BOSS_PASS, progress, useProgress } from '../lib/progress';
import { challengeRound } from '../lib/rounds';
import NotFound from './NotFound';

/** The section challenge: mixed objections and comebacks from every lesson in a section, in random order. */
export default function Challenge() {
  const { trackId, section } = useParams();
  const p = useProgress();
  const track = getTrack(trackId);
  const steps = track ? trackPath(p, track).flat() : [];
  const index = steps.findIndex((s) => s.kind === 'boss' && s.sectionIndex === Number(section));
  const step = steps[index] as BossStep | undefined;
  if (!track || !step) return <NotFound />;
  if (step.state !== 'locked') return <ChallengeRound key={step.key} step={step} next={steps[index + 1]} />;
  return (
    <>
      <Link to={`/track/${track.id}`} className="back">← {track.title}</Link>
      <h1>Section challenge</h1>
      <section className="card locked-card">
        <span className="lock-tile lg"><EdIcon name="Lock" size="md" aria-hidden /></span>
        <h2>Clear every topic in “{step.section.title}” first</h2>
        <p className="muted">The challenge mixes objections from the whole section, so it opens once each topic is cleared.</p>
        <div className="row center"><EdButton asChild variant="primary"><Link to={`/track/${track.id}`}>Back to the path</Link></EdButton></div>
      </section>
    </>
  );
}

function ChallengeRound({ step, next }: { step: BossStep; next?: PathStep }) {
  const p = useProgress();
  const [cards, again] = useDraw(() => challengeRound(step.section.topicIds.map((id) => getTopic(id)).filter((t): t is Topic => Boolean(t))));
  const allowed = missesAllowed(cards.length, BOSS_PASS);
  const missesIn = (turns: readonly { right: boolean }[]) => turns.filter((t) => !t.right).length;
  const out = (turns: readonly { right: boolean }[]) => missesIn(turns) > allowed;
  return (
    <Round
      label="Section challenge" parent={`/track/${step.track.id}`} cards={cards} named over={out}
      intro={{ icon: 'Swords', title: 'Section challenge', line: `${cards.length} objections and comebacks from “${step.section.title},” in random order. You may miss ${allowed}.` }}
      status={(turns) => {
        const left = Math.max(0, allowed - missesIn(turns));
        return <span className="rlives" role="img" aria-label={`${left} of ${allowed} misses left`}>{Array.from({ length: allowed }, (_, n) => <EdIcon key={n} name="Heart" size="sm" className={n < left ? 'on' : 'off'} aria-hidden />)}</span>;
      }}
      onDone={({ right, total }) => progress.recordBoss(step.key, right / total)}
      end={({ turns, right, total, leave }) => {
        const passed = !out(turns);
        const section = passed && next && next.state !== 'locked';
        const exam = passed && !next && examStatus(p, step.track).state === 'open';
        const onward =
          section ? <CardButton asChild><Link replace to={stepLink(next)}>Next: {stepTitle(next)}</Link></CardButton>
            : exam && <CardButton asChild><Link replace to={`/exam/${step.track.id}`}>Next: the final exam</Link></CardButton>;
        return (
          <EndCard
            art={passed && <Seal tone="track" size={88} label="Section seal" />} title={passed ? 'Challenge passed' : 'Not this time'}
            line={passed ? `You answered a mixed run from the whole section.${section ? ' The next section is open.' : exam ? ' The final exam is open.' : ''}` : `You may miss ${allowed} of ${total}. Look again at the answers you missed, then try a fresh draw.`}
            tally={[[`${right}/${total}`, 'right'], [`${Math.round(BOSS_PASS * 100)}%`, 'to pass']]} actions={<EndActions next={onward} again={again} won={passed} leave={leave} />}
          >
            {!passed && <Revisit turns={turns} />}
          </EndCard>
        );
      }}
    />
  );
}
