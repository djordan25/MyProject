import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdAnswerGroup, EdAnswerOption, EdIcon, EdSwipeCard, EdTextField } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import type { Verdict } from '../content/games';
import { isReturn, placed, suggestFromPoints, wasRight, type CardOf } from '../lib/cards';
import { openingSpeech, say, sayCard } from '../lib/cardSpeech';
import { snippet } from '../lib/games';
import { KIND_LABEL, parseRef } from '../lib/references';
import { spoken } from '../lib/spoken';
import { hasWays, saidIn, way, WAYS } from '../lib/ways';
import ArgumentDiagram from './ArgumentDiagram';
import {
  CardButton, Confirm, Draft, Foot, Gap, Hint, Next, NoText, Pair, Quiet, Rate, Shell, Skip, stateOf, Toggle, toneOf, useAnswerShown, usePassage, Why, type CardProps,
} from './cardParts';
import Emblem from './Emblem';
import Finale from './Finale';
import MapGround from './MapGround';
import { CiteCard, ReciteCard } from './MemoryCards';
import NotSaved from './NotSaved';
import RadioChips from './RadioChips';
import RefText from './RefText';

export { CardButton, isStrong, toneOf, type CardProps, type Ground } from './cardParts';

/* ---------- Cards the learner answers aloud and rates ---------- */

/** Long answers open with their first sentences, so that the reply and its key points fit on a screen. */
const LONG = 430;

function Reply({ text, children }: { text: string; children?: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // The button that opens the rest is gone once it has, so the keyboard goes to the words.
  useEffect(() => {
    if (opened) box.current?.focus({ preventScroll: true });
  }, [opened]);
  const all = opened || text.length <= LONG;
  return (
    <div ref={box} tabIndex={-1} className={`freply fanswer${children ? ' judged' : ''}`}>
      {children}
      <RefText text={all ? text : snippet(text, 220, LONG)} />
      {!all && <> <button type="button" className="fmore" onClick={() => setOpened(true)}>Read all of it</button></>}
    </div>
  );
}

function ObjectionCard(props: CardProps<CardOf<'objection'>>) {
  const { card, answer, onSkip, onMore } = props;
  const { shown, hidden, show, hide } = useAnswerShown(answer !== undefined);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [made, setMade] = useState<number[]>([]);
  const said = way.use();
  const text = saidIn(said, card.id, card.answer);
  const mine = draft.trim();
  const ticks = onMore !== undefined && answer === undefined;
  const opening = openingSpeech(card);
  const heard = text !== card.answer ? sayCard(text) : card.after ? opening && sayCard(text) : say(spoken.answer({ response: text }));
  const retry = () => {
    hide();
    setDraft('');
    setMade([]);
  };
  const foot = (
    <>
      <Rate
        {...props} shown={shown} full={onMore !== undefined} suggested={suggestFromPoints(made.length, card.points.length)} ask={ticks && card.points.length ? 'Tap the points you made, then rate it.' : undefined}
        todo={typing ? 'Write it the way you’d say it to a friend.' : hidden ? 'Now say it from memory, out loud if you can.' : 'What would you say? Try it out loud.'}
      >
        {onMore && !typing ? (
          <Pair>
            <Quiet leadingIcon={<EdIcon name="PenLine" size="sm" aria-hidden />} onClick={() => setTyping(true)}>Type it</Quiet>
            {onSkip && <Hint onClick={onSkip}>Skip</Hint>}
          </Pair>
        ) : <Skip onSkip={onSkip} />}
      </Rate>
      <Toggle key="toggle" shown={shown} onShow={show} onHide={retry}>{mine ? 'Compare with a strong answer' : hidden ? 'Show it again' : 'Show a strong answer'}</Toggle>
    </>
  );
  return (
    <Shell {...props} actions={foot} speech={shown ? heard ?? null : hidden && opening ? { ...opening, quiet: true } : undefined}>
      {card.after && !shown && <p className="freply">They said “{card.after.replace(/\.$/, '')}” and they’re not done.</p>}
      <p data-ed-glide="resize" className={`fbubble${shown || typing ? ' small' : card.says.length > 90 ? ' long' : ''}`}><span>{card.says}</span></p>
      {typing && !shown && <Draft label="Your reply" value={draft} onChange={setDraft} />}
      {shown && (
        <>
          {mine && <p className="fmine fanswer"><strong>You:</strong> {mine}</p>}
          {hasWays(card.id) && <div className="fways fanswer"><RadioChips label="How it is said" value={said} onChange={way.set} options={WAYS} /></div>}
          <Reply key={said} text={text} />
          {card.points.length > 0 && (
            <ul className="fkeys fanswer" data-ed-glide="items">
              {card.points.map((k, i) => {
                const on = made.includes(i);
                const point = <span><RefText text={k} /></span>;
                return (
                  <li key={k}>
                    {ticks ? <Tick on={on} onToggle={() => setMade(on ? made.filter((x) => x !== i) : [...made, i])}>{point}</Tick>
                      : <><EdIcon name="Check" size="sm" aria-hidden className={made.length && !on ? 'off' : undefined} />{point}</>}
                  </li>
                );
              })}
            </ul>
          )}
          {onMore && <p className="fanswer"><button type="button" className="fmore" onClick={() => onMore(card)}>Sources and more on this</button></p>}
        </>
      )}
    </Shell>
  );
}

/** A line that can be ticked. Not a button, because the line may hold citations that open on their own. */
function Tick({ on, onToggle, children }: { on: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div
      role="checkbox" aria-checked={on} tabIndex={0} className="ftick"
      onClick={(e) => { if (!(e.target as Element).closest('button')) onToggle(); }}
      onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); onToggle(); } }}
    >
      <i>{on && <EdIcon name="Check" size="xs" aria-hidden />}</i>
      {children}
    </div>
  );
}

