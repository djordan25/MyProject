import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon, type EdIconName } from 'editorial-ui';
import type { Topic, Track } from '../content';
import { examNote, examStatus } from '../lib/exam';
import { lessonShare } from '../lib/feed';
import { useKept } from '../lib/kept';
import { bossNote, stepLink, topicCleared, trackPath, type PathStep, type StepState } from '../lib/path';
import { objectionScore, overdueReviews, topicCompletion, topicSealed, useProgress, type Progress } from '../lib/progress';
import Emblem from './Emblem';
import ReadinessRing from './ReadinessRing';
import RefText from './RefText';
import Seal from './Seal';

const percent = (n: number) => `${Math.round(n * 100)}%`;

/** The road beside a row, drawn as traveled above its middle (`up`), below it (`down`), or both. */
const Rail = ({ up, down, children }: { up: boolean; down: boolean; children?: ReactNode }) => (
  <span className={`rail${up ? ' up' : ''}${down ? ' down' : ''}`}>{children}</span>
);

interface StopProps {
  up: boolean;
  down: boolean;
  state: StepState;
  to: string;
  here: boolean;
  topic?: Topic;
  /** For a challenge or the exam: its icon while it is open. */
  gate?: EdIconName;
  title: string;
  note?: ReactNode;
  end?: ReactNode;
}

/** One stop on the road: a lesson marked by its emblem, or the gate of a challenge or the exam. */
function Stop({ up, down, state, to, here, topic, gate, title, note, end }: StopProps) {
  const locked = state === 'locked';
  const body = (
    <>
      <Rail up={up} down={down}>
        <span className={`stop ${state}${gate ? ' gate' : ''}${here ? ' here' : ''}`}>
          {topic ? <Emblem topic={topic} size={34} /> : <EdIcon name={state === 'cleared' ? 'Trophy' : gate!} size="sm" aria-hidden />}
        </span>
      </Rail>
      <span className="stop-body">
        {here && <span className="stop-here">You are here</span>}
        <span className="stop-title">{title}</span>
        {note && <span className="stop-note">{note}</span>}
      </span>
      {locked ? <span className="stop-end"><EdIcon name="Lock" size="xs" aria-hidden /><span className="sr-only">Locked</span></span> : end && <span className="stop-end">{end}</span>}
    </>
  );
  return locked ? <div className="stop-row locked">{body}</div> : <Link to={to} className={`stop-row${here ? ' here' : ''}`}>{body}</Link>;
}

/** What a lesson's stop says of the work done on it, and how far through it the learner is, or once it is cleared its readiness or its seal. */
function lessonNote(p: Progress, topic: Topic): { note?: ReactNode; end: ReactNode } {
  const ids = topic.objections.map((o) => o.id);
  const solid = ids.filter((id) => objectionScore(p, id) === 1).length;
  const best = p.quizBest[topic.id];
  const sealed = topicSealed(p, topic.id, ids);
  const faded = sealed && overdueReviews(p, ids).length > 0;
  const done = [best !== undefined && `Quiz ${percent(best)}`, solid > 0 && `${solid} of ${ids.length} solid`].filter(Boolean).join(' · ');
  return {
    note: faded ? <span className="fading">Seal fading: reviews overdue</span> : done || undefined,
    end: sealed
      ? <span className={faded ? 'seal-faded' : undefined}><Seal size={34} label={faded ? 'Sealed, fading' : 'Sealed'} /></span>
      : <ReadinessRing value={topicCleared(p, topic) ? topicCompletion(p, topic.id, ids) : lessonShare(p, topic)} label={topic.title} />,
  };
}

interface LegProps {
  up: boolean;
  down: boolean;
  /** The mark on the road beside its heading. */
  sign: ReactNode;
  title: string;
  end?: ReactNode;
  locked?: boolean;
  open: boolean;
  onOpen: (open: boolean) => void;
  children: ReactNode;
}

