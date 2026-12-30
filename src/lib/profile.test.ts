import { describe, expect, it } from 'vitest';
import { topLevelTracks } from '../content';
import { AUDIENCES, orderedTopics, orderedTracks } from './profile';
import { forSpeech } from './speech';
import { buildFeed } from './feed';
import { emptyProgress, type Progress } from './progress';

const empty: Progress = emptyProgress();

describe('audience ordering', () => {
  it('puts the Islam track first for a Muslim friend', () => {
    expect(orderedTracks('muslim')[0].id).toBe('islam');
    expect(orderedTracks('skeptic')[0].id).toBe('foundations');
    expect(orderedTopics('muslim')[0].id).toBe('islam-understanding');
  });

  it('puts a faith’s own track first, and still has every track once', () => {
    for (const { id, track } of AUDIENCES) {
      const ids = orderedTracks(id).map((t) => t.id);
      expect(ids[0]).toBe(track ?? 'foundations');
      expect([...ids].sort()).toEqual(topLevelTracks.map((t) => t.id).sort());
    }
    expect(buildFeed(empty, 'witness')[0]).toHaveProperty('topicId', 'jw-understanding');
    expect(buildFeed(empty, 'saint')[0]).toHaveProperty('topicId', 'lds-understanding');
    expect(buildFeed(empty, 'hindu')[0]).toHaveProperty('topicId', 'hin-understanding');
  });

  it('starts doubts with the hardest questions and keeps every topic once', () => {
    const doubts = orderedTopics('doubts');
    expect(doubts[0].id).toBe('problem-of-evil');
    expect(new Set(doubts.map((t) => t.id)).size).toBe(orderedTopics('all').length);
  });

  it('draws the feed’s first new cards from the chosen track', () => {
    expect(buildFeed(empty, 'muslim')[0]).toHaveProperty('topicId', 'islam-understanding');
    expect(buildFeed(empty, 'doubts')[0]).toHaveProperty('topicId', 'problem-of-evil');
  });
});

describe('speech text', () => {
  it('drops bracketed citations and reads verses as words', () => {
    expect(forSpeech('They do not happen to groups (1 Corinthians 15:5-8), and Luke 24:11 says so.')).toBe(
      'They do not happen to groups, and Luke 24, verse 11 says so.',
    );
    expect(forSpeech('Read Quran 4:157-158 slowly.')).toBe('Read Quran 4, verses 157 to 158 slowly.');
  });
});