/* ---------- Reading cards ---------- */

function IdeaCard(props: CardProps<CardOf<'idea'>>) {
  const { card, onNext } = props;
  const topic = getTopic(card.topicId);
  return (
    <Shell {...props} actions={<KeepReading onNext={onNext} />}>
      {topic && <div className="fart"><Emblem topic={topic} size={240} /></div>}
      <h2>{card.title}</h2>
      <p className="flead"><RefText text={card.line} /></p>
    </Shell>
  );
}

const KeepReading = ({ onNext }: { onNext: () => void }) => <Hint onClick={onNext}>Swipe up to read on</Hint>;

/** The foot of a reading card. The last one in a part opens the rest of what the lesson says there. */
function ReadFoot({ card, onNext, onRead }: CardProps<CardOf<'read'> | CardOf<'scripture'>>) {
  const topic = getTopic(card.topicId);
  const place = <p className="fplace">{card.n} of {card.of}</p>;
  if (card.n < card.of || !topic) return <>{place}<KeepReading onNext={onNext} /></>;
  return (
    <>
      {place}
      <Next onNext={onNext} />
      <CardButton variant="secondary" onClick={() => onRead?.(topic, card.section)}>Go deeper</CardButton>
    </>
  );
}

function ReadCard(props: CardProps<CardOf<'read'>>) {
  const { card } = props;
  return (
    <Shell {...props} actions={<ReadFoot {...props} card={card} />}>
      <p className={`fread${card.text.length > 250 ? ' long' : ''}`}><RefText text={card.text} /></p>
    </Shell>
  );
}

