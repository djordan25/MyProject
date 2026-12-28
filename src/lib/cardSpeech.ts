import type { Card } from './cards';
import { CARDS_RECORDED } from './clips';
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
/** The same, for words on the `cards` list, which may not be recorded yet. */
export const sayCard = (text: string | undefined, recorded = CARDS_RECORDED): Speech | undefined => (recorded ? say(text) : undefined);

/** What there is to hear on a card as it opens. Nothing on a question, whose choices have to be read anyway. */
export function openingSpeech(card: Card, recorded = CARDS_RECORDED): Speech | undefined {
  switch (card.kind) {
    case 'objection': {
      if (!card.id.includes('.')) return say(spoken.objection({ objection: card.says }));
      return recordedComeback(card.id) ? sayCard(card.says, recorded) : undefined;
    }
    case 'idea': return sayCard(spoken.idea(card.title, card.line), recorded);
    case 'read': return sayCard(card.text, recorded);
    case 'scripture': return 'quote' in card ? sayCard(card.quote, recorded) : undefined; // a verse is read once its words have loaded
    default: return undefined;
  }
}

/** Only the first comebacks to an objection are on the list. */
export const recordedComeback = (id: string): boolean => id.split('.').length === 2;
