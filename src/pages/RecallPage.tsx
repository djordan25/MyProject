import { Link } from 'react-router-dom';
import Recall from '../components/Recall';
import { openTopics } from '../lib/gamePool';
import { progress, useProgress, XP } from '../lib/progress';

/** Recall practice across every topic that is open: key lines, argument steps and passages, from memory. */
export default function RecallPage() {
  const p = useProgress();
  const open = openTopics(p);
  return (
    <>
      <Link to="/play" className="back">← Practice</Link>
      <h1>From memory</h1>
      <p className="muted">
        Fill the gap in a key line, put an argument’s steps in order, or name the passage the lesson cites, from the {open.length} topics you have opened. What is due for review comes first.
      </p>
      <Recall topics={open} count={10} onFinish={(correct) => progress.award(correct * XP.quizCorrect)} />
    </>
  );
}