/** Scripture on a card of its own: one verse, or words the lesson quotes. Its source is always named. */
function ScriptureCard(props: CardProps<CardOf<'scripture'>>) {
  const { card } = props;
  const passage = usePassage('ref' in card ? card.ref : undefined);
  const cite = 'ref' in card ? card.ref.replace(/\d+:.*$/, card.verse) : card.cite;
  const text = 'ref' in card ? passage?.v?.find(([n]) => n === card.verse)?.[1] ?? '' : `“${card.quote}”`;
  const kind = parseRef(cite.split(/[;,]/)[0])?.kind;
  return (
    <Shell {...props} actions={<ReadFoot {...props} card={card} />} speech={'ref' in card ? sayCard(text) ?? null : undefined}>
      {kind && <p className="ffrom">{kind === 'bible' || kind === 'quran' ? `The ${KIND_LABEL[kind]}` : KIND_LABEL[kind]}</p>}
      {passage === null ? <NoText /> : <p className={`fverse${text.length > 210 ? ' long' : ''}`}>{text}</p>}
      <p className="fcite"><RefText text={cite} />{passage && <span>{passage.src.replace(/^Quran · /, '')}</span>}</p>
    </Shell>
  );
}

/* ---------- Cards with a right answer ---------- */

function ChoiceCard(props: CardProps<CardOf<'choice'>>) {
  const asked = useId();
  const { card, answer, blind, onAnswer } = props;
  const [picked, setPicked] = useState<number>();
  const done = answer !== undefined;
  const foot = blind ? <Confirm disabled={picked === undefined} onClick={() => picked !== undefined && onAnswer(picked)} /> : <Foot {...props} />;
  return (
    <Shell {...props} actions={foot}>
      {card.claim && <p className="flead">“{card.claim}”</p>}
      <h2 id={asked}>{card.question}</h2>
      <EdAnswerGroup aria-labelledby={asked}>
        {card.options.map((o, n) => (
          <EdAnswerOption key={o} label={o} state={stateOf(done, n === card.answer, n === answer)} {...(blind && { 'aria-pressed': n === picked })} onClick={() => (blind ? setPicked(n) : onAnswer(n))} />
        ))}
      </EdAnswerGroup>
      {done && <Why card={card} answer={answer}><RefText text={card.why} /></Why>}
    </Shell>
  );
}

const VERDICT: { id: Verdict; label: string; detail: string }[] = [
  { id: 'sound', label: 'Use it', detail: 'Accurate as stated' },
  { id: 'overstated', label: 'Overstated', detail: 'Some truth, but it claims too much' },
  { id: 'avoid', label: 'Leave it alone', detail: 'It won’t stand up' },
];

function JudgeCard(props: CardProps<CardOf<'judge'>>) {
  const asked = useId();
  const { card, answer, onAnswer } = props;
  const done = answer !== undefined;
  return (
    <Shell {...props} actions={<Foot {...props} />}>
      <h2 id={asked} className="fclaim">“{card.claim}”</h2>
      <EdAnswerGroup aria-labelledby={asked}>{VERDICT.map((v) => <EdAnswerOption key={v.id} label={v.label} detail={v.detail} state={stateOf(done, v.id === card.verdict, v.id === answer)} onClick={() => onAnswer(v.id)} />)}</EdAnswerGroup>
      {done && <Why card={card} answer={answer}><RefText text={card.why} /></Why>}
    </Shell>
  );
}

function VerseCard(props: CardProps<CardOf<'verse'>>) {
  const { card, answer, onAnswer, onNext, onSkip } = props;
  const done = answer !== undefined;
  const word = card.options[card.answer];
  const right = wasRight(card, answer);
  const passage = usePassage(card.ref);
  const actions = done ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{right ? 'That’s it.' : `Not “${card.options[answer as number]}.”${isReturn(card) ? '' : ' It will come back.'}`}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      <EdAnswerGroup layout="tiles" aria-label="Words">{card.options.map((o, n) => <EdAnswerOption key={o} label={o} onClick={() => onAnswer(n)} />)}</EdAnswerGroup>
      <Skip onSkip={onSkip} />
    </>
  );
  return (
    <Shell {...props} actions={actions} speech={done && passage ? say(spoken.passage(card.ref, passage)) : undefined}>
      <p className="fverse">
        “{card.text.split(/\{.+?\}/).flatMap((part, i): ReactNode[] => (i ? [<Gap key={i} word={done ? word : undefined} />, part] : [part]))}”
      </p>
      <p>{card.ref}, Berean Standard Bible</p>
    </Shell>
  );
}