/** A stretch of the road that folds away under its heading. What is folded away is out of the keyboard's reach. */
function Leg({ up, down, sign, title, end, locked = false, open, onOpen, children }: LegProps) {
  const id = useId();
  return (
    <section className={`leg${open ? ' open' : ''}${locked ? ' locked' : ''}`}>
      <h2>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => onOpen(!open)}>
          <Rail up={up} down={down}>{sign}</Rail>
          <span className="leg-title">{title}</span>
          {end && <span className="leg-end">{end}</span>}
          <EdIcon name="ChevronDown" size="sm" aria-hidden />
        </button>
      </h2>
      <div id={id} className="fold"><div inert={!open}>{children}</div></div>
    </section>
  );
}

/**
 * A track as one road: its sections are the legs, and in each the lessons are stops with a challenge as the gate at the
 * end. It is solid as far as the learner has come and dotted beyond. The leg they are on is open, and the others are
 * folded until tapped. `here` is the link of the step to take now.
 */
export default function Road({ track, here }: { track: Track; here?: string }) {
  const p = useProgress();
  const path = trackPath(p, track);
  const steps = path.flat();
  const ahead = steps.findIndex((s) => s.state !== 'cleared');
  const reached = ahead < 0 ? steps.length : ahead;
  // Only what the learner has opened or closed by hand, so that otherwise the open leg moves along with them.
  const [byHand, setByHand] = useKept<Record<string, boolean>>('legs', () => ({}));
  const turn = (leg: string) => (open: boolean) => setByHand((b) => ({ ...b, [leg]: open }));

  const stops = (section: PathStep[]) => (
    <ol>
      {section.map((s) => {
        const n = steps.indexOf(s);
        const common = { up: reached >= n, down: reached > n, state: s.state, to: stepLink(s), here: stepLink(s) === here };
        return (
          <li key={common.to}>
            {s.kind === 'topic'
              ? <Stop {...common} topic={s.topic} title={s.topic.title} {...lessonNote(p, s.topic)} />
              : <Stop {...common} gate="Swords" title="Section challenge" note={s.state === 'locked' ? undefined : bossNote(s)} />}
          </li>
        );
      })}
    </ol>
  );

  const exam = `/exam/${track.id}`;
  const single = track.sections.length === 1;
  const about = single ? [track.sections[0].description] : [track.summary, ...(track.intro ?? [])];
  return (
    <div className="road">
      <Leg up down sign={<span className="sign"><EdIcon name="Flag" size="xs" aria-hidden /></span>} title={`About this ${track.parent ? 'sub-track' : 'track'}`} open={byHand.about ?? false} onOpen={turn('about')}>
        <div className="leg-note">
          <Rail up down />
          <div>
            {about.map((para) => <p key={para}><RefText text={para} /></p>)}
            <p>Steps open in order. To clear a lesson, read it, try every objection and score 80% on its quiz, or score 90% on the quiz alone. It earns its seal once every objection is Solid too.</p>
          </div>
        </div>
      </Leg>
      {single ? stops(path[0]) : track.sections.map((section, i) => {
        const first = steps.indexOf(path[i][0]);
        const cleared = path[i].filter((s) => s.state === 'cleared').length;
        const done = cleared === path[i].length;
        const locked = path[i].every((s) => s.state === 'locked');
        const current = path[i].some((s) => stepLink(s) === here);
        const open = byHand[i] ?? current;
        const begun = reached >= first;
        return (
          <Leg
            key={section.title} up={begun} down={open ? begun : reached >= first + path[i].length} title={section.title} locked={locked} open={open} onOpen={turn(String(i))}
            sign={<span className={`sign${done ? ' cleared' : current ? ' here' : ''}`}>{done ? <EdIcon name="Check" size="xs" aria-hidden /> : i + 1}</span>}
            end={done ? <span className="sr-only">Cleared</span> : locked ? <><EdIcon name="Lock" size="xs" aria-hidden /><span className="sr-only">Locked</span></> : <>{cleared} of {path[i].length}<span className="sr-only"> cleared</span></>}
          >
            <div className="leg-note">
              <Rail up={begun} down={begun} />
              <p>{section.description}{locked && ` Opens after the section ${i} challenge.`}</p>
            </div>
            {stops(path[i])}
          </Leg>
        );
      })}
      <Stop up={ahead < 0} down={false} state={examStatus(p, track).state} to={exam} here={here === exam} gate="GraduationCap" title="Final exam" note={examNote(p, track)} />
    </div>
  );
}
