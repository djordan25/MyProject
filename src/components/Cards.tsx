import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { EdAnswerGroup, EdAnswerOption, EdButton, EdIcon, EdSwipeCard, EdTextField, type EdAnswerState, type EdButtonProps, type EdSwipeCardTone } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import type { Verdict } from '../content/games';
import { isReturn, placed, suggestFromPoints, wasRight, type Answer, type Card, type CardOf } from '../lib/cards';
import { openingSpeech, say, sayCard, type Speech } from '../lib/cardSpeech';
import { landOf } from '../lib/mapLayout';
import { snippet } from '../lib/games';
import { showField } from '../lib/keyboard';
import { loadPassages, type Passage } from '../lib/passages';
import { CONFIDENCE, currentProgress, daysTo, inDays, reviewAfter, useProgress, type Confidence } from '../lib/progress';
import { KIND_LABEL, parseRef } from '../lib/references';
import { spoken } from '../lib/spoken';
import { compareRecall, firstLetters, suggestFromRecall, verseText, type RecallMode } from '../lib/verses';
import { hasWays, saidIn, way, WAYS } from '../lib/ways';
import ArgumentDiagram from './ArgumentDiagram';
import CardVoice from './CardVoice';
import Emblem from './Emblem';
import Finale from './Finale';
import NotSaved from './NotSaved';
import RadioChips from './RadioChips';
import RefText from './RefText';

export interface CardProps<C extends Card = Card> {
  card: C;
  /** The learner's answer, or undefined until there is one. */
  answer: Answer | undefined;
  onAnswer: (a: Answer) => void;
  onNext: () => void;
  /** Passes the card by. Left out where every card has to be answered. */
  onSkip?: () => void;
  /** Opens the rest of what a lesson says in one of its parts. */
  onRead?: (topic: Topic, section: number) => void;
  /** Opens all there is on an objection. Given in practice, where its card also offers typing, ticking and a fourth rating. */
  onMore?: (card: CardOf<'objection'>) => void;
  /** Says which lesson the card comes from, in a round that mixes them. */
  named?: boolean;
  /** In an exam: an answer is confirmed before it counts, and nothing says whether it was right. */
  blind?: boolean;
  /** Whether it is the card on the screen. */
  front?: boolean;
}

export type Ground = Card['kind'] | 'finish';

/** What each card asks, said at its top. */
const KIND: Record<Card['kind'], string> = {
  objection: 'Someone says', recite: 'From memory', idea: '', read: '', scripture: '', choice: 'Quick question', judge: 'Would you use this argument?', verse: 'Finish the verse',
  reply: 'Someone says', build: 'Complete the argument', place: 'Where was it?', gap: 'Fill the gap', order: 'Put them in order', step: 'Next on your path',
};
const kindOf = (c: Card): string => {
  if (isReturn(c)) return 'Back again';
  if (c.kind === 'objection' ? c.after : c.kind === 'reply' && c.comeback) return 'They push back';
  if (c.kind === 'idea') return getTopic(c.topicId)?.title ?? '';
  return c.kind === 'read' || c.kind === 'scripture' ? c.title : KIND[c.kind];
};

/** Whether a card's ground is strong in both themes, so that everything on it is drawn from its own two colors. */
const STRONG = new Set<Ground>(['objection', 'reply', 'idea', 'read', 'build', 'order', 'judge', 'step', 'finish']);
export const isStrong = (kind: Ground): boolean => STRONG.has(kind);
export const toneOf = (kind: Ground): EdSwipeCardTone => (isStrong(kind) ? 'brand' : 'default');

