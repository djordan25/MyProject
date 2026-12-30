import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdRadio, EdRadioGroup, EdSwitch } from 'editorial-ui';
import Back from '../components/Back';
import ListenButton from '../components/ListenButton';
import NotSaved from '../components/NotSaved';
import { autoplay } from '../lib/cardSpeech';
import ReminderCard from '../components/ReminderCard';
import { CARDS_RECORDED, getReader, READERS, setReader, type Reader } from '../lib/clips';
import { clearAttempts } from '../lib/exam';
import { clearFeed } from '../lib/feedState';
import { buzz, setVibrates, vibrates } from '../lib/haptics';
import { bridge, isNative } from '../lib/native';
import { forgetful } from '../lib/browser';
import { AUDIENCES, setAudience, useAudience, type Audience } from '../lib/profile';
import { progress } from '../lib/progress';
import { canSpeak, quiet } from '../lib/speech';
import { spoken } from '../lib/spoken';
import { applyTheme, loadTheme, type Theme } from '../lib/theme';

const THEMES: [Theme, string][] = [['auto', 'Automatic'], ['light', 'Light'], ['dark', 'Dark']];

/** Everything that can be set, and what there is to read about the app itself. */
export default function Settings() {
  const audience = useAudience();
  const [theme, setTheme] = useState(loadTheme);
  return (
    <>
      <Back to="/progress" />
      <h1>Settings</h1>
      <section className="setting">
        <h2>I’m preparing to talk with</h2>
        <p className="muted">This sets the order of your path and of today’s cards.</p>
        <EdRadioGroup aria-label="I’m preparing to talk with" className="list choices" value={audience ?? ''} onValueChange={(a) => setAudience(a as Audience)}>
          {AUDIENCES.map((a) => <EdRadio key={a.id} value={a.id} label={a.label} description={a.detail} />)}
        </EdRadioGroup>
      </section>
      <ReminderCard />
      {canSpeak && <Listening />}
      {isNative && <Vibration />}
      <section className="setting">
        <h2>Colors</h2>
        <EdRadioGroup
          aria-label="Colors" orientation="horizontal" className="list choices" value={theme}
          onValueChange={(t) => {
            applyTheme(t as Theme);
            setTheme(t as Theme);
          }}
        >
          {THEMES.map(([id, label]) => <EdRadio key={id} value={id} label={label} />)}
        </EdRadioGroup>
      </section>
      <Backup />
      <section className="setting">
        <h2>About the app</h2>
        <div className="list">
          {[['/intro', 'How it works'], ['/about', 'About and sources'], ['/glossary', 'Glossary'], ['/privacy', 'Privacy'], ...(isNative ? [['/support', 'Support this app']] : [])].map(([to, title]) => (
            <Link key={to} to={to} className="list-row plain"><span className="list-row-title">{title}</span><span aria-hidden className="muted">›</span></Link>
          ))}
        </div>
      </section>
    </>
  );
}

/** Whether cards are read by themselves, and in whose voice, once there is more than one to choose from. */
function Listening() {
  const [reader, choose] = useState(getReader);
  const auto = autoplay.use() === 'on';
  return (
    <section className="setting">
      <h2>Listening</h2>
      <div className="card reminder">
        <EdSwitch
          layout="row" label="Auto-play" description={`Reads each card aloud as you get to it, and each answer as you show it.${CARDS_RECORDED ? '' : ' Some cards have no recording yet.'}`} checked={auto}
          onCheckedChange={(next) => autoplay.set(next ? 'on' : 'off')}
        />
      </div>
      {READERS.length > 1 && (
        <>
          <EdRadioGroup
            aria-label="Voice for listening" orientation="horizontal" className="list choices listen-voice" value={reader}
            onValueChange={(r) => {
              quiet();
              setReader(r as Reader);
              choose(r as Reader);
            }}
          >
            {READERS.map((r) => <EdRadio key={r.id} value={r.id} label={r.label} />)}
          </EdRadioGroup>
          <div className="voice-try"><ListenButton key={reader} segments={[{ text: spoken.sample }]} label="Hear this voice" /></div>
        </>
      )}
    </section>
  );
}

/** Whether the phone gives a light tap as cards change and answers are marked. */
function Vibration() {
  const [on, setOn] = useState(vibrates);
  return (
    <section className="setting">
      <h2>Vibration</h2>
      <div className="card reminder">
        <EdSwitch
          layout="row" label="Feel each card" description="A light tap as a card settles into place, and when an answer is marked." checked={on}
          onCheckedChange={(next) => {
            setVibrates(next);
            setOn(next);
            buzz('tap');
          }}
        />
      </div>
    </section>
  );
}

/** Saves the learner's progress to a file, brings it back from one, or starts again from nothing. */
function Backup() {
  const picker = useRef<HTMLInputElement>(null);
  const save = () => {
    const file = new Blob([progress.exportJson()], { type: 'application/json' });
    if (isNative) {
      void bridge().then((b) => b.shareFile('apologetics-progress.json', file, 'Progress backup'));
      return;
    }
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'apologetics-progress.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000); // a phone may still be asking where to save it
  };
  /** What was under way belongs to the progress that is gone. */
  const forget = () => {
    clearFeed();
    clearAttempts();
  };
  const restore = async (file: File) => {
    if (!confirm('Replace the progress on this device with the backup?')) return;
    if (progress.importJson(await file.text())) forget();
    else alert('That file is not a valid progress backup.');
  };
  const reset = () => {
    if (!confirm('Reset all progress?')) return;
    progress.reset();
    forget();
  };
  return (
    <section className="setting">
      <h2>Your progress</h2>
      <p className="muted">
        {isNative
          ? 'It is saved on this phone, and in the phone’s own backup if you have that turned on. Save a backup file to keep it safe or move it to another device.'
          : 'It is saved on this device only. Download a backup to keep it safe or move it to another device.'}
      </p>
      {forgetful && (
        <p className="muted">
          Safari may clear what a website has saved after 7 days without a visit. Downloading a backup now and then guards against that. So does adding this site to your home screen: open it from there, then restore the backup in it once.
        </p>
      )}
      <NotSaved className="muted" />
      <div className="list">
        <button type="button" className="list-row plain" onClick={save}><span className="list-row-title">{isNative ? 'Save backup' : 'Download backup'}</span></button>
        <button type="button" className="list-row plain" onClick={() => picker.current?.click()}><span className="list-row-title">Restore from backup</span></button>
        <button type="button" className="list-row plain danger" onClick={reset}><span className="list-row-title">Reset progress</span></button>
      </div>
      <input
        ref={picker} type="file" accept="application/json,.json" hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void restore(file);
        }}
      />
    </section>
  );
}
