import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdIcon } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import type { Verdict } from '../content/games';
import { isReturn, wasRight, type CardOf, type FeedAnswer, type FeedCard } from '../lib/feed';
import { snippet } from '../lib/games';
import { loadPassages } from '../lib/passages';
import type { Confidence } from '../lib/progress';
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
  objection: 'Someone says', recite: 'From memory', idea: '', choice: 'Quick question', judge: 'Would you use this argument?', verse: 'Finish the verse', step: 'Next on your path',
};
export const kindOf = (c: FeedCard): string =>
  isReturn(c) ? 'Back again' : c.kind === 'objection' && c.after ? 'They push back' : c.kind === 'idea' ? getTopic(c.topicId)?.title ?? '' : KIND[c.kind];

const Next = ({ onNext }: { onNext: () => void }) => <button type="button" className="fbtn" data-next onClick={onNext}>Next</button>;
const Skip = ({ onNext }: { onNext: () => void }) => (
  <button type="button" className="fhint" onClick={onNext}><EdIcon name="ChevronUp" size="sm" aria-hidden /> Swipe up to skip</button>
);

const RATINGS: { id: Confidence; label: string }[] = [{ id: 'again', label: 'Again' }, { id: 'shaky', label: 'Shaky' }, { id: 'solid', label: 'Solid' }];

/** The foot of a card the learner rates: show the answer, rate, move on. */
function Rate({ card, answer, shown, ask, show, onShow, onAnswer, onNext }: CardProps & { shown: boolean; ask: string; show: string; onShow: () => void }) {
  if (answer !== undefined) {
    return (
      <>
        <p className="fask" role="status">You said: {RATINGS.find((r) => r.id === answer)?.label}.{answer === 'again' && !isReturn(card) ? ' It will come back.' : ''}</p>
        <Next onNext={onNext} />
      </>
    );
  }
  return shown ? (
    <>
      <p className="fask">How did yours compare?</p>
      <div className="frate">{RATINGS.map((r) => <button key={r.id} type="button" className="fbtn" onClick={() => onAnswer(r.id)}>{r.label}</button>)}</div>
    </>
  ) : (
    <>
      <p className="fask">{ask}</p>
      <button type="button" className="fbtn" onClick={onShow}>{show}</button>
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
    <>
      <div className="fmid">
        {card.after && !shown && <p className="freply">You answered “{card.after.replace(/\.$/, '')}” and they’re not done.</p>}
        <p className={`fbubble${shown ? ' small' : card.says.length > 90 ? ' long' : ''}`}><span>{card.says}</span></p>
        {shown && (
          <>
            <div className="freply">
              <RefText text={all ? card.answer : snippet(card.answer, 220, LONG)} />
              {!all && <> <button type="button" className="fmore" onClick={() => setAll(true)}>Read all of it</button></>}
            </div>
            {card.points.length > 0 && (
              <ul className="fkeys">{card.points.map((k) => <li key={k}><EdIcon name="Check" size="sm" aria-hidden /><span><RefText text={k} /></span></li>)}</ul>
            )}
          </>
        )}
      </div>
      <div className="ffoot"><Rate {...props} shown={shown} ask="What would you say? Try it out loud." show="Show a strong answer" onShow={() => setPeeked(true)} /></div>
    </>
  );
}

function ReciteCard(props: CardProps<CardOf<'recite'>>) {
  const { card, answer } = props;
  const [peeked, setPeeked] = useState(false);
  const [text, setText] = useState('');
  useEffect(() => {
    let live = true;
    void loadPassages().then((all) => live && all[card.ref] && setText(verseText(all[card.ref]))).catch(() => undefined);
    return () => { live = false; };
  }, [card.ref]);
  const shown = peeked || answer !== undefined;
  return (
    <>
      <div className="fmid">
        <h2>{card.ref}</h2>
        {shown && <p className="fverse">{text}</p>}
      </div>
      <div className="ffoot"><Rate {...props} shown={shown} ask="Say it from memory, out loud if you can." show="Show the verse" onShow={() => setPeeked(true)} /></div>
    </>
  );
}

function IdeaCard({ card, onNext, onRead }: CardProps<CardOf<'idea'>>) {
  const topic = getTopic(card.topicId);
  return (
    <>
      <div className="fmid">
        {topic && <div className="fart"><Emblem topic={topic} size={240} /></div>}
        <h2>{card.title}</h2>
        <p className="flead"><RefText text={card.line} /></p>
      </div>
      <div className="ffoot">
        <Next onNext={onNext} />
        {topic && <button type="button" className="fbtn line" onClick={() => onRead(topic, card.section)}>Read this part</button>}
      </div>
    </>
  );
}