/** `speech` is what can be heard at the moment, if it is no longer what the card opened with; null for nothing. */
function Shell({ card, named, blind, front = false, speech = openingSpeech(card) ?? null, actions, children }: Pick<CardProps, 'card' | 'named' | 'blind' | 'front'> & { speech?: Speech | null; actions: ReactNode; children: ReactNode }) {
  const kind = blind && card.kind === 'choice' ? 'Choose one' : kindOf(card);
  const from = named && 'topicId' in card && card.topicId && getTopic(card.topicId)?.title;
  return (
    <EdSwipeCard tone={toneOf(card.kind)} className={`fcard on-${card.kind}`} label={from ? `${kind} ${from}` : kind} actions={actions}
      eyebrow={<div className="fhead"><span>{kind}{from && <span className="flesson">{from}</span>}</span>{!blind && <CardVoice speech={speech} front={front} />}</div>}
    >
      {children}
    </EdSwipeCard>
  );
}

/* ---------- The foot of a card ---------- */

export const CardButton = (props: EdButtonProps & { ref?: Ref<HTMLButtonElement> }) => <EdButton variant="ink" size="xl" fullWidth className="fbtn" {...props} />;
const Next = ({ onNext }: { onNext: () => void }) => <CardButton data-next="" onClick={onNext}>Next</CardButton>;
const Quiet = (props: EdButtonProps) => <EdButton variant="ghost" size="lg" fullWidth className="fbtn" {...props} />;
/**
 * Shows an answer and hides it again, so that it can be recalled before it is looked at once more. It is the last thing on
 * its card whatever stands above it, and so always under the same finger. What it hides fades first, with the buttons above:
 * a card sees off only a few things at once by itself, and an answer with its points is more than that.
 */
function Toggle({ shown, onShow, onHide, hide = 'Hide the answer', children }: { shown: boolean; onShow: () => void; onHide: () => void; hide?: string; children: ReactNode }) {
  const away = async (card: Element) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const going = [...card.querySelectorAll('.fanswer, [data-ed-glide="actions"] > :not(.ftoggle)')].map((el) => el.animate({ opacity: 0 }, { duration: still ? 0 : 160, easing: 'ease-in', fill: 'forwards' }));
    await Promise.allSettled(going.map((g) => g.finished));
    flushSync(onHide);
    going.forEach((g) => g.cancel()); // anything the card goes on using has to be seen again
  };
  return (
    <CardButton
      className="fbtn ftoggle" variant={shown ? 'secondary' : 'ink'} aria-expanded={shown} leadingIcon={shown && <EdIcon name="EyeOff" size="sm" aria-hidden />}
      onClick={(e) => (shown ? void away(e.currentTarget.closest('.fcard')!) : onShow())}
    >
      {shown ? hide : children}
    </CardButton>
  );
}
const Hint = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <Quiet leadingIcon={<EdIcon name="ChevronUp" size="sm" aria-hidden />} onClick={onClick}>{children}</Quiet>
);
const Skip = ({ onSkip }: Pick<CardProps, 'onSkip'>) => onSkip && <Hint onClick={onSkip}>Swipe up to skip</Hint>;
const Pair = ({ children }: { children: ReactNode }) => <div className="fpair" data-ed-glide="items">{children}</div>;
const Ask = ({ children }: { children: ReactNode }) => <p className="fask" data-ed-glide="text">{children}</p>;

/** Next once there is an answer, and until then a way past, where the round allows one. */
const Foot = ({ answer, onNext, onSkip }: Pick<CardProps, 'answer' | 'onNext' | 'onSkip'>) => (answer !== undefined ? <Next onNext={onNext} /> : <Skip onSkip={onSkip} />);

/** In an exam: the button that confirms an answer, which cannot then be changed. */
const Confirm = (props: EdButtonProps) => <CardButton {...props}>Answer</CardButton>;

const SHORT: Record<Confidence, string> = { again: 'Again', shaky: 'Shaky', solid: 'Solid', teach: 'Teach it' };

/**
 * What stands over the button that shows and hides the answer. Until it is shown: what to do, and other ways to go about
 * it. Then the ratings, and once rated the way on. In practice each rating says when the card will come back. A comeback
 * never does on its own, only with its objection, so it is given no date.
 */
