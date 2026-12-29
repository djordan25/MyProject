import Back from '../components/Back';
import { isNative, PHONE_BACKUP, STORE, STORE_OWNER } from '../lib/native';

/** The privacy policy. Both app stores link to this page, so keep it true of the website and the phone app alike. */
export default function Privacy() {
  return (
    <>
      <Back to="/settings" />
      <h1>Privacy</h1>
      <section className="card lesson">
        <h2>The short version</h2>
        <p>
          Apologetics Trainer collects nothing about you. There is no account, no advertising, and no tracking, and
          what you write in the app is never sent to us.
        </p>
        <h2>What is saved, and where</h2>
        <p>
          Your progress, notes, conversation log, and settings are saved only on the device you use. If your phone makes
          its own backups (to {PHONE_BACKUP}), they may include this app’s data, under your control. You can erase your
          progress with Reset progress in Settings, and everything else by deleting the
          app{!isNative && ' or clearing this site’s data in your browser'}.
        </p>
        <h2>Reminders</h2>
        <p>
          Practice reminders are optional and off until you turn them on. The phone app creates them on your phone; no
          server is involved. They never name a lesson, because other people may see your lock screen.
        </p>
        <h2>Listening</h2>
        <p>
          What you listen to is a recording, downloaded from this app’s website the first time you play it and then kept
          on your device. GitHub hosts the website and keeps ordinary server records of downloads, such as internet
          addresses. Without a connection, the voice built into your phone{!isNative && ' or browser'} reads instead. Some of those voices
          work over the internet, in which case the company that makes the voice handles the text being read.
        </p>
        <h2>Supporting the app</h2>
        <p>
          The {isNative ? 'app' : 'phone app'} is free. If you choose to leave a tip or become a Supporter, the payment is made
          through {STORE}, under your account there. {STORE_OWNER} handles your payment details; we never see them, and we
          are not told who you are. The app keeps only a note on your phone that a Supporter plan is active.
        </p>
        <h2>Links to other sites</h2>
        <p>
          References link to sites such as Bible, Quran, and hadith libraries. When you follow a link, that site’s own privacy
          policy applies.{!isNative && ' The website version of this app is hosted by GitHub, which keeps ordinary server records of visits, such as internet addresses.'}
        </p>
        <h2>Changes</h2>
        <p>If this ever changes, this page will change first. Last updated December 27, 2026.</p>
      </section>
    </>
  );
}
