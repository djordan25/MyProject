import { useId } from 'react';
import { setAudience } from '../lib/profile';
import Audiences from './Audiences';

/** The first question, on a page reached before it was answered on the first screen: it sets what the app shows first. */
export default function Onboarding() {
  const asked = useId();
  return (
    <section className="card onboarding" aria-labelledby={asked}>
      <h2 id={asked}>Who are you preparing to talk with?</h2>
      <p>This puts the right lessons first. You can change it any time in Settings.</p>
      <Audiences asked={asked} onChoose={setAudience} />
    </section>
  );
}
