import { useEffect, useRef, useState } from 'react';
import { EdAnswerGroup, EdAnswerOption, EdIcon, type EdIconName } from 'editorial-ui';
import { AUDIENCES, type Audience } from '../lib/profile';

const ICON: Record<Audience, EdIconName> = { skeptic: 'MessageCircleQuestion', muslim: 'Moon', witness: 'DoorOpen', saint: 'Mountain', hindu: 'FlameKindling', doubts: 'CloudRain', all: 'Library' };

/** Why it is asked, said wherever it is. */
export const WHY = 'Different people ask different questions. Your choice puts the lessons you’ll need most at the front.';
export const WHATEVER = 'You’ll still get every lesson, and you can change this any time in Settings.';

const FAITHS = AUDIENCES.filter((a) => a.track);

interface Props {
  /** The id of the question they answer. */
  asked: string;
  /** The answer given, which is then marked while the others step back. */
  chosen?: Audience | null;
  onChoose: (a: Audience) => void;
}

interface Row {
  id: Audience | 'faith';
  icon: EdIconName;
  label: string;
  detail: string;
}

const row = (a: (typeof AUDIENCES)[number]): Row => ({ id: a.id, icon: ICON[a.id], label: a.label, detail: a.detail });

/** The first answers offered. The faiths there is a track for stand as one answer, where the first of them would be. */
const FIRST: Row[] = AUDIENCES.flatMap((a) => {
  if (!a.track) return [row(a)];
  return a === FAITHS[0] ? [{ id: 'faith' as const, icon: 'Users' as const, label: 'A friend of another faith', detail: 'A Muslim, a Hindu, a Jehovah’s Witness or a Latter-day Saint.' }] : [];
});

/** Whom the learner is preparing to talk with: the answers to choose from, drawn like those of a question in the feed. */
export default function Audiences({ asked, chosen = null, onChoose }: Props) {
  const [faiths, setFaiths] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // The shorter list keeps the height of the longer one, so that the question above stays where it is.
  const [height, setHeight] = useState<number>();
  // The answers change under the finger that tapped one, so whoever uses a keyboard or a screen reader goes with them.
  const turned = useRef(0);
  useEffect(() => {
    if (turned.current) box.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  }, [faiths]);
  const turn = (to: boolean) => {
    turned.current = performance.now();
    setHeight(box.current?.offsetHeight);
    setFaiths(to);
  };
  // The second tap of a double tap would land on an answer that was not there for the first.
  const tap = (id: Row['id']) => {
    if (turned.current && performance.now() - turned.current < 350) return;
    if (id === 'faith') turn(true);
    else onChoose(id);
  };
  const isFaith = FAITHS.some((a) => a.id === chosen);
  return (
    <div ref={box} key={String(faiths)} className={`audience-set${turned.current ? ' turned' : ''}`} style={{ minHeight: height }}>
      <EdAnswerGroup aria-labelledby={asked} className="audiences">
        {(faiths ? FAITHS.map(row) : FIRST).map((a) => {
          const right = chosen === a.id || (a.id === 'faith' && isFaith);
          return (
            <EdAnswerOption
              key={a.id} state={chosen === null ? 'open' : right ? 'right' : 'dimmed'} stateLabel="Chosen"
              onClick={() => tap(a.id)}
              label={<span className="audience"><i><EdIcon name={a.icon} size="md" aria-hidden /></i><span><strong>{a.label}</strong><small>{a.detail}</small></span>{a.id === 'faith' && <EdIcon name="ChevronRight" size="sm" aria-hidden />}</span>}
            />
          );
        })}
      </EdAnswerGroup>
      {faiths && chosen === null && <button type="button" className="audience-back" onClick={() => turn(false)}><EdIcon name="ChevronLeft" size="sm" aria-hidden /> Someone else</button>}
    </div>
  );
}
