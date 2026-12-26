import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdAnswerGroup, EdAnswerOption, EdButton, EdIcon, EdSwipeCard, type EdAnswerState, type EdButtonProps, type EdSwipeCardTone } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import type { Verdict } from '../content/games';
import { isReturn, wasRight, type CardOf, type FeedAnswer, type FeedCard } from '../lib/feed';
import { snippet } from '../lib/games';
import { loadPassages, type Passage } from '../lib/passages';
import type { Confidence } from '../lib/progress';
import { KIND_LABEL, parseRef } from '../lib/references';
import { verseText } from '../lib/verses';
import Emblem from './Emblem';
import RefText from './RefText';

export interface CardProps<C extends FeedCard = FeedCard> {
  card: C;
  /** The learner's answer, or undefined until there is one. */
  answer: FeedAnswer | undefined;
  onAnswer: (a: FeedAnswer) => void;
  onNext: () => void;
  onRead: (topic: Topic, section: number) => void;
}

/** What each card asks, said at its top. */
const KIND: Record<FeedCard['kind'], string> = {
  objection: 'Someone says', recite: 'From memory', idea: '', read: '', scripture: '', choice: 'Quick question', judge: 'Would you use this argument?', verse: 'Finish the verse', step: 'Next on your path',
};
export const kindOf = (c: FeedCard): string =>
  isReturn(c) ? 'Back again' : c.kind === 'objection' && c.after ? 'They push back' : c.kind === 'idea' ? getTopic(c.topicId)?.title ?? '' : c.kind === 'read' || c.kind === 'scripture' ? c.title : KIND[c.kind];

/** Whether a card's ground is strong in both themes, so that everything on it is drawn from its own two colors. */
const STRONG = new Set<FeedCard['kind'] | 'finish'>(['objection', 'idea', 'read', 'judge', 'step', 'finish']);
export const isStrong = (kind: FeedCard['kind'] | 'finish'): boolean => STRONG.has(kind);
export const toneOf = (kind: FeedCard['kind'] | 'finish'): EdSwipeCardTone => (isStrong(kind) ? 'brand' : 'default');

function Shell({ card, actions, children }: Pick<CardProps, 'card'> & { actions: ReactNode; children: ReactNode }) {
  const kind = kindOf(card);
  return (
    <EdSwipeCard tone={toneOf(card.kind)} className={`fcard on-${card.kind}`} label={kind} eyebrow={kind} actions={actions}>
      {children}
    </EdSwipeCard>
  );
}

export const FeedButton = (props: EdButtonProps) => <EdButton variant="ink" size="xl" fullWidth className="fbtn" {...props} />;
const Next = ({ onNext }: { onNext: () => void }) => <FeedButton data-next="" onClick={onNext}>Next</FeedButton>;
const Hint = ({ onNext, children }: { onNext: () => void; children: ReactNode }) => (
  <EdButton variant="ghost" size="lg" fullWidth className="fbtn" leadingIcon={<EdIcon name="ChevronUp" size="sm" aria-hidden />} onClick={onNext}>{children}</EdButton>
);
const Skip = ({ onNext }: { onNext: () => void }) => <Hint onNext={onNext}>Swipe up to skip</Hint>;

const RATINGS: { id: Confidence; label: string }[] = [{ id: 'again', label: 'Again' }, { id: 'shaky', label: 'Shaky' }, { id: 'solid', label: 'Solid' }];

/** The foot of a card the learner rates: show the answer, rate, move on. */
function Rate({ card, answer, shown, ask, show, onShow, onAnswer, onNext }: CardProps & { shown: boolean; ask: string; show: string; onShow: () => void }) {
  if (answer !== undefined) {
    return (
      <>
        <p className="fask" data-ed-glide="text" role="status">You said: {RATINGS.find((r) => r.id === answer)?.label}.{answer === 'again' && !isReturn(card) ? ' It will come back.' : ''}</p>
        <Next onNext={onNext} />
      </>
    );
  }
  return shown ? (
    <>
      <p className="fask" data-ed-glide="text">How did yours compare?</p>
      <div className="frate" data-ed-glide="items">{RATINGS.map((r) => <FeedButton key={r.id} onClick={() => onAnswer(r.id)}>{r.label}</FeedButton>)}</div>
    </>
  ) : (
    <>
      <p className="fask" data-ed-glide="text">{ask}</p>
      <FeedButton onClick={onShow}>{show}</FeedButton>
      <Skip onNext={onNext} />
    </>
  );
}

