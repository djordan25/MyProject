import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { EdAnswerGroup, EdAnswerOption, EdIcon } from 'editorial-ui';
import { isQuote } from '../content/memorize';
import { wasRight, type CardOf } from '../lib/cards';
import { say, sayCard } from '../lib/cardSpeech';
import { buzz } from '../lib/haptics';
import { showPart } from '../lib/keyboard';
import { memoryOf, memoryTitle, type Memory } from '../lib/memory';
import { currentProgress } from '../lib/progress';
import {
  firstLetters, firstStep, isCut, keyOf, LONG, phrases, STEPS, suggestFromRecall, tapCheck, tapped, tileOf, wordCount, wordsOf, type Recall, type Step, type TapCheck,
} from '../lib/verses';
import { blankOf, giveUp, isWritten, shownIn, startWriting, write, written, type Writing } from '../lib/writeIn';
import WriteIn from './WriteIn';
import { Ask, CardButton, Draft, Hint, mainButton, Next, NoText, Pair, Quiet, Rate, Shell, Skip, Toggle, useAnswerShown, usePassages, type CardProps } from './cardParts';

/** Something being memorized, with its words: undefined until they have loaded, and null if they cannot be. */
function useMemory(ref: string): Memory | null | undefined {
  const all = usePassages();
  return isQuote(ref) ? memoryOf(ref, {}) : all && memoryOf(ref, all);
}

/** Said from memory. While it is new it is learned here too, with a little less help at each step. */
export function ReciteCard(props: CardProps<CardOf<'recite'>>) {
  const memory = useMemory(props.card.ref);
  if (memory) return memory.gist ? <Report {...props} memory={memory} /> : <WordForWord {...props} memory={memory} />;
  // Without its words there is nothing to practice or to rate.
  return <Shell {...props} actions={memory === null && <Skip onSkip={props.onSkip} />}><Title>{memoryTitle(props.card.ref)}</Title>{memory === null && <NoText />}</Shell>;
}

/** What can be heard while the words are in view. */
const voiceOf = (m: Memory) => (m.heard ? say(m.heard) : m.shelf === 'book' ? sayCard(m.text) : null);

const Title = ({ children }: { children: string }) => <h2 className={children.length > 26 ? 'fsmall' : undefined}>{children}</h2>;
const verseClass = (text: string) => `fverse${text.length > 210 ? ' long' : ''}`;

/** What to do at each step, and the button that goes on to the next. */
const DO: Record<Step, { todo: string; on: string }> = {
  read: { todo: 'Read it a few times, out loud if you can.', on: 'Hide some words' },
  some: { todo: 'Say all of it out loud. Stuck? Tap a word.', on: 'Hide more words' },
  most: { todo: 'Once more, with less to go on.', on: 'Leave only first letters' },
  letters: { todo: 'Say it from the first letters.', on: 'Hide all of it' },
  recall: { todo: 'Say it from memory, out loud if you can. Then check it.', on: '' },
};

interface Tapping extends TapCheck {
  /** Pieces in place. */
  at: number;
  missed: ReadonlySet<number>;
  /** Tiles used up in the bank that is laid out. */
  used: ReadonlySet<number>;
  /** The tile last tapped wrongly, and how many have been for this piece. */
  wrong?: { tile: number; times: number };
}

const bankOf = (t: Tapping) => t.banks.find((b) => t.at < b.to)!;

