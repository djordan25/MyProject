import { EdButton, EdIcon, EdSwitch } from 'editorial-ui';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bridge, isNative } from '../lib/native';
import { loadReminders, saveReminders, type ReminderSettings } from '../lib/reminders';

/**
 * Turns the daily practice reminder on or off and sets its time. Phone app only: a website cannot remind anyone
 * without a server. With `offer` it is an invitation at the end of a session, shown until the learner answers it once.
 * A `brief` one can simply be passed by, and is then made again later.
 */
export default function ReminderCard({ offer = false, brief = false }: { offer?: boolean; brief?: boolean }) {
  const [s, setS] = useState(loadReminders);
  const [offered] = useState(() => !s.asked && !s.on);
  const [blocked, setBlocked] = useState(false);

  // Permission can be taken away in the phone's settings at any time, so check again whenever the app comes back.
  useEffect(() => {
    if (!isNative) return;
    const check = () => {
      if (document.visibilityState === 'visible' && loadReminders().on) void bridge().then((b) => b.remindersAllowed()).then((ok) => setBlocked(!ok));
    };
    check();
    document.addEventListener('visibilitychange', check);
    return () => document.removeEventListener('visibilitychange', check);
  }, []);

  if (!isNative || (offer && (!offered || (s.asked && !s.on && !blocked)))) return null;

  const save = (next: ReminderSettings) => {
    setS(next);
    saveReminders(next);
    void bridge().then((b) => b.syncReminders());
  };
  const turn = async (on: boolean) => {
    const allowed = !on || (await (await bridge()).askToRemind());
    setBlocked(!allowed);
    save({ ...s, on: on && allowed, asked: true });
  };

  const time = (
    <label className="reminder-time">
      Time
      <input type="time" value={s.time} onChange={(e) => e.target.value && save({ ...s, time: e.target.value })} />
    </label>
  );
  const help = blocked && (
    <p className="reminder-blocked" role="status">
      Notifications are turned off for this app. Turn them on in your phone’s settings, then come back and {offer ? 'tap “Remind me” again' : 'switch the reminder on'}.
    </p>
  );

  if (offer) {
    return (
      <section className="card reminder">
        <h2><EdIcon name="Bell" size="sm" aria-hidden /> {s.on ? 'Reminder set' : 'Want a daily reminder?'}</h2>
        {(s.on || !brief) && <p className="muted">{s.on ? <>You can change the time or turn it off in <Link to="/settings">Settings</Link>.</> : 'One a day, when there is practice to do. It says how long it will take, and it is skipped once you have practiced.'}</p>}
        {help}
        <div className="row">
          {time}
          {!s.on && (
            <>
              <EdButton variant="primary" onClick={() => void turn(true)}>Remind me</EdButton>
              {!brief && !blocked && <EdButton variant="ghost" onClick={() => save({ ...s, asked: true })}>No thanks</EdButton>}
            </>
          )}
        </div>
      </section>
    );
  }

  const more = s.on || blocked;
  return (
    <section className="setting">
      <h2>Daily reminder</h2>
      <div className={`card reminder${more ? ' open' : ''}`}>
        <EdSwitch layout="row" label="Remind me to practice" description="Once a day, when there is practice to do. Skipped on days you have already practiced." checked={s.on && !blocked} onCheckedChange={(on) => void turn(on)} />
        <div className="fold"><div inert={!more}>{help || time}</div></div>
      </div>
    </section>
  );
}
