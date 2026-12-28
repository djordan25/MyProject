/** The mark pressed into each award's seal, drawn on a 120-unit square. */
const MARKS: Record<string, string> = {
  done: 'M34 62l18 18 34-40',
  'first-answer': 'M34 40h52a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H62L46 92V78H34a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8z',
  'full-round': 'M60 28a32 32 0 1 1-31 24M29 34v18h18M46 61l10 10 19-20',
  'second-look': 'M38 50a26 26 0 1 1-4 16M38 34v17h17',
  'held-ground': 'M60 28l26 10v22c0 17-11 28-26 34-15-6-26-17-26-34V38zM60 44v34M48 56h24',
  'five-solid': 'M34 62l12 12 22-26M58 74l4 4 24-28',
  'lesson-cleared': 'M42 92V32M42 34h40l-10 14 10 14H42',
  'by-heart': 'M60 90C40 75 30 64 30 50a15 15 0 0 1 30-5 15 15 0 0 1 30 5c0 14-10 25-30 40z',
  'first-seal': 'M60 28a20 20 0 1 1 0 40 20 20 0 0 1 0-40zM48 65l-6 28 18-10 18 10-6-28',
  challenge: 'M36 32l42 42M84 32L42 74M36 68l16 16M84 68L68 84M40 80l-8 8M80 80l8 8',
  'real-talk': 'M28 36h40v26H46l-10 9v-9h-8zM76 50h16v26h-8v9l-10-9H54v-6',
  'twenty-five-solid': 'M60 28l9 20 22 3-16 15 4 22-19-11-19 11 4-22-16-15 22-3z',
  exam: 'M60 34l36 15-36 15-36-15zM40 57v18c10 9 30 9 40 0V57M96 49v22',
  'seven-days': 'M60 26c4 15 22 22 22 42a22 22 0 0 1-44 0c0-8 4-13 8-17 0 8 3 11 7 11 6 0 3-16 7-36z',
  'hundred-solid': 'M30 82h60M34 74l-6-34 18 14 14-22 14 22 18-14-6 34z',
};

const EDGE = `${Array.from({ length: 48 }, (_, i) => {
  const a = (i * Math.PI) / 24;
  const r = i % 2 ? 57 : 51;
  return `${i ? 'L' : 'M'}${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`;
}).join('')}Z`;

/** An award as a pressed wax seal, or its plain outline until it is earned. */
export default function AwardSeal({ id, on }: { id: string; on: boolean }) {
  return (
    <svg className={`award-seal${on ? ' on' : ''}`} viewBox="0 0 120 120" aria-hidden>
      <path className="award-wax" d={EDGE} />
      <circle className="award-ring" cx="60" cy="60" r="43" />
      <path className="award-mark" transform="translate(9.6 9.6) scale(.84)" d={MARKS[id]} />
    </svg>
  );
}