function WordForWord({ memory, ...props }: CardProps<CardOf<'recite'>> & { memory: Memory }) {
  const { card, answer, onAnswer, onNext, onSkip, onMore } = props;
  const { text } = memory;
  const [step, setStep] = useState<Step>(() => firstStep(currentProgress().confidence[card.id]));
  const [turn] = useState(() => Math.floor(Math.random() * 8));
  const [part, setPart] = useState<{ n: number; hidden: boolean }>();
  const [taps, setTaps] = useState<Tapping>();
  const [writing, setWriting] = useState<Writing>();
  const [focused, setFocused] = useState(true);
  const field = useRef<HTMLInputElement>(null);
  const [check, setCheck] = useState<Recall>();
  const { shown, hidden, show, hide } = useAnswerShown(answer !== undefined);
  const parts = useMemo(() => phrases(text), [text]);
  // The place that has been reached stays clear of the buttons, which cover the end of a longer passage.
  const spot = useRef<HTMLSpanElement>(null);
  useEffect(() => { if (spot.current) showPart(spot.current); }, [taps, part]);
  // How it went is read from the start.
  const verse = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const title = check && verse.current?.closest('.fcard')?.querySelector('h2');
    if (title) showPart(title);
  }, [check]);
  const go = (by: number) => setStep(STEPS[STEPS.indexOf(step) + by]);

  const checked = (r: Recall) => {
    setCheck(r);
    setTaps(undefined);
    setWriting(undefined);
    show();
    if (answer === undefined) onAnswer(suggestFromRecall(r.correct, r.total));
  };
  const again = () => {
    hide();
    setCheck(undefined);
    setStep('recall');
  };
  const wrote = (w: Writing) => {
    if (w.gave !== undefined && w.gave !== writing?.gave) buzz('miss');
    setWriting(w);
  };
  // The last word is in with its last letter. Whatever is typed out of habit after it, such as a space, still belongs to
  // the passage, and must not press the button that comes next.
  useEffect(() => {
    if (!writing || !isWritten(writing)) return;
    const wait = setTimeout(() => checked(written(writing)), 700);
    return () => clearTimeout(wait);
  }, [writing]);
  const tap = (t: Tapping, n: number) => {
    const bank = bankOf(t);
    const { at, pieces } = t;
    if (bank.tiles[n].key !== tileOf(pieces[at]).key) {
      buzz('miss');
      return setTaps({ ...t, missed: new Set(t.missed).add(at), wrong: { tile: n, times: (t.wrong?.times ?? 0) + 1 } });
    }
    buzz('tap');
    if (at + 1 === pieces.length) return checked(tapped(pieces, t.missed));
    setTaps({ ...t, at: at + 1, used: at + 1 === bank.to ? new Set() : new Set(t.used).add(n), wrong: undefined });
  };

  const inQuotes = (words: ReactNode) => (memory.shelf === 'book' ? <>“{words}”</> : words);
  const shell = (body: ReactNode, actions: ReactNode, heard = false) => (
    <Shell {...props} actions={actions} speech={heard ? voiceOf(memory) : null}>
      <Title>{memory.title}</Title>
      {memory.about && <p className="ffrom">{memory.about}</p>}
      {body}
    </Shell>
  );
  const whole = <p ref={verse} key="verse" className={`${verseClass(text)} fanswer`}>{inQuotes(check ? check.words.map((w, i) => <span key={i} className={w.hit ? undefined : 'miss'}>{w.text}</span>) : text)}</p>;

  if (shown) {
    return shell(whole, (
      <>
        <Rate {...props} shown full={onMore !== undefined} todo="" ask="How was it?" said={check && `${check.correct === check.total ? 'Every word' : `${check.correct} of ${check.total}`} right.`} />
        <Toggle key="toggle" shown onShow={show} onHide={again} hide="Hide it">{null}</Toggle>
      </>
    ), true);
  }

  if (taps) {
    const bank = bankOf(taps);
    const next = tileOf(taps.pieces[taps.at]).key;
    const times = taps.wrong?.times ?? 0;
    return shell(
      <p key="taps" className={verseClass(text)}>
        {taps.pieces.slice(0, taps.at).map((w, i) => <span key={i} className={taps.missed.has(i) ? 'miss' : undefined}>{w}</span>)}
        <span ref={spot} className="fgap" aria-hidden>{'\u00a0'}</span>
      </p>,
      <>
        <Ask key="ask" live>{times > 1 ? 'Not that one. The right one is marked.' : times ? 'Not that one. What comes next?' : 'Tap the words in order.'}</Ask>
        <div className="ftiles" role="group" aria-label="Words to choose from">
          {bank.tiles.map((t, n) => {
            const used = taps.used.has(n);
            const hint = !used && times > 1 && t.key === next;
            return (
              <button
                key={n} type="button" aria-disabled={used || undefined} onClick={() => !used && tap(taps, n)}
                className={used ? 'used' : hint ? 'hint' : taps.wrong?.tile === n ? `no no${times % 2}` : undefined}
              >
                {t.label}{hint && <span className="sr-only"> (this one)</span>}
              </button>
            );
          })}
        </div>
        <Quiet onClick={() => setTaps(undefined)}>Go back</Quiet>
      </>,
    );
  }

  const typeIt = <Quiet leadingIcon={<EdIcon name="PenLine" size="sm" aria-hidden />} onClick={() => setWriting(startWriting(text))}>Type it</Quiet>;
  if (writing) {
    const { gave, part: typed, at, words } = writing;
    const all = isWritten(writing);
    const wrong = !all && shownIn(blankOf(words[at]).core, typed).wrong;
    return shell(
      <WriteIn key="write" writing={writing} onType={(t) => wrote(write(writing, t))} onFocused={setFocused} field={field} quoted={memory.shelf === 'book'} className={verseClass(text)} />,
      <>
        <Ask key="ask" live>
          {all ? 'That’s all of it.' : !focused ? 'Tap the passage to go on typing.' : wrong ? 'Not quite. Fix it, or press space.' : gave !== undefined ? `It was “${blankOf(words[gave]).core}.” Keep going.` : 'Type the missing letters.'}
        </Ask>
        <Pair>
          <Quiet onClick={() => setWriting(undefined)}>Go back</Quiet>
          {/* The keyboard stays open. */}
          <Quiet disabled={all} onMouseDown={(e) => e.preventDefault()} onClick={() => { field.current?.focus({ preventScroll: true }); wrote(giveUp(writing)); }}>Show this word</Quiet>
        </Pair>
      </>,
    );
  }

  if (part) {
    const { n } = part;
    const last = n === parts.length - 1;
    return shell(
      <>
        <p key="parts" className={verseClass(text)}>
          {n > 0 && <><Cut key={n} words={wordsOf(parts.slice(0, n).join(''))} step="letters" />{parts[n - 1].match(/\s*$/)![0]}</>}
          {part.hidden ? <Cut key={`h${n}`} words={wordsOf(parts[n])} step="letters" /> : <span ref={spot} key={`s${n}`} className="fpart fanswer">{parts[n]}</span>}
        </p>
        <p className="fplace">Part {n + 1} of {parts.length}</p>
      </>,
      <>
        <Ask>{part.hidden ? (n ? 'Now say it from the start.' : 'Now say it from the first letters.') : n ? 'Read the new part out loud.' : 'Read this part out loud.'}</Ask>
        <Quiet onClick={() => setPart(undefined)}>See all of it</Quiet>
        <CardButton onClick={() => {
          if (!part.hidden) return setPart({ n, hidden: true });
          setPart(last ? undefined : { n: n + 1, hidden: false });
          if (last) setStep('recall');
        }}
        >
          {!part.hidden ? 'Hide it' : last ? 'Hide all of it' : 'Next part'}
        </CardButton>
      </>,
    );
  }

  if (step !== 'recall') {
    const { todo, on } = DO[step];
    const back = step === 'read'
      ? wordCount(text) > LONG && parts.length > 1 && <Quiet onClick={() => setPart({ n: 0, hidden: false })}>Part by part</Quiet>
      : <Quiet onClick={() => go(-1)}>Show more</Quiet>;
    return shell(
      step === 'read' ? whole : <p key="cut" className={`${verseClass(text)} fcuts`}>{inQuotes(<Cut key={step} words={wordsOf(text)} step={step} turn={turn} />)}</p>,
      <>
        <Ask>{todo}</Ask>
        {step === 'letters' ? <Pair>{back}{typeIt}</Pair> : back ? <Pair>{back}{onSkip && answer === undefined && <Hint onClick={onSkip}>Skip</Hint>}</Pair> : answer === undefined && <Skip onSkip={onSkip} />}
        <CardButton key="on" onClick={() => go(1)}>{on}</CardButton>
      </>,
      step === 'read',
    );
  }

  // Said from nothing, and then checked: by tapping, by typing, or by looking.
  return shell(
    <p key="stuck"><button type="button" className="fmore" onClick={() => setStep('letters')}>Stuck? Show the first letters</button></p>,
    <>
      <Ask>{answer === undefined ? DO.recall.todo : 'Now say it once more.'}</Ask>
      <Pair>
        <Quiet leadingIcon={<EdIcon name="Check" size="sm" aria-hidden />} onClick={() => setTaps({ ...tapCheck(text), at: 0, missed: new Set(), used: new Set() })}>Tap the words</Quiet>
        {typeIt}
      </Pair>
      {answer !== undefined && <CardButton data-next="" variant="secondary" onClick={onNext}>Next</CardButton>}
      <Toggle key="toggle" shown={false} onShow={show} onHide={again}>{hidden ? 'Show it again' : 'Show it'}</Toggle>
    </>,
  );
}

