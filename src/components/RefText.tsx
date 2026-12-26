import { parseRef, segmentCitations } from '../lib/references';
import { useOpenPassage } from './PassagePopup';

const OPENS = /\(\s*$/;
const CLOSES = /^[).,;:!?”’]+/;

/**
 * Renders text with Bible, Quran and hadith citations as buttons that open the passage popup. The bracket and
 * punctuation around a citation stay on its line, since a line may otherwise break on either side of a button.
 */
export default function RefText({ text }: { text: string }) {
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
          return <span key={i}>{own}</span>;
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
