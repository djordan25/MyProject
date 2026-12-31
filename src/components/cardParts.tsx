import { useEffect, useRef, useState, type ReactNode, type Ref, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { EdButton, EdIcon, EdSwipeCard, EdTextField, type EdAnswerState, type EdButtonProps, type EdSwipeCardTone } from 'editorial-ui';
import { getTopic, type Topic } from '../content';
import { isReturn, wasRight, type Answer, type Card, type CardOf } from '../lib/cards';
import { openingSpeech, type Speech } from '../lib/cardSpeech';
import { showField } from '../lib/keyboard';
import { loadPassages, passagesNow, type Passage } from '../lib/passages';
import { CONFIDENCE, daysTo, inDays, ratingOf, reviewAfter, useProgress, type Confidence } from '../lib/progress';
import CardVoice from './CardVoice';

/** What every kind of card is made of: its frame, the buttons at its foot, and how it says what was right. */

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
  /** In a round that asks again for what was not said right, until it is. */
  repeats?: boolean;
}

export type Ground = Card['kind'] | 'finish';

/** What each card asks, said at its top. */
const KIND: Record<Card['kind'], string> = {
  objection: 'Someone says', recite: 'From memory', cite: 'Where is this from?', idea: '', read: '', scripture: '', choice: 'Quick question', judge: 'Would you use this argument?', verse: 'Finish the verse',
  reply: 'Someone says', build: 'Complete the argument', place: 'Where was it?', gap: 'Fill the gap', order: 'Put them in order', step: 'Next on your path',
};
const kindOf = (c: Card): string => {
  if (isReturn(c)) return c.kind === 'cite' ? 'Once more: where is this from?' : 'Back again';
  if (c.kind === 'objection' ? c.after : c.kind === 'reply' && c.comeback) return 'They push back';
  if (c.kind === 'idea') return getTopic(c.topicId)?.title ?? '';
  return c.kind === 'read' || c.kind === 'scripture' ? c.title : KIND[c.kind];
};

/** Whether a card's ground is strong in both themes, so that everything on it is drawn from its own two colors. */
const STRONG = new Set<Ground>(['objection', 'reply', 'idea', 'read', 'build', 'order', 'judge', 'step', 'finish']);
export const isStrong = (kind: Ground): boolean => STRONG.has(kind);
export const toneOf = (kind: Ground): EdSwipeCardTone => (isStrong(kind) ? 'brand' : 'default');

/** Where the keyboard goes on from on a card: the way on, the words to choose from, or else its main button. */
export const mainButton = (card: Element) => card.querySelector<HTMLElement>('[data-next], .ftiles button') ?? [...card.querySelectorAll<HTMLElement>('.fbtn:not(:disabled)')].at(-1);

/** Takes the keyboard on when the button it was on has gone from the card. */
function useFocusKept(card: RefObject<HTMLElement | null>) {
  const last = useRef<Element | null>(null);
  useEffect(() => {
    const el = card.current!;
    const on = (e: FocusEvent) => { last.current = e.target as Element; };
    // A button that goes gives the keyboard to nothing. When it moves to something else, that is where it belongs.
    const off = (e: FocusEvent) => { if (e.relatedTarget) last.current = null; };
    el.addEventListener('focusin', on);
    el.addEventListener('focusout', off);
    return () => {
      el.removeEventListener('focusin', on);
      el.removeEventListener('focusout', off);
    };
  }, [card]);
  useEffect(() => {
    if (!last.current || last.current.isConnected) return;
    last.current = null;
    if (document.activeElement === document.body) (mainButton(card.current!) ?? card.current!).focus({ preventScroll: true });
  });
}