/** A word to supply from memory. In an exam its first letter is always given, so that a fair synonym is not marked wrong. */
function GapCard(props: CardProps<CardOf<'gap'>>) {
  const { card, answer, blind = false, onAnswer, onNext, onSkip } = props;
  const [typed, setTyped] = useState('');
  const [hint, setHint] = useState(blind);
  const form = useId();
  const word = typed.trim();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (word) onAnswer(word);
  };
  const actions = answer !== undefined ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{wasRight(card, answer) ? 'That’s it.' : `${answer ? `Not “${answer}.”` : 'There it is.'} It will come back.`}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      {blind ? <Confirm type="submit" form={form} disabled={!word} /> : <CardButton type="submit" form={form} disabled={!word}>Check</CardButton>}
      <Pair>
        {!hint && <Quiet onClick={() => setHint(true)}>First letter</Quiet>}
        <Quiet onClick={() => onAnswer('')}>{blind ? 'Skip' : 'Show me'}</Quiet>
      </Pair>
      {!blind && <Skip onSkip={onSkip} />}
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <p className="ffrom">{card.title}</p>
      <p className="fverse">{card.before}<Gap word={answer === undefined ? undefined : card.word} first={hint ? card.word[0] : undefined} />{card.after}</p>
      {answer === undefined && (
        <form id={form} onSubmit={submit}>
          <EdTextField label="The missing word" visuallyHidden fullWidth size="lg" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="done" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="The missing word" />
        </form>
      )}
    </Shell>
  );
}

/** What they say, and which of several replies answers it. Answered, the reply itself takes the place of the choices. */
function ReplyCard(props: CardProps<CardOf<'reply'>>) {
  const asked = useId();
  const { card, answer, onAnswer } = props;
  const done = answer !== undefined;
  const right = wasRight(card, answer);
  return (
    <Shell {...props} actions={<Foot {...props} />}>
      {card.earlier && !done && <p className="fearlier">Earlier they said: “{card.earlier}”</p>}
      <p data-ed-glide="resize" className={`fbubble${done || card.says.length > 70 ? ' small' : ' long'}`}><span>{card.says}</span></p>
      {!done && <p id={asked} className="fask">Which is the best reply?</p>}
      {!(done && (right || answer === -1)) && (
        <EdAnswerGroup aria-labelledby={asked} aria-label="Replies">
          {card.options.map((o, n) => (!done || n === answer) && <EdAnswerOption key={o} label={o} state={done ? 'wrong' : 'open'} onClick={() => onAnswer(n)} />)}
        </EdAnswerGroup>
      )}
      {done && <Reply text={card.full}><strong role="status">{right && <EdIcon name="Check" size="sm" aria-hidden />}{right ? 'Right.' : answer === -1 ? 'Out of time. A strong reply:' : 'Not quite. A stronger reply:'}</strong></Reply>}
    </Shell>
  );
}

