import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { EdAnswerGroup, EdAnswerOption, EdButton, EdIcon } from 'editorial-ui';
import { topics, type QuizQuestion, type Topic } from '../content';
import { XP, currentProgress, progress, useProgress } from '../lib/progress';
import { argumentsOf, gapQuestion, type GapQuestion } from '../lib/games';
import { sectionChecks, type Visuals } from '../lib/lessonSteps';
import { drawQuestions, shuffleOptions } from '../lib/quizDraw';
import { buzz } from '../lib/haptics';
import ArgumentDiagram from './ArgumentDiagram';
import Emblem from './Emblem';
import LessonBody from './LessonBody';
import RefText from './RefText';

type Screen =
  | { kind: 'section'; index: number }
  | { kind: 'quiz'; index: number; q: QuizQuestion }
  | { kind: 'gap'; index: number; q: GapQuestion }
  | { kind: 'recap' };

/** The lesson's sections, each with a check on it, and a recap at the end. */
function screensOf(topic: Topic): Screen[] {
  const checks = sectionChecks(topic);
  const all = argumentsOf(topics);
  return [
    ...topic.lesson.flatMap((s, index): Screen[] => {
      const arg = all.find((a) => a.topic.id === topic.id && a.heading === s.heading);
      // A different question each visit where the section has several, missed and unseen ones first, options shuffled.
      const pick = drawQuestions(checks[index], 1, currentProgress())[0];
      const check: Screen[] = pick ? [{ kind: 'quiz', index, q: shuffleOptions(pick) }] : arg ? [{ kind: 'gap', index, q: gapQuestion(arg, all) }] : [];
      return [{ kind: 'section', index }, ...check];
    }),
    { kind: 'recap' },
  ];
}

/** How far through a lesson the learner is. */
interface Place {
  screens: Screen[];
  at: number;
  picked: number | null;
  right: number;
}
/** Where each lesson was left, so that a look at another tab, or a round, does not start it again. */
const places = new Map<string, Place>();

/**
 * A lesson as a run of short steps: one section to a screen, a quick check after it, and a recap at the end.
 * Reaching the recap marks the lesson read.
 */
