/** Full stops that do not end a sentence. */
const ABBREVIATION = /(?:^|[\s(“‘])(?:St|Dr|Mr|Mrs|Ms|Jr|Sr|c|ca|cf|vol|no|v|vv|ch|p|pp|vs|d|b|r|e\.g|i\.e|A\.D|B\.C|U\.S|[A-Z])\.$/;

/** A text as sentences. A full stop inside a number, such as 20.6 or 18.66, does not end one. */
export function sentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (const m of text.matchAll(/[.!?]+[”’"')\]]*\s+(?=[“‘"'([]*[A-Z0-9])/g)) {
    const end = m.index + m[0].length;
    const s = text.slice(start, end).trim();
    if (ABBREVIATION.test(s)) continue;
    out.push(s);
    start = end;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}
