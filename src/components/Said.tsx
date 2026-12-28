import { hasWays, saidIn, way, WAYS } from '../lib/ways';
import RadioChips from './RadioChips';
import RefText from './RefText';

/** An answer to read, in the way chosen last, with the choice of the others where there are any. */
export default function Said({ id, full, className }: { id: string; full: string; className?: string }) {
  const said = way.use();
  return (
    <>
      {hasWays(id) && <RadioChips label="How it is said" value={said} onChange={way.set} options={WAYS} />}
      <p className={className}><RefText text={saidIn(said, id, full)} /></p>
    </>
  );
}
