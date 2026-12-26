import { Link } from 'react-router-dom';
import type { Topic } from '../content';
import { placeVisuals } from '../lib/lessonSteps';
import LessonBody from './LessonBody';
import Sheet from './Sheet';

/** One part of a lesson, for a reader who wants more than its cards say. */
export default function LessonSheet({ topic, section, onClose }: { topic: Topic; section: number; onClose: () => void }) {
  const s = topic.lesson[section];
  return (
    <Sheet label={s.heading} title={topic.title} onClose={onClose}>
      <h2>{s.heading}</h2>
      <LessonBody topic={topic} section={s} index={section} visuals={placeVisuals(topic)} />
      <Link className="btn" to={`/topic/${topic.id}`}>Open the whole lesson</Link>
    </Sheet>
  );
}