export default function LessonSteps({ topic, visuals }: { topic: Topic; visuals: Visuals }) {
  const p = useProgress();
  const wasRead = useRef(!!p.lessonsRead[topic.id]);
  // A finished lesson opens on its recap only from its own tabs or by going back. Otherwise it starts again.
  const how = useNavigationType();
  const { state } = useLocation();
  const [place, setPlace] = useState<Place>(() => {
    const left = places.get(topic.id);
    return left && (how === 'POP' || state === 'tab' || left.screens[left.at].kind !== 'recap') ? left : { screens: screensOf(topic), at: 0, picked: null, right: 0 };
  });
  useEffect(() => void places.set(topic.id, place), [topic.id, place]);
  const { screens, at, picked, right } = place;
  const top = useRef<HTMLDivElement>(null);
  const asks = useId();
  const screen = screens[at];
  const asked = screens.filter((s) => s.kind === 'quiz' || s.kind === 'gap').length;

  useEffect(() => {
    if (screen.kind === 'recap') progress.markLessonRead(topic.id);
  }, [screen.kind, topic.id]);

  const go = (to: number) => {
    setPlace({ ...place, at: to, picked: null });
    top.current?.scrollIntoView({ block: 'start' });
  };
  const choose = (n: number, answer: number) => {
    if (picked !== null) return;
    setPlace({ ...place, picked: n, right: right + (n === answer ? 1 : 0) });
    if (screen.kind === 'quiz') progress.recordAnswer(screen.q.id, n === answer);
    buzz(n === answer ? 'success' : 'miss');
  };

  const nav = (canNext = true, label = 'Next') => (
    <div className="row between step-nav">
      <EdButton variant="ghost" onClick={() => go(at - 1)} disabled={at === 0} leadingIcon={<EdIcon name="ArrowLeft" size="sm" />}>Back</EdButton>
      <EdButton variant="primary" onClick={() => go(at + 1)} disabled={!canNext} trailingIcon={<EdIcon name="ArrowRight" size="sm" />}>{label}</EdButton>
    </div>
  );
  const options = (opts: string[], answer: number, whys: (string | undefined)[] = []) => (
    <EdAnswerGroup aria-labelledby={asks}>
      {opts.map((opt, n) => (
        <EdAnswerOption key={opt} label={opt} detail={picked !== null ? whys[n] : undefined} state={picked === null ? 'open' : n === answer ? 'right' : n === picked ? 'wrong' : 'dimmed'} onClick={() => choose(n, answer)} />
      ))}
    </EdAnswerGroup>
  );

  return (
    <div ref={top} className="lesson-steps">
      <div className="step-bar" role="progressbar" aria-label="Lesson progress" aria-valuemin={0} aria-valuemax={screens.length} aria-valuenow={at + 1} aria-valuetext={`Step ${at + 1} of ${screens.length}`}>
        {screens.map((s, n) => <i key={n} className={`${n < at || screen.kind === 'recap' ? 'past' : n === at ? 'now' : ''}${s.kind === 'section' || s.kind === 'recap' ? '' : ' check'}`} />)}
      </div>
      {screen.kind === 'section' && (
        <section className="card lesson step">
          <div className="eyebrow">Part {screen.index + 1} of {topic.lesson.length}</div>
          <h2>{topic.lesson[screen.index].heading}</h2>
          <LessonBody topic={topic} section={topic.lesson[screen.index]} index={screen.index} visuals={visuals} />
          {nav()}
        </section>
      )}
      {screen.kind === 'quiz' && (
        <section className="card quiz step">
          <div className="eyebrow">Quick check · {topic.lesson[screen.index].heading}</div>
          <p id={asks} className="claim">{screen.q.question}</p>
          {options(screen.q.options, screen.q.answer)}
          {picked !== null && (
            <div className="reveal"><p><strong>{picked === screen.q.answer ? 'Correct.' : 'Not quite.'}</strong> <RefText text={screen.q.explanation} /></p></div>
          )}
          {nav(picked !== null)}
        </section>
      )}
      {screen.kind === 'gap' && (
        <section className="card quiz step">
          <div className="eyebrow">Quick check · rebuild the argument</div>
          <p id={asks} className="muted">One step is missing. Choose the {screen.q.gap === screen.q.argument.steps.length - 1 ? 'conclusion' : 'premise'} that completes it.</p>
          <ArgumentDiagram
            steps={screen.q.argument.steps}
            stepClass={(n) => (n === screen.q.gap ? (picked !== null ? 'filled' : 'gap') : undefined)}
            renderStep={(step, n) => (n === screen.q.gap && picked === null ? <span className="arg-missing" aria-label="Missing step">?</span> : <RefText text={step} />)}
          />
          {options(screen.q.options, screen.q.answer, screen.q.whys)}
          {picked !== null && <div className="reveal"><p><strong>{picked === screen.q.answer ? 'Correct.' : 'Not quite.'}</strong> The argument is complete above.</p></div>}
          {nav(picked !== null)}
        </section>
      )}
      {screen.kind === 'recap' && (
        <section className="card recap step">
          <Emblem topic={topic} size={96} />
          <div className="eyebrow">Lesson complete</div>
          <h2>{topic.title}</h2>
          <p className="recap-score mono">
            {asked > 0 && <span>{right} of {asked} checks right</span>}
            {!wasRead.current && <span className="gain">+{XP.lesson} points</span>}
          </p>
          {topic.lesson.some((s) => s.keyLine) && (
            <>
              <h3>What to carry away</h3>
              <ol className="recap-lines">
                {topic.lesson.filter((s) => s.keyLine).map((s) => <li key={s.heading}><RefText text={s.keyLine!} /></li>)}
              </ol>
            </>
          )}
          <div className="row center">
            <EdButton asChild variant="primary"><Link to={`/practice?topic=${topic.id}`}>Practice the objections <EdIcon name="ArrowRight" size="sm" aria-hidden /></Link></EdButton>
            <EdButton asChild variant="secondary"><Link to={`/quiz?topic=${topic.id}`}>Take the quiz</Link></EdButton>
          </div>
          {topic.furtherReading && (
            <details className="recap-reading">
              <summary>Further reading</summary>
              <ul>{topic.furtherReading.map((r) => <li key={r}>{r}</li>)}</ul>
            </details>
          )}
          <p><button type="button" className="link-btn" onClick={() => go(0)}>Go through it again</button></p>
        </section>
      )}
    </div>
  );
}
