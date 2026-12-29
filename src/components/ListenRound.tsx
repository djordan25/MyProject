import { useEffect, useRef, useState, type ReactNode } from 'react';
import { EdIcon, EdIconButton, EdSwipeCard } from 'editorial-ui';
import type { Drill } from '../lib/due';
import { bridge, isNative } from '../lib/native';
import { progress } from '../lib/progress';
import { speak } from '../lib/speech';
import { spoken } from '../lib/spoken';
import { CardButton, EndCard } from './Cards';
import RadioChips from './RadioChips';
import RefText from './RefText';
import { EndActions, RoundScreen, useLeave } from './Round';
import { Option } from './RoundOptions';
import Sheet from './Sheet';
import { useCards } from './useCards';

type Phase = 'idle' | 'objection' | 'think' | 'answer' | 'points';

const THINK = [{ id: 0, label: 'None' }, { id: 5, label: '5 seconds' }, { id: 10, label: '10 seconds' }];
const SPEED = [{ id: 0.9, label: 'Slower' }, { id: 1, label: 'Normal' }, { id: 1.15, label: 'Faster' }];

/** Hands-free practice: reads each objection aloud, leaves time to answer it, then reads a strong answer and moves on. */
export default function ListenRound({ label, parent, deck, options }: { label: string; parent: string; deck: Drill[]; options: ReactNode }) {
  const leave = useLeave(parent);
  const [drawn, setDrawn] = useState(deck);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [think, setThink] = useState(5);
  const [rate, setRate] = useState(1);
  const [choosing, setChoosing] = useState(false);
  const [over, setOver] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const ground = over ? 'finish' : 'objection';
  const stage = useCards(0, ground, 0);
  if (drawn !== deck) {
    setDrawn(deck);
    setI(0);
    setPlaying(false);
    setPhase('idle');
    setOver(false);
  }
  const { objection: o, topic } = deck[Math.min(i, deck.length - 1)];

  useEffect(() => {
    if (!playing) return;
    const said: { id: Phase; text: string; pauseAfter: number }[] = [
      { id: 'objection', text: spoken.title(topic), pauseAfter: 400 },
      { id: 'objection', text: spoken.objection(o), pauseAfter: 300 },
      ...(think ? [{ id: 'think' as const, text: spoken.prompt, pauseAfter: think * 1000 }] : []),
      { id: 'answer', text: spoken.answer(o), pauseAfter: 600 },
      { id: 'points', text: spoken.points(o), pauseAfter: 1500 },
    ];
    stop.current = speak(said, {
      onSegment: (k) => setPhase(said[k].id),
      onEnd: () => {
        setPhase('idle');
        if (i + 1 < deck.length) setI(i + 1);
        else {
          setPlaying(false);
          setOver(true);
        }
      },
      onCut: () => {
        setPlaying(false);
        setPhase('idle');
      },
    }, rate);
    return () => stop.current?.();
  }, [playing, i, deck, think, rate]);

  // A locked phone stops the reading, so its screen stays on.
  useEffect(() => {
    if (!isNative || !playing) return;
    void bridge().then((b) => b.keepAwake(true));
    return () => void bridge().then((b) => b.keepAwake(false));
  }, [playing]);

  const answered = phase === 'answer' || phase === 'points';
  const go = (n: number) => {
    setPhase('idle');
    setI(n);
  };
  const line = phase === 'think' ? 'Your turn. Answer it out loud, or in your head.' : phase === 'objection' ? 'Listen to the objection.' : answered ? 'A strong answer' : isNative ? 'Press play. The screen stays on while it reads.' : 'Press play, and keep the screen on: some phones stop reading when they lock.';
  const actions = (
    <>
      <p className="fask" data-ed-glide="text" aria-live="polite">{line}</p>
      <div className="flisten">
        <EdIconButton aria-label="Previous objection" size="lg" icon={<EdIcon name="SkipBack" size="md" />} onClick={() => go(i - 1)} disabled={i === 0} />
        <CardButton
          leadingIcon={<EdIcon name={playing ? 'Pause' : 'Play'} size="md" aria-hidden />}
          onClick={() => {
            if (!playing) progress.recordPractice();
            setPlaying(!playing);
            setPhase('idle');
          }}
        >
          {playing ? 'Pause' : 'Play'}
        </CardButton>
        <EdIconButton aria-label="Next objection" size="lg" icon={<EdIcon name="SkipForward" size="md" />} onClick={() => go(i + 1)} disabled={i + 1 >= deck.length} />
      </div>
    </>
  );
  const settings = (
    <>
      {options}
      <Option label="Time to answer"><RadioChips label="Time to answer" value={think} onChange={setThink} options={THINK} /></Option>
      <Option label="Speed"><RadioChips label="Speed" value={rate} onChange={setRate} options={SPEED} /></Option>
    </>
  );
  return (
    <RoundScreen
      label={label} stage={stage} ground={ground} total={deck.length} done={over ? deck.length : i} leave={leave} status={`${i + 1} of ${deck.length}`} onOptions={() => setChoosing(true)}
      sheet={choosing && <Sheet low label="Options" title={label} onClose={() => setChoosing(false)}>{settings}</Sheet>}
    >
      {over ? (
        <EndCard
          key="end" title="Round complete" line={`You listened to ${deck.length === 1 ? 'one objection' : `${deck.length} objections`} and a strong answer to each.`}
          actions={<EndActions leave={leave} won again={() => { setOver(false); go(0); }} />}
        />
      ) : <EdSwipeCard key="listen" tone="brand" className="fcard on-objection" label={topic.title} eyebrow={<>Someone says<span className="flesson">{topic.title}</span></>} actions={actions}>
        <p data-ed-glide="resize" className={`fbubble${answered ? ' small' : o.objection.length > 90 ? ' long' : ''}`}><span>{o.objection}</span></p>
        {answered && <div className="freply"><RefText text={o.response} /></div>}
      </EdSwipeCard>}
    </RoundScreen>
  );
}
