import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { subtracksOf, topLevelTracks, type Topic } from '../content';

/** A round's options, kept in its address: a link can set them, and the back button still leaves the round. */
export function useOptions(): [URLSearchParams, (key: string, value: string | null) => void] {
  const [params, setParams] = useSearchParams();
  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  return [params, set];
}

/** One of a round's options under its name. */
export const Option = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="ropt">
    <span aria-hidden>{label}</span>
    {children}
  </div>
);

export function TrackOption({ value, onChange }: { value: string | null; onChange: (id: string | null) => void }) {
  return (
    <Option label="Track">
      <select aria-label="Track" value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">All tracks</option>
        {topLevelTracks.flatMap((t) => [t, ...subtracksOf(t)]).map((t) => <option key={t.id} value={t.id}>{t.parent ? `— ${t.title}` : t.title}</option>)}
      </select>
    </Option>
  );
}

export function LessonOption({ topics, value, onChange }: { topics: Topic[]; value: string; onChange: (id: string) => void }) {
  return (
    <Option label="Lesson">
      <select aria-label="Lesson" value={value} onChange={(e) => onChange(e.target.value)}>
        {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>
    </Option>
  );
}
