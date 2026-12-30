import { isNative } from '../lib/native';
import { isSaving } from '../lib/store';

/** Says so when the browser will not save the learner's progress. The phone app has a second copy, which does not depend on it. */
export default function NotSaved({ className }: { className: string }) {
  if (isNative || isSaving()) return null;
  return <p className={className} role="status">This browser is not saving your progress. Its storage is full, or turned off for this site. Download a backup in Settings before you close the page.</p>;
}
