export interface Passage {
  /** Source label, e.g. "Quran · Pickthall, 1930". */
  src: string;
  /** Verses as [chapter:verse, text] pairs (Bible and Quran). */
  v?: [string, string][];
  /** The same Quran verses in ClearQuran (Talal Itani). Its license requires the credit line and forbids changing the words. */
  c?: [string, string][];
  /** Our own summary of a hadith. The full English text is under copyright, so the popup links to it instead. */
  s?: string;
  /** Textual note, e.g. for passages missing from the earliest manuscripts. */
  note?: string;
}

let cache: Promise<Record<string, Passage>> | null = null;
let loaded: Record<string, Passage> | undefined;
/** The passages, if they have been loaded by now. */
export const passagesNow = () => loaded;

/** Lazily loads the bundled passage texts (a separate chunk, precached by the service worker). */
export function loadPassages(): Promise<Record<string, Passage>> {
  cache ??= import('../content/data/passages.json').then((m) => m.default as unknown as Record<string, Passage>);
  cache.then((all) => { loaded = all; }, () => { cache = null; }); // so that the next one to ask tries again
  return cache;
}
