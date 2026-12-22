import { useState } from 'react';
import { store } from './store';

export type DrillFormat = 'sparring' | 'cards' | 'listen';
const KEY = 'apologetics-drill-format';

function load(): DrillFormat {
  const v = store.get(KEY);
  return v === 'cards' || v === 'listen' ? v : 'sparring';
}

/** Whether objections are practiced as a conversation or as cards; remembered on this device. */
export function useDrillFormat(): [DrillFormat, (f: DrillFormat) => void] {
  const [format, setFormat] = useState(load);
  return [
    format,
    (f) => {
      setFormat(f);
      store.set(KEY, f);
    },
  ];
}
