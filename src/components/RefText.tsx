import { Fragment } from 'react';
import { EdIcon } from 'editorial-ui';
import { quoteRef, quotesIn } from '../content/memorize';
import { parseRef, segmentCitations } from '../lib/references';
import { useOpenPassage } from './PassagePopup';

const OPENS = /\(\s*$/;
const CLOSES = /^[).,;:!?”’]+/;

/** Text with a bookmark after each quotation in it that can be memorized. */
export function QuotedText({ text }: { text: string }) {
  const open = useOpenPassage();
  let at = 0;
  const marked = quotesIn(text).map(({ quote, end }) => {
    const words = text.slice(at, end);
    at = end;
    return (
      <Fragment key={quote.id}>
        {words}
        <button type="button" className="keep" aria-label={`Memorize these words from ${quote.cite}`} onClick={(e) => open(quoteRef(quote), e.currentTarget)}><EdIcon name="Bookmark" size="sm" /></button>
      </Fragment>
    );
  });
  return <>{marked}{text.slice(at)}</>;
}

/**
 * Renders text with Bible, Quran and hadith citations as buttons that open the passage popup. The bracket and
 * punctuation around a citation stay on its line, since a line may otherwise break on either side of a button.
 */
export default function RefText({ text, keep = false }: { text: string; keep?: boolean }) {
  const open = useOpenPassage();
  const segments = segmentCitations(text);
  return (
    <>
      {segments.map((seg, i) => {
        const before = segments[i - 1];
        const after = segments[i + 1];
        if (!seg.ref) {
          let own = seg.text;
          if (after?.ref) own = own.replace(OPENS, '');
          if (before?.ref) own = own.replace(CLOSES, '');
          return <span key={i}>{keep ? <QuotedText text={own} /> : own}</span>;
        }
        return (
          <span key={i} className="cite-hold">
            {before && !before.ref && OPENS.test(before.text) ? '(' : ''}
            <button
              type="button"
              className={`cite ${parseRef(seg.ref)?.kind ?? ''}`}
              title={seg.ref}
              onClick={(e) => open(seg.ref!, e.currentTarget)}
            >
              {seg.text}
            </button>
            {after && !after.ref ? after.text.match(CLOSES)?.[0] : ''}
          </span>
        );
      })}
    </>
  );
}
