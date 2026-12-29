import { EdButton, EdIcon } from 'editorial-ui';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { isNative } from '../lib/native';
import { loadReminders } from '../lib/reminders';
import { loadSupport, mayAsk, saveSupport } from '../lib/support';

/**
 * A quiet invitation to support the app, at the end of a round in the phone app. It waits until the app has been used
 * for a while, shows no more than once in three months, and can be turned off for good (`mayAsk`). It never shows
 * beside the offer of a reminder: one invitation at a time. `seen` says the finish card is the one on screen.
 */
export default function SupportAsk({ seen, days }: { seen: boolean; days: number }) {
  const [asking] = useState(() => {
    const r = loadReminders();
    return isNative && (r.asked || r.on) && mayAsk(loadSupport(), days);
  });
  const [gone, setGone] = useState(false);
  const show = asking && !gone;
  // Counted as shown only once it has been on screen.
  useEffect(() => {
    if (show && seen) saveSupport({ asked: Date.now() });
  }, [show, seen]);
  if (!show) return null;
  return (
    <section className="card reminder">
      <h2><EdIcon name="Heart" size="sm" aria-hidden /> This app is free, and stays free</h2>
      <p className="muted">If it has helped you, you can help pay for the work. Every lesson is free either way.</p>
      <div className="row">
        <EdButton variant="primary" asChild><Link to="/support">See how</Link></EdButton>
        <EdButton variant="ghost" onClick={() => { saveSupport({ never: true }); setGone(true); }}>Don’t show this again</EdButton>
      </div>
    </section>
  );
}
