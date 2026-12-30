import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { loadPassages, type Passage } from '../lib/passages';
import { parseRef } from '../lib/references';
import { spoken } from '../lib/spoken';
import ListenButton from './ListenButton';
import { EdButton, EdIcon } from 'editorial-ui';
import { progress, useProgress } from '../lib/progress';
import { isOutdated } from '../lib/update';

interface OpenState {
  id: number;
  ref: string;
  anchor: HTMLElement;
}

const PopupContext = createContext<(ref: string, anchor: HTMLElement) => void>(() => {});

/** Opens the passage popup for a citation. */
export const useOpenPassage = () => useContext(PopupContext);

const SOURCE_SITE = { quran: 'quran.com', bukhari: 'sunnah.com', muslim: 'sunnah.com', hadith: 'sunnah.com', bible: 'BibleGateway' } as const;

function Verses({ verses }: { verses: [string, string][] }) {
  return (
    <p>
      {verses.map(([n, text]) => (
        <span key={n}>
          {verses.length > 1 && <sup className="vnum">{n.split(':')[1]}</sup>}
          {text}{' '}
        </span>
      ))}
    </p>
  );
}

export function PassageProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<OpenState | null>(null);
  const current = useRef<OpenState | null>(null);
  current.current = open;
  const openPassage = useCallback((ref: string, anchor: HTMLElement) => {
    const cur = current.current;
    setOpen(cur?.ref === ref && cur.anchor === anchor ? null : { id: Date.now(), ref, anchor });
  }, []);
  // The browser's back button leaves the page the passage was opened from.
  const place = useLocation();
  useEffect(() => setOpen(null), [place]);
  const close = useCallback(() => {
    current.current?.anchor.focus({ preventScroll: true });
    setOpen(null);
  }, []);
  return (
    <PopupContext.Provider value={openPassage}>
      {children}
      {open && <Popup key={open.id} state={open} onClose={close} />}
    </PopupContext.Provider>
  );
}

function Popup({ state, onClose }: { state: OpenState; onClose: () => void }) {
  const { ref, anchor } = state;
  const parsed = parseRef(ref);
  const saved = useProgress().verses.includes(ref);
  const [passage, setPassage] = useState<Passage | null | undefined>(undefined);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    loadPassages()
      .then((all) => live && setPassage(all[ref] ?? null))
      .catch(() => live && setPassage(null));
    return () => {
      live = false;
    };
  }, [ref]);

  // Desktop: anchor the card next to the citation. Phones: CSS turns it into a bottom sheet.
  const place = useCallback(() => {
    const el = box.current;
    if (!el || window.innerWidth < 640) return setPos(null);
    const r = anchor.getBoundingClientRect();
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const gap = 8;
    const below = r.bottom + gap + h <= window.innerHeight || r.top - gap - h < 0;
    setPos({
      top: below ? r.bottom + gap : r.top - gap - h,
      left: Math.min(Math.max(16, r.left), window.innerWidth - w - 16),
    });
  }, [anchor]);

  useLayoutEffect(place, [place, passage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      // The backdrop closes on the click instead. Gone any sooner, that would land on whatever is under it.
      if (!box.current?.contains(t) && !anchor.contains(t) && !t.closest('.passage-backdrop')) onClose();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [anchor, onClose, place]);

  // On a wide screen it cannot take the keyboard until it has its place, because it is hidden before that.
  const placed = pos !== null;
  useEffect(() => box.current?.focus({ preventScroll: true }), [anchor, placed]);

  return (
    <>
      <div className="passage-backdrop" onClick={onClose} aria-hidden />
      <div
        ref={box}
        className={`passage ${parsed?.kind ?? ''}`}
        role="dialog"
        aria-label={ref}
        tabIndex={-1}
        style={pos ? { top: pos.top, left: pos.left } : undefined}
        data-anchored={pos ? 'true' : 'false'}
      >
        <header className="passage-head">
          <div>
            <strong>{ref}</strong>
            {passage && <div className="passage-src">{passage.src}</div>}
          </div>
          <button className="passage-close" onClick={onClose} aria-label="Close">×</button>
        </header>
        <div className="passage-body">
          {passage === undefined && <p className="muted">Loading…</p>}
          {passage === null && (isOutdated()
            ? <><p className="muted">There is a new version of the app, and this passage is in it.</p><EdButton variant="secondary" onClick={() => window.location.reload()}>Load the new version</EdButton></>
            : <p className="muted">Passage text isn’t available offline for this reference.</p>)}
          {passage?.s && <p>{passage.s}</p>}
          {passage?.v && <Verses verses={passage.v} />}
          {passage?.c && (
            <div className="passage-alt">
              <h3>In modern English</h3>
              <Verses verses={passage.c} />
              <p className="passage-credit">
                Translation by Talal Itani,{' '}
                <a href="https://www.clearquran.com" target="_blank" rel="noopener noreferrer">ClearQuran.com</a>
              </p>
            </div>
          )}
          {passage?.note && <p className="passage-note">{passage.note}</p>}
          {passage?.s && parsed && !parsed.url && (
            <p className="passage-note">Sunnah.com does not carry this report, so there is no link to its full text.</p>
          )}
        </div>
        {parsed && (
          <div className="passage-foot">
            {parsed.url && (
              <a className="passage-link" href={parsed.url} target="_blank" rel="noopener noreferrer">
                {passage?.s ? 'Read the full hadith' : 'Read in context'} on {SOURCE_SITE[parsed.kind]} <span aria-hidden>{'↗\uFE0E'}</span>
              </a>
            )}
            {(passage?.v || passage?.s) && <ListenButton segments={[{ text: spoken.passage(ref, passage) }]} />}
            {parsed.kind === 'bible' && passage?.v && (
              <button type="button" className="listen-btn" aria-pressed={saved} onClick={() => progress.toggleVerse(ref)}>
                <EdIcon name={saved ? 'BookmarkCheck' : 'Bookmark'} size="sm" />
                {saved ? 'Memorizing' : 'Memorize'}
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