/** `speech` is what can be heard at the moment, if it is no longer what the card opened with; null for nothing. */
export function Shell({ card, named, blind, front = false, speech = openingSpeech(card) ?? null, actions, children }: Pick<CardProps, 'card' | 'named' | 'blind' | 'front'> & { speech?: Speech | null; actions: ReactNode; children: ReactNode }) {
  const kind = blind && card.kind === 'choice' ? 'Choose one' : kindOf(card);
  const from = named && 'topicId' in card && card.topicId && getTopic(card.topicId)?.title;
  const el = useRef<HTMLElement>(null);
  useFocusKept(el);
  return (
    <EdSwipeCard ref={el} tone={toneOf(card.kind)} className={`fcard on-${card.kind}`} label={from ? `${kind} ${from}` : kind} actions={actions}
      eyebrow={<div className="fhead"><span>{kind}{from && <span className="flesson">{from}</span>}</span>{!blind && <CardVoice speech={speech} front={front} />}</div>}
    >
      {children}
    </EdSwipeCard>
  );
}

/* ---------- The foot of a card ---------- */

export const CardButton = (props: EdButtonProps & { ref?: Ref<HTMLButtonElement> }) => <EdButton variant="ink" size="xl" fullWidth className="fbtn" {...props} />;
export const Next = ({ onNext }: { onNext: () => void }) => <CardButton data-next="" onClick={onNext}>Next</CardButton>;
export const Quiet = (props: EdButtonProps) => <EdButton variant="ghost" size="lg" fullWidth className="fbtn" {...props} />;
/**
 * Shows an answer and hides it again, so that it can be recalled before it is looked at once more. It is the last thing on
 * its card whatever stands above it, and so always under the same finger. What it hides fades first, with the buttons above:
 * a card sees off only a few things at once by itself, and an answer with its points is more than that.
 */
export function Toggle({ shown, onShow, onHide, hide = 'Hide the answer', children }: { shown: boolean; onShow: () => void; onHide: () => void; hide?: string; children: ReactNode }) {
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
export const Hint = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <Quiet leadingIcon={<EdIcon name="ChevronUp" size="sm" aria-hidden />} onClick={onClick}>{children}</Quiet>
);
export const Skip = ({ onSkip }: Pick<CardProps, 'onSkip'>) => onSkip && <Hint onClick={onSkip}>Swipe up to skip</Hint>;
export const Pair = ({ children }: { children: ReactNode }) => <div className="fpair" data-ed-glide="items">{children}</div>;
/** `live` for one that says how it is going, and is to be read out as it changes. */
export const Ask = ({ live, children }: { live?: boolean; children: ReactNode }) => <p className="fask" data-ed-glide="text" role={live ? 'status' : undefined}>{children}</p>;

/** Next once there is an answer, and until then a way past, where the round allows one. */
export const Foot = ({ answer, onNext, onSkip }: Pick<CardProps, 'answer' | 'onNext' | 'onSkip'>) => (answer !== undefined ? <Next onNext={onNext} /> : <Skip onSkip={onSkip} />);

/** In an exam: the button that confirms an answer, which cannot then be changed. */
export const Confirm = (props: EdButtonProps) => <CardButton {...props}>Answer</CardButton>;

const SHORT: Record<Confidence, string> = { again: 'Again', shaky: 'Shaky', solid: 'Solid', teach: 'Teach it' };

/**
 * What stands over the button that shows and hides the answer. Until it is shown: what to do, and other ways to go about
 * it. Then the ratings, and once rated the way on. In practice each rating says when the card will come back. A comeback
 * never does on its own, only with its objection, so it is given no date.
 */