/** An argument with a step missing. Answered, the step is in its place and only a wrong choice stays, with what is wrong with it. */
function BuildCard(props: CardProps<CardOf<'build'>>) {
  const asked = useId();
  const { card, answer, onAnswer } = props;
  const done = answer !== undefined;
  const last = card.gap === card.steps.length - 1;
  return (
    <Shell {...props} actions={<Foot {...props} />}>
      <h2 id={asked} className="fsmall">Which {last ? 'conclusion follows' : 'premise is missing'}?</h2>
      <ArgumentDiagram
        steps={card.steps}
        stepClass={(n) => (n === card.gap ? (done ? 'filled' : 'gap') : undefined)}
        renderStep={(step, n) => (n === card.gap && !done ? <span className="arg-missing" aria-label="Missing step">?</span> : <RefText text={step} />)}
      />
      {!(done && answer === card.answer) && (
        <EdAnswerGroup aria-labelledby={asked}>
          {card.options.map((o, n) => (!done || n === answer) && <EdAnswerOption key={o} label={o} detail={done ? card.whys[n] : undefined} state={done ? 'wrong' : 'open'} onClick={() => onAnswer(n)} />)}
        </EdAnswerGroup>
      )}
      {done && <Why card={card} answer={answer}>{answer === card.answer ? 'Each step now leads to the next.' : 'The missing step is marked above.'}</Why>}
    </Shell>
  );
}

function PlaceCard(props: CardProps<CardOf<'place'>>) {
  const asked = useId();
  const { card: { view, clue, fact, options, answer: at }, answer, onAnswer, onNext, onSkip } = props;
  const { u } = view;
  const name = options[at];
  const done = answer !== undefined;
  // Told by what happened there, a place is only marked once it has been named.
  const mark = done || !clue ? view.pins.find((pin) => pin.place.name === name) : undefined;
  const actions = done ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{answer === at ? `That’s it: ${name}.` : `Not ${options[answer as number]}. This is ${name}.`}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      <EdAnswerGroup layout="tiles" aria-labelledby={asked}>{options.map((o, n) => <EdAnswerOption key={o} label={o} onClick={() => onAnswer(n)} />)}</EdAnswerGroup>
      <Skip onSkip={onSkip} />
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <h2 id={asked}>{clue ? 'Which place is this?' : 'Which place is marked?'}</h2>
      {clue && <p className="flead">{clue}</p>}
      <figure className="lesson-map fmap">
        <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="img" aria-label={mark ? 'A map of the region with one place marked' : 'A map of the region'}>
          <MapGround view={view} />
          {view.pins.filter((pin) => pin !== mark).map((pin) => <circle key={pin.place.name} className="map-other" cx={pin.x} cy={pin.y} r={1.1 * u} />)}
          {mark && <circle className="map-ring" cx={mark.x} cy={mark.y} r={4.2 * u} strokeWidth={0.7 * u} />}
          {mark && <circle className="map-dot" cx={mark.x} cy={mark.y} r={1.8 * u} />}
        </svg>
      </figure>
      {done && fact ? !clue && <p className="fwhy">{fact}</p> : <p className="fnote">{mark ? 'The gray dots are other places in the same lesson.' : 'It is one of the gray dots, each a place in the same lesson.'}</p>}
    </Shell>
  );
}

/** Things to number in order by tapping them. Checked, they move into the right order and say when they happened. */
function OrderCard(props: CardProps<CardOf<'order'>>) {
  const { card, answer, blind = false, onAnswer, onNext, onSkip } = props;
  const [picked, setPicked] = useState<number[]>([]);
  const done = answer !== undefined;
  const mine = done ? String(answer).split(',').map(Number) : picked;
  const tap = (i: number) => {
    if (picked.includes(i)) return setPicked(picked.filter((x) => x !== i));
    const next = [...picked, i];
    // The last one can only go in one place.
    setPicked(next.length === card.items.length - 1 ? [...next, card.shown.find((x) => !next.includes(x))!] : next);
  };
  const ready = picked.length === card.items.length;
  const submit = () => onAnswer(picked.join());
  const right = done ? placed(card, answer) : 0;
  const actions = done ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{right === card.items.length ? 'All in order.' : `${right} of ${card.items.length} in the right place.`}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      {blind ? <Confirm disabled={!ready} onClick={submit} /> : <CardButton disabled={!ready} onClick={submit}>Check</CardButton>}
      <Skip onSkip={onSkip} />
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <h2 className="fsmall">{card.ask}</h2>
      <ol className="forder" data-ed-glide="items">
        {(done ? card.items.map((_, i) => i) : card.shown).map((i) => {
          const { text, note } = card.items[i];
          const at = mine.indexOf(i);
          return (
            <li key={i}>
              <button type="button" className={done ? (at === i ? 'right' : 'wrong') : undefined} aria-disabled={done || undefined} aria-pressed={done ? undefined : at >= 0} onClick={() => !done && tap(i)}>
                <b>{done ? i + 1 : at >= 0 ? at + 1 : ''}</b>
                <span>{text}{done && note && <small>{note}</small>}</span>
                {done && <EdIcon name={at === i ? 'Check' : 'X'} size="sm" label={at === i ? 'In the right place' : `You put it ${at + 1}`} />}
              </button>
            </li>
          );
        })}
      </ol>
      {!done && <p className="fnote">Tap them in order. Tap one again to take it back.</p>}
    </Shell>
  );
}

