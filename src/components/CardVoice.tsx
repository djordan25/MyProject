import { useEffect, useRef, useState } from 'react';
import { autoplay, type Speech } from '../lib/cardSpeech';
import { readyPlayer } from '../lib/clips';
import { isNative } from '../lib/native';
import { canSpeak, speak } from '../lib/speech';

/** Lets a card settle, or an answer come in, before it is read. */
const SETTLE = 450;

/** Browsers play nothing by themselves until the page has been tapped. Then does it now, or as soon as that happens. */
function onceTapped(then: () => void): () => void {
  if (isNative || navigator.userActivation?.hasBeenActive !== false) {
    then();
    return () => undefined;
  }
  const tapped = () => {
    readyPlayer();
    then();
  };
  document.addEventListener('click', tapped, { once: true });
  return () => document.removeEventListener('click', tapped);
}

/**
 * The Listen button at the top of a card, which reads whatever the card shows at that moment. While it reads it offers
 * Auto-play: from then on each card is read as it comes into view, and each answer as it is shown.
 */
export default function CardVoice({ speech, front }: { speech: Speech | undefined; front: boolean }) {
  const auto = autoplay.use() === 'on';
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);
  const words = speech?.segments.map((s) => s.text).join('\n');

  const halt = () => {
    stop.current?.();
    stop.current = undefined;
    setPlaying(false);
  };
  const play = () => {
    const done = () => {
      stop.current = undefined;
      setPlaying(false);
    };
    setPlaying(true);
    stop.current = speak(speech!.segments, { onEnd: done, onCut: done });
  };

  useEffect(() => {
    if (!auto || !front || !words || speech?.quiet || stop.current) return;
    let waiting: (() => void) | undefined;
    const settled = setTimeout(() => (waiting = onceTapped(play)), SETTLE);
    return () => {
      clearTimeout(settled);
      waiting?.();
    };
  }, [auto, front, words]);
  // A card swiped past, or one that now shows something else, stops.
  useEffect(() => halt, [front, words]);

  if (!canSpeak || !words) return null;
  return (
    <span className="fvoice">
      {(playing || auto) && (
        <button type="button" className="fauto" aria-pressed={auto} onClick={() => autoplay.set(auto ? 'off' : 'on')}>Auto-play</button>
      )}
      <button type="button" className={`fplay${playing ? ' on' : ''}`} aria-label={playing ? 'Stop' : 'Listen'} onClick={playing ? halt : play}>
        <svg viewBox="0 0 24 24" aria-hidden>
          {playing ? <path d="M6 9v6M10 5v14M14 8v8M18 10v4" /> : <path d="M4 9v6h4l5 4V5L8 9H4Zm12.5-.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
        </svg>
      </button>
    </span>
  );
}
