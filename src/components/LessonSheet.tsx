import { useLayoutEffect, useRef, useState } from 'react';
import { EdButton } from 'editorial-ui';
import type { Topic } from '../content';
import { placeVisuals } from '../lib/lessonSteps';
import LessonBody from './LessonBody';
import Sheet from './Sheet';

/**
 * One part of a lesson, for a reader who wants more than its cards say, and the rest of the lesson around it on request.
 * It lies over the cards, so closing it is always the way back to them.
 */
export default function LessonSheet({ topic, section, onClose }: { topic: Topic; section: number; onClose: () => void }) {
  const [whole, setWhole] = useState(false);
  const here = useRef<HTMLElement>(null);
  const visuals = placeVisuals(topic);
  // The parts before this one come in above it. It stays where the reader is.
  useLayoutEffect(() => {
    if (!whole) return;
    here.current?.focus({ preventScroll: true }); // from the button, which is gone
    here.current?.scrollIntoView({ block: 'start' });
  }, [whole]);
  return (
    <Sheet label={topic.lesson[section].heading} title={topic.title} onClose={onClose}>
      {topic.lesson.map((s, i) => (whole || i === section) && (
        <section key={s.heading} ref={i === section ? here : undefined} tabIndex={-1} className="sheet-part">
          {whole && <p className="eyebrow">Part {i + 1} of {topic.lesson.length}</p>}
          <h2>{s.heading}</h2>
          <LessonBody topic={topic} section={s} index={i} visuals={visuals} />
        </section>
      ))}
      {!whole && topic.lesson.length > 1 && <EdButton variant="secondary" size="xl" fullWidth onClick={() => setWhole(true)}>Read the whole lesson here</EdButton>}
    </Sheet>
  );
}
