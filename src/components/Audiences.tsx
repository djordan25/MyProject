import { EdAnswerGroup, EdAnswerOption, EdIcon, type EdIconName } from 'editorial-ui';
import { AUDIENCES, type Audience } from '../lib/profile';

const ICON: Record<Audience, EdIconName> = { skeptic: 'MessageCircleQuestion', muslim: 'Moon', doubts: 'CloudRain', all: 'Library' };

/** Why it is asked, said wherever it is. */
export const WHY = 'Different people ask different questions. Your choice puts the lessons you’ll need most at the front.';
export const WHATEVER = 'You’ll still get every lesson, and you can change this any time in Settings.';

interface Props {
  /** The id of the question they answer. */
  asked: string;
  /** The answer given, which is then marked while the others step back. */
  chosen?: Audience | null;
  onChoose: (a: Audience) => void;
}

/** Whom the learner is preparing to talk with: the answers to choose from, drawn like those of a question in the feed. */
export default function Audiences({ asked, chosen = null, onChoose }: Props) {
  return (
    <EdAnswerGroup aria-labelledby={asked} className="audiences">
      {AUDIENCES.map((a) => (
        <EdAnswerOption
          key={a.id} state={chosen === null ? 'open' : chosen === a.id ? 'right' : 'dimmed'} stateLabel="Chosen" onClick={() => onChoose(a.id)}
          label={<span className="audience"><i><EdIcon name={ICON[a.id]} size="md" aria-hidden /></i><span><strong>{a.label}</strong><small>{a.detail}</small></span></span>}
        />
      ))}
    </EdAnswerGroup>
  );
}
