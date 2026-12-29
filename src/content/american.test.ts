import { describe, expect, it } from 'vitest';

/** Everything a reader sees, and the README. The bundled passages keep their translators' own spelling. */
const files = import.meta.glob<string>(['../**/*.{ts,tsx}', '../../README.md', '!./american.test.ts'], { query: '?raw', import: 'default', eager: true });

/** Quotations, titles and names that keep the spelling they were published with, and one stored id. */
const KEPT = [
  'right to be worshipped but Allah', // Sahih al-Bukhari 25
  'judged amongst them', // Sahih al-Bukhari 3043
  'whole copies, be burnt”', // Sahih al-Bukhari 4987
  'the great God and our Saviour Jesus Christ', // King James wording of Titus 2:13
  'Saviours’ Day',
  'Holy Sepulchre',
  'Encyclopaedia of the Qur’ān',
  'An Enquiry into Its Theology',
  'An Historical Enquiry',
  'Reliance of the Traveller',
  'arg-every-fulfilment',
  'the power, and the glory, for ever', // King James wording of Matthew 6:13
  'do I fulfil their desires', // Bhagavad Gita 4.11, Swarupananda
  'worshippers of Devas', // Bhagavad Gita 7.23, Swarupananda
  'one’s own path towards God', // Hindu American Foundation
];

const BRITISH = new RegExp(
  '\\b(' +
    [
      // -ise and -yse, listed by stem so that rise, wise, promise and the like pass
      '(apolog|apostat|christian|historic|author|bapt|canon|civil|critic|emphas|familiar|general|harmon|ideal|memor|minim|organ|popular|real|recogn|social|special|spiritual|standard|summar|symbol|sympath|terror)is(e|es|ed|er|ers|ing|ation|ations)',
      '(anal|paral)ys(e|es|ed|ing)',
      '(behavi|col|fav|flav|harb|hon|hum|lab|neighb|rum|savi|sav|vig)our\\w*',
      'dishonour\\w*',
      '(cent|kilomet|met|theat|sepulch)re[sd]?',
      '(def|off|pret|lic)ence[sd]?',
      'practis(e|es|ed|ing)',
      'sceptic\\w*',
      'judgements?|encyclopaedia|enquir(y|ies)|programmes?|catalogues?|grey|learnt|burnt(?! (offering|brass))',
      '(cancel|label|level|model|quarrel|travel)l(ed|er|ers|ing)',
      'worshipp(ed|er|ers|ing)',
      'fulfil(s|ment)?',
      'amongst|whilst|afterwards|towards|per cent|for ever(?! ?more)',
    ].join('|') +
    ')\\b',
  'gi',
);

describe('American English', () => {
  it('uses American spelling everywhere outside quotations, titles and names', () => {
    expect(Object.keys(files).length).toBeGreaterThan(150);
    for (const [file, raw] of Object.entries(files)) {
      const text = KEPT.reduce((t, k) => t.replaceAll(k, ''), raw);
      expect(text.match(BRITISH) ?? [], file).toEqual([]);
    }
  });

  it('writes dates month first, and puts commas and periods inside closing quotation marks', () => {
    for (const [file, raw] of Object.entries(files)) {
      expect(raw.match(/\b\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December)\b/g) ?? [], file).toEqual([]);
      if (file.includes('.test.')) continue;
      // After ? or ! a comma may stand outside, so that the sentence still reads.
      expect(raw.match(/[^?!\s]”[,.](?!\.)/g) ?? [], file).toEqual([]);
    }
  });
});