function Option({ label, detail, done, right, mine, onPick }: { label: string; detail?: string; done: boolean; right: boolean; mine: boolean; onPick: () => void }) {
  return (
    <button type="button" className={`fopt${done ? (right ? ' right' : mine ? ' wrong' : ' dim') : ''}`} disabled={done} onClick={onPick}>
      <span>{label}{detail && <small>{detail}</small>}</span>
      {done && (right || mine) && <EdIcon name={right ? 'Check' : 'X'} size="sm" aria-label={right ? 'Right answer' : 'Your answer'} />}
    </button>
  );
}

function Why({ card, answer, text }: { card: FeedCard; answer: FeedAnswer; text: string }) {
  const right = wasRight(card, answer);
  return <p className="fwhy" role="status"><strong>{right ? 'Right.' : 'Not quite.'}</strong> <RefText text={text} />{right || isReturn(card) ? '' : ' You’ll see this one again.'}</p>;
}

function ChoiceCard({ card, answer, onAnswer, onNext }: CardProps<CardOf<'choice'>>) {
  const done = answer !== undefined;
  return (
    <>
      <div className="fmid">
        {card.claim && <p className="flead">“{card.claim}”</p>}
        <h2>{card.question}</h2>
        <div className="fopts">{card.options.map((o, n) => <Option key={o} label={o} done={done} right={n === card.answer} mine={n === answer} onPick={() => onAnswer(n)} />)}</div>
        {done && <Why card={card} answer={answer} text={card.why} />}
      </div>
      <div className="ffoot">{done ? <Next onNext={onNext} /> : <Skip onNext={onNext} />}</div>
    </>
  );
}

const VERDICT: { id: Verdict; label: string; detail: string }[] = [
  { id: 'sound', label: 'Use it', detail: 'Accurate as stated' },
  { id: 'overstated', label: 'Overstated', detail: 'Some truth, but it claims too much' },
  { id: 'avoid', label: 'Leave it alone', detail: 'It won’t stand up' },
];

function JudgeCard({ card, answer, onAnswer, onNext }: CardProps<CardOf<'judge'>>) {
  const done = answer !== undefined;
  return (
    <>
      <div className="fmid">
        <h2 className="fclaim">“{card.claim}”</h2>
        <div className="fopts">{VERDICT.map((v) => <Option key={v.id} label={v.label} detail={v.detail} done={done} right={v.id === card.verdict} mine={v.id === answer} onPick={() => onAnswer(v.id)} />)}</div>
        {done && <Why card={card} answer={answer} text={card.why} />}
      </div>
      <div className="ffoot">{done ? <Next onNext={onNext} /> : <Skip onNext={onNext} />}</div>
    </>
  );
}

function VerseCard({ card, answer, onAnswer, onNext }: CardProps<CardOf<'verse'>>) {
  const done = answer !== undefined;
  const word = card.options[card.answer];
  const right = wasRight(card, answer);
  return (
    <>
      <div className="fmid">
        <p className="fverse">
          “{card.text.split(/\{.+?\}/).flatMap((part, i): ReactNode[] => (i ? [<span key={i} className={`fgap${done ? ' ok' : ''}`}>{done ? word : <><span className="sr-only">blank</span>&nbsp;</>}</span>, part] : [part]))}”
        </p>
        <p>{card.ref}, Berean Standard Bible</p>
      </div>
      <div className="ffoot">
        {done ? (
          <>
            <p className="fask" role="status">{right ? 'That’s it.' : `Not “${card.options[answer as number]}.”${isReturn(card) ? '' : ' It will come back.'}`}</p>
            <Next onNext={onNext} />
          </>
        ) : (
          <>
            <div className="ftiles">{card.options.map((o, n) => <button key={o} type="button" className="fopt" onClick={() => onAnswer(n)}>{o}</button>)}</div>
            <Skip onNext={onNext} />
          </>
        )}
      </div>
    </>
  );
}

function StepCard({ card, onNext }: CardProps<CardOf<'step'>>) {
  return (
    <>
      <div className="fmid">
        <EdIcon name={card.to.startsWith('/exam') ? 'GraduationCap' : 'Swords'} size="xl" aria-hidden />
        <h2>{card.title}</h2>
        <p className="flead">{card.line}</p>
      </div>
      <div className="ffoot">
        <Link className="fbtn" to={card.to}>{card.button}</Link>
        <button type="button" className="fbtn line" onClick={onNext}>Later</button>
      </div>
    </>
  );
}

export default function CardBody(props: CardProps) {
  const { card } = props;
  switch (card.kind) {
    case 'objection': return <ObjectionCard {...props} card={card} />;
    case 'recite': return <ReciteCard {...props} card={card} />;
    case 'idea': return <IdeaCard {...props} card={card} />;
    case 'choice': return <ChoiceCard {...props} card={card} />;
    case 'judge': return <JudgeCard {...props} card={card} />;
    case 'verse': return <VerseCard {...props} card={card} />;
    case 'step': return <StepCard {...props} card={card} />;
  }
}