export function Rate({ card, answer, shown, todo, ask = 'How did yours compare?', full, suggested, said, repeats, onAnswer, onNext, children }: Pick<CardProps<CardOf<'objection' | 'recite'>>, 'card' | 'answer' | 'onAnswer' | 'onNext' | 'repeats'> & {
  shown: boolean; todo: string; ask?: string; full: boolean; suggested?: Confidence;
  /** How it went, where that was checked rather than judged by the learner. */
  said?: string;
  children?: ReactNode;
}) {
  const p = useProgress();
  const review = p.review[card.id];
  const dated = full && !('after' in card);
  if (answer !== undefined) {
    const level = CONFIDENCE.find((r) => r.id === answer)?.label;
    const back = repeats && ratingOf(answer as Confidence) === 'review' ? ' You’ll be asked once more before you finish.' : dated && review ? ` Back ${inDays(daysTo(review.due))}.` : !full && answer === 'again' && !isReturn(card) ? ' It will come back.' : '';
    return <>{shown ? <p className="fask" data-ed-glide="text" role="status">{said ?? `You said: ${level}.`}{back}</p> : <Ask>{todo}</Ask>}<CardButton data-next="" variant={shown ? 'ink' : 'secondary'} onClick={onNext}>Next</CardButton></>;
  }
  if (!shown) return <><Ask>{todo}</Ask>{children}</>;
  return (
    <>
      <Ask key="rate">{ask}</Ask>
      <div className={`frate${full ? ' full' : ''}`} data-ed-glide="items">
        {CONFIDENCE.filter((r) => full || r.id !== 'teach').map(({ id, label }) => {
          return (
            <CardButton key={id} className={`fbtn${id === suggested ? ' suggested' : ''}`} onClick={() => onAnswer(id)}>
              {dated ? <span>{SHORT[id]}<span className="sr-only">, back</span><small>{repeats && ratingOf(id) === 'review' ? 'this round' : inDays(daysTo(reviewAfter(p, card.id, id).due))}</small></span> : full ? SHORT[id] : label}
            </CardButton>
          );
        })}
      </div>
    </>
  );
}

/** Whether a card shows its answer: once it is asked for or rated, until it is hidden for another try. */
export function useAnswerShown(answered: boolean) {
  const [asked, setAsked] = useState<boolean>();
  return { shown: asked ?? answered, hidden: asked === false, show: () => setAsked(true), hide: () => setAsked(false) };
}

/** A box to write an answer in, ready for typing as soon as it appears. */
export function Draft({ label, value, onChange }: { label: string; value: string; onChange: (text: string) => void }) {
  useEffect(() => showField(), [value]); // when its card has made room for it, and as it grows
  return <EdTextField label={label} visuallyHidden multiline minRows={3} maxRows={6} fullWidth autoFocus value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} />;
}

/** The bundled passages by reference: undefined until they have loaded, and null if they cannot be. */
export function usePassages(): Record<string, Passage> | null | undefined {
  // Loaded once, they are there from the first moment, and a card does not have to be drawn twice.
  const [all, setAll] = useState<Record<string, Passage> | null | undefined>(passagesNow);
  useEffect(() => {
    if (passagesNow()) return;
    let live = true;
    loadPassages().then((x) => live && setAll(x)).catch(() => live && setAll(null));
    return () => { live = false; };
  }, []);
  return all;
}
/** The one under this reference. */
export function usePassage(ref: string | undefined): Passage | null | undefined {
  const all = usePassages();
  return all && ref ? all[ref] ?? null : all as null | undefined;
}
export const NoText = () => <p className="fnote">The words of this passage could not be loaded. Try again when you are online.</p>;

export const stateOf = (done: boolean, right: boolean, mine: boolean): EdAnswerState => (!done ? 'open' : right ? 'right' : mine ? 'wrong' : 'dimmed');

export function Why({ card, answer, children }: { card: Card; answer: Answer; children: ReactNode }) {
  const right = wasRight(card, answer);
  const comesBack = !right && !isReturn(card) && 'id' in card && card.id;
  return <p className="fwhy" role="status"><strong>{right ? 'Right.' : 'Not quite.'}</strong> {children}{comesBack && ' You’ll see this one again.'}</p>;
}

/** A blank in a line, or the word that belongs there. */
export const Gap = ({ word, first }: { word?: string; first?: string }) => (
  <span className={`fgap${word ? ' ok' : ''}`}>{word ?? <><span className="sr-only">blank{first && `, starting with ${first}`}</span><span aria-hidden>{first ?? '\u00a0'}</span></>}</span>
);