function Rate({ card, answer, shown, todo, ask = 'How did yours compare?', full, suggested, onAnswer, onNext, children }: Pick<CardProps<CardOf<'objection' | 'recite'>>, 'card' | 'answer' | 'onAnswer' | 'onNext'> & {
  shown: boolean; todo: string; ask?: string; full: boolean; suggested?: Confidence; children: ReactNode;
}) {
  const p = useProgress();
  const review = p.review[card.id];
  const dated = full && !('after' in card);
  if (answer !== undefined) {
    const level = CONFIDENCE.find((r) => r.id === answer)?.label;
    const back = dated && review ? ` Back ${inDays(daysTo(review.due))}.` : !full && answer === 'again' && !isReturn(card) ? ' It will come back.' : '';
    return <>{shown ? <p className="fask" data-ed-glide="text" role="status">You said: {level}.{back}</p> : <Ask>{todo}</Ask>}<CardButton data-next="" variant={shown ? 'ink' : 'secondary'} onClick={onNext}>Next</CardButton></>;
  }
  if (!shown) return <><Ask>{todo}</Ask>{children}</>;
  return (
    <>
      <Ask key="rate">{ask}</Ask>
      <div className={`frate${full ? ' full' : ''}`} data-ed-glide="items">
        {CONFIDENCE.filter((r) => full || r.id !== 'teach').map(({ id, label }) => {
          return (
            <CardButton key={id} className={`fbtn${id === suggested ? ' suggested' : ''}`} onClick={() => onAnswer(id)}>
              {dated ? <span>{SHORT[id]}<span className="sr-only">, back</span><small>{inDays(daysTo(reviewAfter(p, card.id, id).due))}</small></span> : full ? SHORT[id] : label}
            </CardButton>
          );
        })}
      </div>
    </>
  );
}

/** Whether a card shows its answer: once it is asked for or rated, until it is hidden for another try. */
function useAnswerShown(answered: boolean) {
  const [asked, setAsked] = useState<boolean>();
  return { shown: asked ?? answered, hidden: asked === false, show: () => setAsked(true), hide: () => setAsked(false) };
}

/** A box to write an answer in, ready for typing as soon as it appears. */
function Draft({ label, value, onChange }: { label: string; value: string; onChange: (text: string) => void }) {
  useEffect(() => showField(), [value]); // when its card has made room for it, and as it grows
  return <EdTextField label={label} visuallyHidden multiline minRows={3} maxRows={6} fullWidth autoFocus value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} />;
}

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

