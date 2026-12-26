import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  /** Names it for screen readers. */
  label: string;
  title: string;
  onClose: () => void;
  /** Comes only as far up the screen as its contents need. */
  low?: boolean;
  children: ReactNode;
}

/** A sheet laid over the cards, so that looking something up or changing a setting does not lose the learner's place. */
export default function Sheet({ label, title, onClose, low = false, children }: Props) {
  const close = useRef<HTMLButtonElement>(null);
  // Noted before the cards behind the sheet go inert, which takes the focus off them.
  const [from] = useState(() => document.activeElement as HTMLElement | null);
  const done = useRef(onClose);
  done.current = onClose;
  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    // A passage opened from here closes first, by its own handler.
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !document.querySelector('.passage') && done.current();
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      from?.focus({ preventScroll: true });
    };
  }, []);
  const sheet = (
    <div className={`feed-sheet${low ? ' low' : ''}`} role="dialog" aria-modal="true" aria-label={label}>
      <div className="feed-sheet-bar">
        <span>{title}</span>
        <button ref={close} type="button" className="sheet-close link-btn" onClick={onClose}>{low ? 'Done' : 'Close'}</button>
      </div>
      <div className="feed-sheet-body lesson">{children}</div>
    </div>
  );
  return low ? <><div className="sheet-back" onClick={onClose} aria-hidden />{sheet}</> : sheet;
}
