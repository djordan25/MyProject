/** Lower case, letters only, so that capitals, accents and punctuation do not count against a typed answer. */
export const plain = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

function distance(a: string, b: string): number {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return d[b.length];
}

const TURNS = /^(a|de|dis|ex|il|im|in|ir|non|un)?$/;
/** Whether two words differ only in an opening that turns one into the opposite of the other: "dependent" and "independent", "exclusive" and "inclusive". */
function opposite(a: string, b: string): boolean {
  let same = 0;
  while (same < Math.min(a.length, b.length) && a.at(-1 - same) === b.at(-1 - same)) same++;
  return a !== b && TURNS.test(a.slice(0, a.length - same)) && TURNS.test(b.slice(0, b.length - same));
}

/** Whether a typed word matches, forgiving one slip in a word of six letters or more and two in one of ten or more. */
export function wordMatches(typed: string, word: string): boolean {
  const a = plain(typed);
  const b = plain(word);
  if (!a || opposite(a, b)) return false;
  const slack = b.length >= 10 ? 2 : b.length >= 6 ? 1 : 0;
  return distance(a, b) <= slack;
}
