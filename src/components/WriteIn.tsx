import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { showLine } from '../lib/keyboard';
import { blankOf, shownIn, type Writing } from '../lib/writeIn';

/**
 * A passage whose missing letters are typed into the passage itself. The words keep the room they need from the start, so
 * that nothing moves as they are filled in, and the line being typed stays in view with the one or two before it.
 *
 * What is typed goes into a field that is not seen. It follows the word being typed, so that the phone, which scrolls to the field, scrolls to the word.
 */
export default function WriteIn({ writing, onType, onFocused, field, quoted, className }: {
  writing: Writing; onType: (typed: string) => void; onFocused: (on: boolean) => void; field: RefObject<HTMLInputElement | null>; quoted: boolean; className: string;
}) {
  const { words, at, part, missed } = writing;
  const box = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLSpanElement>(null);
  const [place, setPlace] = useState({ left: 0, top: 0, height: 24 });
  const blanks = useMemo(() => words.map(blankOf), [words]);

  useLayoutEffect(() => field.current?.focus({ preventScroll: true }), [field]);
  useLayoutEffect(() => {
    if (!now.current) return;
    const word = now.current.getBoundingClientRect();
    const all = box.current!.getBoundingClientRect();
    setPlace({ left: word.left - all.left, top: word.top - all.top, height: word.height });
  }, [at]);
  useEffect(() => { if (now.current) showLine(now.current); }, [at]);

  return (
    <div ref={box} className="fwritten" onClick={() => field.current?.focus({ preventScroll: true })}>
      <p className={className}>
        {quoted && '“'}
        {blanks.map(({ lead, core, tail }, i) => {
          if (i < at || !core) return <span key={i} className={missed.has(i) ? 'miss' : undefined}>{words[i]}</span>;
          if (i > at) return <span key={i} aria-hidden>{lead}{core[0]}<span className="fghost">{core.slice(1)}</span>{tail}</span>;
          const { right, wrong } = shownIn(core, part);
          return (
            <span key={i}>
              {lead}
              <span ref={now} className="fnow">
                <span className="sr-only">blank, starting with </span>{right}
                {wrong ? <span className="fwrong">{wrong}<i /></span> : <i />}
                <span className="fghost" aria-hidden>{core.slice(right.length)}</span>
              </span>
              {tail}
            </span>
          );
        })}
        {quoted && '”'}
      </p>
      <input
        ref={field} className="fwrite" style={place} aria-label="Type the passage" value={writing.typed} onChange={(e) => onType(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onType(`${writing.typed} `); } }} onFocus={() => onFocused(true)} onBlur={() => onFocused(false)}
        type="text" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="next"
      />
    </div>
  );
}
