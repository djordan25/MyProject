/**
 * Text as a search compares it: lower case, with straight quotes and plain letters, since that is how most keyboards type
 * "God’s" and "Lüdemann". It keeps its length, so a match is in the same place in the text itself.
 */
export const fold = (text: string): string =>
  text.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/ı/g, 'i').replace(/[à-ỿ]/g, (c) => c.normalize('NFD')[0]);

/** The short names that people type, and what the lessons call them. */
const CALLED: Record<string, string> = { jw: "jehovah's witness", jws: "jehovah's witness", lds: 'latter-day saint' };

/** The words of a search, without the punctuation around them. A single letter says too little to search by. */
export const wordsOf = (query: string): string[] =>
  fold(query).split(/\s+/).map((w) => w.replace(/^["'(]+|["').,;:!?]+$/g, '').replace(/^(al-)?(qur'an|koran|quran)/, 'quran')).filter((w) => w.length >= 2).map((w) => CALLED[w] ?? w);