/** A memory verse. In practice it is learned here too: read it, say it from its first letters, then from nothing. */
function ReciteCard(props: CardProps<CardOf<'recite'>>) {
  const { card, answer, onSkip, onMore } = props;
  const practice = onMore !== undefined;
  const passage = usePassage(card.ref);
  const text = passage ? verseText(passage) : '';
  // As little help as the last rating earned.
  const [help, setHelp] = useState<RecallMode>(() => {
    const level = currentProgress().confidence[card.id];
    return !practice || level === 'solid' || level === 'teach' ? 'recall' : level === 'shaky' ? 'letters' : 'read';
  });
  const { shown, hidden, show, hide } = useAnswerShown(answer !== undefined);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const retry = () => {
    hide();
    setDraft('');
    if (help === 'read') setHelp('letters');
  };
  const check = shown && draft.trim() ? compareRecall(draft, text) : null;
  // Without its words there is nothing to practice or to rate.
  const foot = passage === null && answer === undefined ? <Skip onSkip={onSkip} /> : (
    <>
      <Rate
        {...props} shown={shown} full={practice} suggested={check ? suggestFromRecall(check.correct, check.total) : undefined} ask={check ? `${check.correct} of ${check.total} words. How was it?` : undefined}
        todo={help === 'read' ? 'Read it a few times, out loud if you can.' : help === 'letters' ? 'Say it from the first letters.' : 'Say it from memory, out loud if you can.'}
      >
        {practice && help !== 'read' ? (
          <Pair>
            <Quiet onClick={() => setHelp(help === 'letters' ? 'read' : 'letters')}>{help === 'letters' ? 'Read it again' : 'First letters'}</Quiet>
            {!typing && <Quiet leadingIcon={<EdIcon name="PenLine" size="sm" aria-hidden />} onClick={() => setTyping(true)}>Type it</Quiet>}
          </Pair>
        ) : <Skip onSkip={onSkip} />}
      </Rate>
      {help === 'read' && !shown
        ? <CardButton key="try" onClick={() => setHelp('letters')}>Now try it</CardButton>
        : <Toggle key="toggle" shown={shown} onShow={show} onHide={retry} hide="Hide the verse">{draft.trim() ? 'Check it' : hidden ? 'Show it again' : 'Show the verse'}</Toggle>}
    </>
  );
  const seen = shown || help === 'read';
  return (
    <Shell {...props} actions={foot} speech={seen && passage ? say(spoken.passage(card.ref, passage)) : undefined}>
      <h2>{card.ref}</h2>
      {passage === null && <NoText />}
      {seen
        ? <p key="verse" className={`fverse fanswer${text.length > 210 ? ' long' : ''}`}>{check ? check.words.map((w, i) => <span key={i} className={w.hit ? undefined : 'miss'}>{w.text}</span>) : text}</p>
        : help === 'letters' && <p key="letters" className={`fverse letters${text.length > 210 ? ' long' : ''}`} aria-label="The first letter of each word">{firstLetters(text)}</p>}
      {typing && !shown && help !== 'read' && <Draft label="Type the verse" value={draft} onChange={setDraft} />}
    </Shell>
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

/** The bundled passage under this reference: undefined until it has loaded, and null if it cannot be. */
function usePassage(ref: string | undefined): Passage | null | undefined {
  const [passage, setPassage] = useState<Passage | null>();
  useEffect(() => {
    if (!ref) return;
    let live = true;
    loadPassages().then((all) => live && setPassage(all[ref] ?? null)).catch(() => live && setPassage(null));
    return () => { live = false; };
  }, [ref]);
  return passage;
}
const NoText = () => <p className="fnote">The words of this passage could not be loaded. Try again when you are online.</p>;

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

const stateOf = (done: boolean, right: boolean, mine: boolean): EdAnswerState => (!done ? 'open' : right ? 'right' : mine ? 'wrong' : 'dimmed');

function Why({ card, answer, children }: { card: Card; answer: Answer; children: ReactNode }) {
  const right = wasRight(card, answer);
  const comesBack = !right && !isReturn(card) && 'id' in card && card.id;
  return <p className="fwhy" role="status"><strong>{right ? 'Right.' : 'Not quite.'}</strong> {children}{comesBack && ' You’ll see this one again.'}</p>;
}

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

/** A blank in a line, or the word that belongs there. */
const Gap = ({ word, first }: { word?: string; first?: string }) => (
  <span className={`fgap${word ? ' ok' : ''}`}>{word ?? <><span className="sr-only">blank{first && `, starting with ${first}`}</span><span aria-hidden>{first ?? '\u00a0'}</span></>}</span>
);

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
      {(done ? fact : clue) && <p className="flead">{fact}</p>}
      <figure className="lesson-map fmap">
        <svg viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`} role="img" aria-label={mark ? 'A map of the region with one place marked' : 'A map of the region'}>
          <rect className="map-sea" x={view.x} y={view.y} width={view.w} height={view.h} />
          <path className="map-land" d={landOf(view).path} strokeWidth={0.25 * u} />
          {view.pins.filter((pin) => pin !== mark).map((pin) => <circle key={pin.place.name} className="map-other" cx={pin.x} cy={pin.y} r={1.1 * u} />)}
          {mark && <circle className="map-ring" cx={mark.x} cy={mark.y} r={4.2 * u} strokeWidth={0.7 * u} />}
          {mark && <circle className="map-dot" cx={mark.x} cy={mark.y} r={1.8 * u} />}
        </svg>
      </figure>
      <p className="fnote">{mark ? 'The gray dots are other places in the same lesson.' : 'It is one of the gray dots, each a place in the same lesson.'}</p>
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