/** Long answers open with their first sentences, so that the reply and its key points fit on a screen. */
const LONG = 430;

function ObjectionCard(props: CardProps<CardOf<'objection'>>) {
  const { card, answer } = props;
  const [peeked, setPeeked] = useState(false);
  const [all, setAll] = useState(card.answer.length <= LONG);
  const shown = peeked || answer !== undefined;
  return (
    <Shell {...props} actions={<Rate {...props} shown={shown} ask="What would you say? Try it out loud." show="Show a strong answer" onShow={() => setPeeked(true)} />}>
      {card.after && !shown && <p className="freply">You answered “{card.after.replace(/\.$/, '')}” and they’re not done.</p>}
      <p data-ed-glide="resize" className={`fbubble${shown ? ' small' : card.says.length > 90 ? ' long' : ''}`}><span>{card.says}</span></p>
      {shown && (
        <>
          <div className="freply">
            <RefText text={all ? card.answer : snippet(card.answer, 220, LONG)} />
            {!all && <> <button type="button" className="fmore" onClick={() => setAll(true)}>Read all of it</button></>}
          </div>
          {card.points.length > 0 && (
            <ul className="fkeys" data-ed-glide="items">{card.points.map((k) => <li key={k}><EdIcon name="Check" size="sm" aria-hidden /><span><RefText text={k} /></span></li>)}</ul>
          )}
        </>
      )}
    </Shell>
  );
}

function ReciteCard(props: CardProps<CardOf<'recite'>>) {
  const { card, answer } = props;
  const [peeked, setPeeked] = useState(false);
  const passage = usePassage(card.ref);
  const shown = peeked || answer !== undefined;
  return (
    <Shell {...props} actions={<Rate {...props} shown={shown} ask="Say it from memory, out loud if you can." show="Show the verse" onShow={() => setPeeked(true)} />}>
      <h2>{card.ref}</h2>
      {shown && <p className="fverse">{passage && verseText(passage)}</p>}
    </Shell>
  );
}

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

const KeepReading = ({ onNext }: { onNext: () => void }) => <Hint onNext={onNext}>Swipe up to read on</Hint>;