function StepCard(props: CardProps<CardOf<'step'>>) {
  const { card, onNext } = props;
  const actions = (
    <>
      <CardButton asChild><Link to={card.to}>{card.button}</Link></CardButton>
      <CardButton variant="secondary" onClick={onNext}>Later</CardButton>
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <EdIcon name={card.to.startsWith('/exam') ? 'GraduationCap' : 'Swords'} size="xl" aria-hidden />
      <h2>{card.title}</h2>
      <p className="flead">{card.line}</p>
    </Shell>
  );
}

export default function CardView(props: CardProps) {
  const { card } = props;
  switch (card.kind) {
    case 'objection': return <ObjectionCard {...props} card={card} />;
    case 'recite': return <ReciteCard {...props} card={card} />;
    case 'cite': return <CiteCard {...props} card={card} />;
    case 'idea': return <IdeaCard {...props} card={card} />;
    case 'read': return <ReadCard {...props} card={card} />;
    case 'scripture': return <ScriptureCard {...props} card={card} />;
    case 'choice': return <ChoiceCard {...props} card={card} />;
    case 'judge': return <JudgeCard {...props} card={card} />;
    case 'verse': return <VerseCard {...props} card={card} />;
    case 'reply': return <ReplyCard {...props} card={card} />;
    case 'build': return <BuildCard {...props} card={card} />;
    case 'place': return <PlaceCard {...props} card={card} />;
    case 'gap': return <GapCard {...props} card={card} />;
    case 'order': return <OrderCard {...props} card={card} />;
    case 'step': return <StepCard {...props} card={card} />;
  }
}

export interface EndCardProps {
  /** The seal that a section or an exam is passed with, in place of the usual one. Or false: nothing was finished, so nothing is stamped. */
  finale?: 'track' | false;
  title: string;
  line?: ReactNode;
  tally?: [value: ReactNode, what: string][];
  actions: ReactNode;
  /** Lessons that earned their seal in the round, which is shown over the title. */
  sealed?: Topic[];
  children?: ReactNode;
}

/** The card a round ends on: how it went, then what to do next. */
export function EndCard({ finale, title, line, tally, actions, sealed = [], children }: EndCardProps) {
  return (
    <EdSwipeCard tone={toneOf('finish')} className="fcard on-finish" label="End of the round" actions={actions}>
      {finale !== false && <Finale seal={sealed.length > 0 ? 'topic' : finale} />}
      <h2>{title}</h2>
      {line && <p className="flead">{line}</p>}
      {sealed.length > 0 && <p className="fnews"><EdIcon name="CircleCheck" size="sm" aria-hidden /> Seal earned: {sealed.map((t) => t.title).join(', ')}</p>}
      {tally && <div className="ftally">{tally.map(([value, what]) => <div key={what}><b>{value}</b><span>{what}</span></div>)}</div>}
      {children}
      <NotSaved className="fnote" />
    </EdSwipeCard>
  );
}
