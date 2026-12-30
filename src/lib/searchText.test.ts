import { describe, expect, it } from 'vitest';
import { topics } from '../content';
import { fold, wordsOf } from './searchText';

describe('searching everything', () => {
  it('finds words however their quotes and accents are typed', () => {
    expect(fold('God’s')).toBe(fold("god's"));
    expect(fold('Gerd Lüdemann and Lemaître')).toBe('gerd ludemann and lemaitre');
    expect(wordsOf('“son of God”, Trinity?')).toEqual(['son', 'of', 'god', 'trinity']);
    expect(wordsOf('Qur’an 4:157.')).toEqual(['quran', '4:157']);
    expect(wordsOf('Al-Qur’an, Qur’anic, Koranic')).toEqual(['quran', 'quranic', 'quranic']);
    expect(wordsOf('a "')).toEqual([]);
  });

  it('looks for the full name behind a short one', () => {
    expect(wordsOf('JW 1914')).toEqual(["jehovah's witness", '1914']);
    expect(wordsOf('LDS')).toEqual(['latter-day saint']);
  });

  it('keeps every text its length, so that matches can be marked', () => {
    for (const t of topics) for (const s of t.lesson) for (const line of s.body) expect(fold(line).length).toBe(line.length);
  });
});