/** The foot of a reading card. The last one in a part opens the rest of what the lesson says there. */
function ReadFoot({ card, onNext, onRead }: CardProps<CardOf<'read'> | CardOf<'scripture'>>) {
  const topic = getTopic(card.topicId);
  const place = <p className="fplace">{card.n} of {card.of}</p>;
  if (card.n < card.of || !topic) return <>{place}<KeepReading onNext={onNext} /></>;
  return (
    <>
      {place}
      <Next onNext={onNext} />
      <FeedButton variant="secondary" onClick={() => onRead(topic, card.section)}>Go deeper</FeedButton>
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

/** The bundled passage under this reference, or undefined until it has loaded. */
function usePassage(ref: string | undefined): Passage | undefined {
  const [passage, setPassage] = useState<Passage>();
  useEffect(() => {
    if (!ref) return;
    let live = true;
    void loadPassages().then((all) => live && setPassage(all[ref])).catch(() => undefined);
    return () => { live = false; };
  }, [ref]);
  return passage;
}

/** Scripture on a card of its own: one verse, or words the lesson quotes. Its source is always named. */
function ScriptureCard(props: CardProps<CardOf<'scripture'>>) {
  const { card } = props;
  const passage = usePassage('ref' in card ? card.ref : undefined);
  const cite = 'ref' in card ? card.ref.replace(/\d+:.*$/, card.verse) : card.cite;
  const text = 'ref' in card ? passage?.v?.find(([n]) => n === card.verse)?.[1] ?? '' : `“${card.quote}”`;
  const kind = parseRef(cite.split(/[;,]/)[0])?.kind;
  return (
    <Shell {...props} actions={<ReadFoot {...props} card={card} />}>
      {kind && <p className="ffrom">{kind === 'bible' || kind === 'quran' ? `The ${KIND_LABEL[kind]}` : KIND_LABEL[kind]}</p>}
      <p className={`fverse${text.length > 210 ? ' long' : ''}`}>{text}</p>
      <p className="fcite"><RefText text={cite} />{passage && <span>{passage.src.replace(/^Quran · /, '')}</span>}</p>
    </Shell>
  );
}

const stateOf = (done: boolean, right: boolean, mine: boolean): EdAnswerState => (!done ? 'open' : right ? 'right' : mine ? 'wrong' : 'dimmed');

function Why({ card, answer, text }: { card: FeedCard; answer: FeedAnswer; text: string }) {
  const right = wasRight(card, answer);
  return <p className="fwhy" role="status"><strong>{right ? 'Right.' : 'Not quite.'}</strong> <RefText text={text} />{right || isReturn(card) ? '' : ' You’ll see this one again.'}</p>;
}

function ChoiceCard(props: CardProps<CardOf<'choice'>>) {
  const asked = useId();
  const { card, answer, onAnswer, onNext } = props;
  const done = answer !== undefined;
  return (
    <Shell {...props} actions={done ? <Next onNext={onNext} /> : <Skip onNext={onNext} />}>
      {card.claim && <p className="flead">“{card.claim}”</p>}
      <h2 id={asked}>{card.question}</h2>
      <EdAnswerGroup aria-labelledby={asked}>{card.options.map((o, n) => <EdAnswerOption key={o} label={o} state={stateOf(done, n === card.answer, n === answer)} onClick={() => onAnswer(n)} />)}</EdAnswerGroup>
      {done && <Why card={card} answer={answer} text={card.why} />}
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
  const { card, answer, onAnswer, onNext } = props;
  const done = answer !== undefined;
  return (
    <Shell {...props} actions={done ? <Next onNext={onNext} /> : <Skip onNext={onNext} />}>
      <h2 id={asked} className="fclaim">“{card.claim}”</h2>
      <EdAnswerGroup aria-labelledby={asked}>{VERDICT.map((v) => <EdAnswerOption key={v.id} label={v.label} detail={v.detail} state={stateOf(done, v.id === card.verdict, v.id === answer)} onClick={() => onAnswer(v.id)} />)}</EdAnswerGroup>
      {done && <Why card={card} answer={answer} text={card.why} />}
    </Shell>
  );
}

function VerseCard(props: CardProps<CardOf<'verse'>>) {
  const { card, answer, onAnswer, onNext } = props;
  const done = answer !== undefined;
  const word = card.options[card.answer];
  const right = wasRight(card, answer);
  const actions = done ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{right ? 'That’s it.' : `Not “${card.options[answer as number]}.”${isReturn(card) ? '' : ' It will come back.'}`}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      <EdAnswerGroup layout="tiles" aria-label="Words">{card.options.map((o, n) => <EdAnswerOption key={o} label={o} onClick={() => onAnswer(n)} />)}</EdAnswerGroup>
      <Skip onNext={onNext} />
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <p className="fverse">
        “{card.text.split(/\{.+?\}/).flatMap((part, i): ReactNode[] => (i ? [<span key={i} className={`fgap${done ? ' ok' : ''}`}>{done ? word : <><span className="sr-only">blank</span>&nbsp;</>}</span>, part] : [part]))}”
      </p>
      <p>{card.ref}, Berean Standard Bible</p>
    </Shell>
  );
}

function StepCard(props: CardProps<CardOf<'step'>>) {
  const { card, onNext } = props;
  const actions = (
    <>
      <FeedButton asChild><Link to={card.to}>{card.button}</Link></FeedButton>
      <FeedButton variant="secondary" onClick={onNext}>Later</FeedButton>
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

export default function FeedCardView(props: CardProps) {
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
    case 'step': return <StepCard {...props} card={card} />;
  }
}
