import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Topic } from '../content';
import { placeVisuals } from '../lib/lessonSteps';
import LessonBody from './LessonBody';

/** One part of a lesson, laid over the feed so that reading more does not lose the learner's place in it. */
export default function LessonSheet({ topic, section, onClose }: { topic: Topic; section: number; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const from = document.activeElement as HTMLElement | null;
    close.current?.focus({ preventScroll: true });
    // A passage opened from here closes first, by its own handler.
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !document.querySelector('.passage') && onClose();
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      from?.focus({ preventScroll: true });
    };
  }, [onClose]);
  const s = topic.lesson[section];
  return (
    <div className="feed-sheet" role="dialog" aria-modal="true" aria-label={s.heading}>
      <div className="feed-sheet-bar">
        <span>{topic.title}</span>
        <button ref={close} type="button" className="sheet-close link-btn" onClick={onClose}>Close</button>
      </div>
      <div className="feed-sheet-body lesson">
        <h2>{s.heading}</h2>
        <LessonBody topic={topic} section={s} index={section} visuals={placeVisuals(topic)} />
        <Link className="btn" to={`/topic/${topic.id}`}>Open the whole lesson</Link>
      </div>
    </div>
  );
}
