import Feed from '../components/Feed';
import Onboarding from '../components/Onboarding';
import { useAudience } from '../lib/profile';

/** Home is the feed. A first visit is asked one question before it. */
export default function Home() {
  const audience = useAudience();
  if (audience) return <Feed key={audience} audience={audience} />;
  return (
    <>
      <section className="hero">
        <h1>Be ready with an answer</h1>
        <p>Learn the arguments, practice answering real objections, and test yourself, a few minutes at a time. One question first, so the app can point you to the right place.</p>
      </section>
      <Onboarding current={null} />
    </>
  );
}
