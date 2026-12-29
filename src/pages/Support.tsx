import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdRadio, EdRadioGroup } from 'editorial-ui';
import Back from '../components/Back';
import { bridge, STORE } from '../lib/native';
import { ICONS, PLANS, useSupport, type IconId } from '../lib/support';

type Bridge = Awaited<ReturnType<typeof bridge>>;
type Offers = Awaited<ReturnType<Bridge['loadOffers']>>;

const SAID = {
  tip: 'Thank you. That helps keep the app going.',
  plan: 'Thank you for becoming a Supporter. You can choose an app icon below.',
  pending: 'Your payment is waiting to be approved. There is no need to pay again.',
  failed: 'That did not go through. Please try again later.',
  restored: 'Your Supporter plan is back.',
  nothing: 'No Supporter plan was found for this account.',
  unreached: 'The store did not answer, so your plan could not be looked up. Please try again.',
  noIcon: 'Your phone would not change the icon. Please try again.',
};

/** The app's mark on one of the icon colors, as the home screen will show it. */
function IconPreview({ bg, mark }: { bg: string; mark: string }) {
  return (
    <svg className="icon-preview" viewBox="0 0 512 512" aria-hidden>
      <rect width="512" height="512" rx="112" fill={bg} />
      <path d="M256 92 L380 140 V250 C380 330 326 392 256 420 C186 392 132 330 132 250 V140 Z" fill="none" stroke={mark} strokeWidth="24" strokeLinejoin="round" />
      <rect x="244" y="170" width="24" height="190" rx="4" fill={mark} />
      <rect x="196" y="218" width="120" height="24" rx="4" fill={mark} />
    </svg>
  );
}

/**
 * Where someone who wants to can help pay for the app: a one-time tip, or a Supporter plan. Phone app only. Nothing
 * here is asked for anywhere else in the app except, rarely, by one line at the end of a round (SupportAsk).
 */
export default function Support() {
  const { supporter, icon } = useSupport();
  const [b, setB] = useState<Bridge | null>(null);
  const [offers, setOffers] = useState<Offers | null>(null);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState('');
  const [tries, setTries] = useState(0);

  useEffect(() => {
    let here = true;
    void bridge().then(async (loaded) => {
      const found = await loaded.loadOffers();
      void loaded.checkSupporter();
      if (!here) return;
      setB(loaded);
      setOffers(found);
    });
    return () => {
      here = false;
    };
  }, [tries]);

  /** One thing at a time: the store's own sheet is open meanwhile. */
  const act = async (what: () => Promise<string>) => {
    if (busy) return;
    setBusy(true);
    setSaid('');
    try {
      setSaid(await what());
    } finally {
      setBusy(false);
    }
  };
  const after = (result: string, done: string) => (result === 'done' ? done : result === 'pending' ? SAID.pending : result === 'failed' ? SAID.failed : '');

  const none = offers !== null && !offers.tips.length && !offers.plans.length;
  return (
    <>
      <Back to="/settings" />
      <h1>Support this app</h1>
      <p className="reading">
        Apologetics Trainer is free, with no ads, and no lesson costs anything. If it has helped you and you would like to
        help pay for the work, you can leave a tip or become a Supporter. Nothing here is required.
      </p>
      <p className="support-said" role="status">{said}</p>

      {offers === null && <p className="muted">Asking {STORE}…</p>}
      {none && (
        <>
          <p>{offers.problem ? 'The store cannot be reached right now.' : `${STORE.replace('the', 'The')} has nothing to offer here yet.`} Please try again later.</p>
          {offers.problem && <p className="fine">It said: {offers.problem}</p>}
          <div className="row support-again"><EdButton onClick={() => { setOffers(null); setTries(tries + 1); }}>Try again</EdButton></div>
        </>
      )}

      {offers && offers.tips.length > 0 && (
        <section className="setting">
          <h2>Leave a tip</h2>
          <p className="muted">One time. You can give again whenever you like.</p>
          <div className="list">
            {offers.tips.map((t) => (
              <button key={t.id} type="button" className="list-row plain" disabled={busy} onClick={() => void act(async () => after(await b!.buyTip(t.id), SAID.tip))}>
                <span className="list-row-title">Tip {t.price}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {supporter ? (
        <section className="setting">
          <h2>You are a Supporter</h2>
          <p className="muted">Thank you. As thanks, choose the icon this app has on your home screen.</p>
          <EdRadioGroup
            aria-label="App icon" orientation="horizontal" className="list choices icons" value={icon}
            onValueChange={(id) => void act(async () => ((await b!.setIcon(id as IconId)) ? '' : SAID.noIcon))}
          >
            {ICONS.map((i) => <EdRadio key={i.id} value={i.id} label={<><IconPreview bg={i.bg} mark={i.mark} />{i.name}</>} />)}
          </EdRadioGroup>
          <div className="list">
            <button type="button" className="list-row plain" onClick={() => void b?.manageSubscription()}>
              <span className="list-row-title">Change or cancel your plan</span><span aria-hidden className="muted">›</span>
            </button>
          </div>
        </section>
      ) : offers && offers.plans.length > 0 && (
        <section className="setting">
          <h2>Become a Supporter</h2>
          <p className="muted">
            A plan that renews until you cancel. As thanks, Supporters can choose a different icon for the app on their
            home screen. Everything else is the same for everyone.
          </p>
          <div className="list">
            {offers.plans.map((plan) => (
              <button key={plan.id} type="button" className="list-row plain" disabled={busy} onClick={() => void act(async () => after(await b!.buyPlan(plan.id), SAID.plan))}>
                <span className="list-row-title">{plan.price} {PLANS.find((x) => x.id === plan.id)!.every}</span>
              </button>
            ))}
          </div>
          <p className="fine">
            Payment is taken through {STORE}. The plan renews automatically at the price shown until you cancel,
            which you can do at any time in your phone’s subscription settings.
          </p>
        </section>
      )}

      {offers && !none && (
        <section className="setting">
          <div className="list">
            {!supporter && (
              <button type="button" className="list-row plain" disabled={busy} onClick={() => void act(async () => ({ back: SAID.restored, none: SAID.nothing, failed: SAID.unreached })[await b!.restorePurchases()])}>
                <span className="list-row-title">Restore a Supporter plan</span>
              </button>
            )}
            {b?.termsUrl && (
              <a className="list-row plain" href={b.termsUrl} target="_blank" rel="noopener noreferrer"><span className="list-row-title">Terms of use</span><span aria-hidden className="muted">›</span></a>
            )}
            <Link to="/privacy" className="list-row plain"><span className="list-row-title">Privacy</span><span aria-hidden className="muted">›</span></Link>
          </div>
          <p className="fine">
            Tips and Supporter plans are payments to the maker of this app. They are not charitable donations and are not
            tax-deductible.
          </p>
        </section>
      )}
    </>
  );
}
