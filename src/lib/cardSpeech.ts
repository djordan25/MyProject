import type { Card } from './cards';
import type { Segment } from './speech';
import { setting } from './setting';
import { spoken } from './spoken';

/** Whether each card is read as it comes into view. */
export const autoplay = setting('apologetics-autoplay', ['on', 'off'], 'off');

/** What a card's Listen button reads, and what it reads by itself while Auto-play is on. */
export interface Speech {
  segments: Segment[];
  /** Said only when asked for: an answer has just been hidden, and what comes before it was heard already. */
  quiet?: boolean;
}

export const say = (text: string | undefined): Speech | undefined => (text ? { segments: [{ text }] } : undefined);

/** What there is to hear on a card as it opens. Nothing on a question, whose choices have to be read anyway. */
export function openingSpeech(card: Card): Speech | undefined {
  switch (card.kind) {
    case 'objection': {
      if (!card.id.includes('.')) return say(spoken.objection({ objection: card.says }));
      return recordedComeback(card.id) ? say(card.says) : undefined;
    }
    case 'idea': return say(spoken.idea(card.title, card.line));
    case 'read': return say(card.text);
    case 'scripture': return 'quote' in card ? say(card.quote) : undefined; // a verse is read once its words have loaded
    default: return undefined;
  }
}

/** Only the first comebacks to an objection are recorded. */
export const recordedComeback = (id: string): boolean => id.split('.').length === 2;
