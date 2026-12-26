import { Link } from 'react-router-dom';
import { EdDisclosure } from 'editorial-ui';
import type { FollowUp, Objection, Topic } from '../content';
import ListenButton, { objectionSegments } from './ListenButton';
import RefList from './RefList';
import RefText from './RefText';
import ShareButton from './ShareButton';
import Sheet from './Sheet';

const LEAD = ['If they reply', 'If they push back', 'If they press further', 'And if they then say'];

/** The back-and-forth after the answer: each reply opens to what can be said to it, which may hold further replies. */
function Comebacks({ items, depth = 0 }: { items?: FollowUp[]; depth?: number }) {
  if (!items?.length) return null;
  return (
    <div className="rounds">
      {items.map((f) => (
        <EdDisclosure key={f.reply} label={<span className="round-label"><span className="round-num">{LEAD[Math.min(depth, LEAD.length - 1)]}</span><span>“{f.reply}”</span></span>}>
          <p><RefText text={f.answer} /></p>
          <Comebacks items={f.followUps} depth={depth + 1} />
        </EdDisclosure>
      ))}
    </div>
  );
}

/** Everything a lesson has on one objection: the whole answer, its sources, and every comeback. */
export default function ObjectionSheet({ objection, topic, onClose }: { objection: Objection; topic: Topic; onClose: () => void }) {
  return (
    <Sheet label={objection.objection} title={topic.title} onClose={onClose}>
      <h2>“{objection.objection}”</h2>
      <p className="reading"><RefText text={objection.response} /></p>
      <div className="drill-tools">
        <ListenButton segments={objectionSegments(objection, true)} />
        <ShareButton objection={objection} />
      </div>
      <h3>Key points</h3>
      <ul>{objection.keyPoints.map((k) => <li key={k}><RefText text={k} /></li>)}</ul>
      <RefList refs={objection.references} />
      {objection.followUps && <h3>Where it goes from there</h3>}
      <Comebacks items={objection.followUps} />
      <Link className="btn" to={`/topic/${topic.id}`}>Open the lesson</Link>
    </Sheet>
  );
}
