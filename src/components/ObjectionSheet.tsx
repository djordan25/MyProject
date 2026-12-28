import { Link } from 'react-router-dom';
import { EdDisclosure } from 'editorial-ui';
import type { FollowUp, Objection, Topic } from '../content';
import ListenButton, { objectionSegments } from './ListenButton';
import { sayCard } from '../lib/cardSpeech';
import { saidIn, way } from '../lib/ways';
import RefList from './RefList';
import RefText from './RefText';
import Said from './Said';
import ShareButton from './ShareButton';
import Sheet from './Sheet';

const LEAD = ['If they reply', 'If they push back', 'If they press further', 'And if they then say'];

/** The back-and-forth after the answer: each reply opens to what can be said to it, which may hold further replies. */
function Comebacks({ items, id, depth = 0 }: { items?: FollowUp[]; id: string; depth?: number }) {
  if (!items?.length) return null;
  return (
    <div className="rounds">
      {items.map((f, i) => (
        <EdDisclosure key={f.reply} label={<span className="round-label"><span className="round-num">{LEAD[Math.min(depth, LEAD.length - 1)]}</span><span>“{f.reply}”</span></span>}>
          <Said id={`${id}.${i}`} full={f.answer} />
          <Comebacks items={f.followUps} id={`${id}.${i}`} depth={depth + 1} />
        </EdDisclosure>
      ))}
    </div>
  );
}

/** Everything a lesson has on one objection: the whole answer, its sources, and every comeback. */
export default function ObjectionSheet({ objection, topic, onClose }: { objection: Objection; topic: Topic; onClose: () => void }) {
  const text = saidIn(way.use(), objection.id, objection.response);
  const speech = text === objection.response ? objectionSegments(objection, true) : sayCard(text)?.segments;
  return (
    <Sheet label={objection.objection} title={topic.title} onClose={onClose}>
      <h2>“{objection.objection}”</h2>
      <Said id={objection.id} full={objection.response} className="reading objection-answer" />
      <div className="drill-tools">
        {speech && <ListenButton key={text} segments={speech} />}
        <ShareButton objection={objection} />
      </div>
      <h3>Key points</h3>
      <ul>{objection.keyPoints.map((k) => <li key={k}><RefText text={k} /></li>)}</ul>
      <RefList refs={objection.references} />
      {objection.followUps && <h3>Where it goes from there</h3>}
      <Comebacks items={objection.followUps} id={objection.id} />
      <Link className="btn" to={`/topic/${topic.id}`}>Open the lesson</Link>
    </Sheet>
  );
}
