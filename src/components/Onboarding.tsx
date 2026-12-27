import { useId } from 'react';
import { setAudience } from '../lib/profile';
import Audiences, { WHATEVER, WHY } from './Audiences';

/** The first question, on a page reached before it was answered on the first screen: it sets what the app shows first. */
export default function Onboarding() {
  const asked = useId();
  return (
    <section className="card onboarding" aria-labelledby={asked}>
      <h2 id={asked}>Who are you preparing to talk with?</h2>
      <p>{WHY} {WHATEVER}</p>
      <Audiences asked={asked} onChoose={setAudience} />
    </section>
  );
}