/** Takes the keyboard from a cut word that is about to be shown to the next one, or to the button that goes on. */
function onward(word: HTMLElement) {
  const card = word.closest('.fcard')!;
  const cuts = [...card.querySelectorAll<HTMLElement>('.fcut')];
  (cuts[cuts.indexOf(word) + 1] ?? mainButton(card))?.focus({ preventScroll: true });
}

/** A passage with some of its words cut down to their first letters. A tap on one shows it. */
function Cut({ words, step, turn }: { words: string[]; step: Step; turn?: number }) {
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());
  return words.map((w, i) => {
    if (!keyOf(w) || !isCut(i, step, turn)) return <span key={i}>{w}</span>;
    const [, word, gap] = w.match(/^(.*?)(\s*)$/s)!;
    return (
      <span key={i}>
        {seen.has(i) ? <span className="fseen">{word}</span>
          : <button type="button" className="fcut" aria-label={`A word starting with ${keyOf(w)[0]}. Show it.`} onClick={(e) => { onward(e.currentTarget); setSeen(new Set(seen).add(i)); }}>{firstLetters(word)}</button>}
        {gap}
      </span>
    );
  });
}

/** A hadith. Its words here are our own summary, so what is learned is its number and what it reports. */
function Report({ memory, ...props }: CardProps<CardOf<'recite'>> & { memory: Memory }) {
  const { card, answer, onSkip, onMore } = props;
  const { text } = memory;
  const [reading, setReading] = useState(() => firstStep(currentProgress().confidence[card.id]) === 'read');
  const [hint, setHint] = useState(false);
  const [draft, setDraft] = useState<string>();
  const { shown, hidden, show, hide } = useAnswerShown(answer !== undefined);
  const seen = shown || reading;
  const mine = draft?.trim();
  const actions = reading && !shown ? (
    <>
      <Ask>Read it, then say it in your own words.</Ask>
      <Skip onSkip={onSkip} />
      <CardButton key="on" onClick={() => setReading(false)}>Hide it</CardButton>
    </>
  ) : (
    <>
      <Rate {...props} shown={shown} full={onMore !== undefined} todo="What does it report? Say it in your own words." ask="Did you have the main points?">
        <Pair>
          {!hint && <Quiet onClick={() => setHint(true)}>How it begins</Quiet>}
          {draft === undefined && <Quiet leadingIcon={<EdIcon name="PenLine" size="sm" aria-hidden />} onClick={() => setDraft('')}>Type it</Quiet>}
        </Pair>
      </Rate>
      <Toggle key="toggle" shown={shown} onShow={show} onHide={() => { hide(); setReading(false); setHint(false); setDraft(undefined); }} hide="Hide it">{hidden ? 'Show it again' : mine ? 'Compare' : 'Show it'}</Toggle>
    </>
  );
  return (
    <Shell {...props} actions={actions} speech={seen ? voiceOf(memory) : null}>
      <Title>{memory.title}</Title>
      {shown && mine && <p className="fmine fanswer"><strong>You:</strong> {mine}</p>}
      {seen ? (
        <>
          <p className="fnote">Our summary, not the hadith’s own words. Learn its number and what it reports, but don’t quote this as the hadith.</p>
          <p key="report" className={`fread fanswer${text.length > 250 ? ' long' : ''}`}>{text}</p>
        </>
      ) : hint && <p key="hint" className="fread fanswer">{text.split(' ').slice(0, 9).join(' ')}…</p>}
      {draft !== undefined && !shown && <Draft label="What it reports" value={draft} onChange={setDraft} />}
    </Shell>
  );
}

/** The most of a passage that is shown when only its place is asked for. */
const ENOUGH = 260;

/** The words, and which of four places they are from. */
export function CiteCard(props: CardProps<CardOf<'cite'>>) {
  const { card, answer, onAnswer, onNext, onSkip } = props;
  const right = wasRight(card, answer);
  const place = card.options[card.answer];
  const text = card.text.length > ENOUGH ? `${card.text.slice(0, ENOUGH).replace(/\s+\S*$/, '')}…` : card.text;
  const actions = answer !== undefined ? (
    <>
      <p className="fask" data-ed-glide="text" role="status">{right ? 'That’s it.' : 'Not that one. It will come back.'}</p>
      <Next onNext={onNext} />
    </>
  ) : (
    <>
      <EdAnswerGroup layout={card.options.every((o) => o.length <= 22) ? 'tiles' : undefined} aria-label="Places">{card.options.map((o, n) => <EdAnswerOption key={o} label={o} onClick={() => onAnswer(n)} />)}</EdAnswerGroup>
      <Skip onSkip={onSkip} />
    </>
  );
  return (
    <Shell {...props} actions={actions}>
      <p className={card.gist ? 'fread long' : verseClass(text)}>{isQuote(card.ref) ? `“${text}”` : text}</p>
      {answer !== undefined && <p key="place" className="fanswer fplaced">{place}</p>}
    </Shell>
  );
}
