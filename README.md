# Apologetics Trainer

A web, iPhone and Android app for learning Christian apologetics: lessons read a card at a time, objection drills, quizzes and games, on a guided path, with progress saved on the device. Installable as a PWA and works offline.

> “Always be prepared to give a defense… But respond with gentleness and respect.” — 1 Peter 3:15

## Stack

- **Vite + React + TypeScript** — static site, no server, no database.
- **EditorialUI v0.10.2** (`github:djordan25/EditorialUi`, pinned to its release commit in `package.json`) — components (`Ed*`) and design tokens (`--ed-*`). Inter Tight and JetBrains Mono are bundled with `@fontsource` so the app works offline. The kit is a private repository: installing needs access to it, and GitHub's builds use a read-only token saved as the `EDITORIAL_UI_TOKEN` Actions secret (when the token expires, make a new one and replace the secret).
- **vite-plugin-pwa** — manifest + service worker (installable, offline).
- **HashRouter + relative base** — deploys to any static host with zero config.
- **localStorage** for progress.
- **Capacitor 9** wraps the same app for the App Store and Google Play (see Phone apps).
- Hosting: free on GitHub Pages, Cloudflare Pages, or Netlify.

## Develop

```sh
npm install
npm run dev       # http://localhost:5173
npm test          # validates content (ids, quiz answers, citations and quotations, key lines, maps, charts, games)
npm run build     # outputs dist/
npm run preview   # serve the production build
```

## Adding content

Lessons live in `src/content/topics/*.ts` (Foundations), `src/content/islam/*.ts` and `src/content/islam/sects/*.ts`, `src/content/witnesses/*.ts` (Jehovah's Witnesses), `src/content/saints/*.ts` (Latter-day Saints) and `src/content/hindu/*.ts` (Hindus), one file per topic (see `src/content/types.ts`). To add a topic, create a file, register it in `src/content/index.ts`, and place it in a track section in `src/content/tracks.ts`. Each topic has:

- `lesson`: sections with a `keyLine`, paragraphs, an optional numbered argument, and scripture references
- `objections`: objection, model response, key points, and nested `followUps`
- `quiz`: a bank of at least 40 multiple-choice questions with explanations, drawn only from the lesson (recall, understanding and applying it in conversation). `src/content/quiz.test.ts` also keeps the right answer from being guessable by length or position
- `furtherReading`

A new topic also needs an emblem in `src/content/emblems/` (a test fails without one). Optional extras, each checked by a test against the lesson's own text:

| File | What it adds | Rule the test enforces |
|---|---|---|
| `src/content/games.ts` | "Sound or weak?" claims and timeline events; `also` names other lessons that date the same event | valid topics, unique ids and labels |
| `src/content/arguments.ts` | arguments that a lesson makes in running text, set out in steps for "Build the argument" | a real lesson; three near misses per step; every lesson has at least one argument, here or numbered in the lesson |
| `src/content/argumentTraps.ts` | near-miss options for the arguments numbered in the lessons | three per step of a real argument, none equal to a real step |
| `src/content/maps.ts` | places on the lesson's map, and the lessons whose places are for the game only | every place is named in the lesson; a lesson's places are all in the United States or all outside it |
| `src/content/placeFacts.ts` | what the lesson says happened at each place | the place is on that lesson's map and is not named in the sentence |
| `src/content/charts.ts` | comparison charts | every row quotes the lesson word for word |

**Accuracy.** Every lesson was written from academic sources and then source-checked by an independent pass; every lesson has since had a second pass. Wikipedia, blogs and apologetics or polemic sites were used only as leads, never as sources. A `keyLine` is a one-sentence summary of its own section; each written one was checked against the section by an independent pass, so that it makes no claim the section does not make and keeps the section’s hedges.

## Lessons

- **Its next cards** (`/learn/:topicId`, `src/pages/LessonRound.tsx`): Start or Continue the lesson deals its next cards full screen, as Today does: parts to read, a question on each, objections to answer. The round ends by saying what is still left to clear the lesson, and can go straight on. It writes to the same record as Today, which then leaves out the cards already done.
- **A tool, not a substitute:** the app says that it does not replace reading the Bible, prayer, a church or real conversations, and points to them: in the introduction, when a day's practice is done (a different line each day, `src/lib/beyond.ts`), when a final exam is passed, on the Practice page and on the About page. These invite and never scold.
- **The lesson page** (`/topic/:topicId`): how far along it is, the three things that clear it (read it, answer its objections, 80% on its questions), and what can be looked up: the whole text on one page, the objections with their full answers, a printable summary with room for notes, and the memory exercises.
- **Go deeper:** on a card that has been read, opens the part it came from over the feed. “Read the whole lesson here” shows the rest of it in the same place, and closing it goes back to the card.
- **Quotation cards:** a scripture quotation that ends its sentence is set apart as a card, colored by source (Bible, Quran, hadith).
- **Argument diagrams:** a numbered argument is drawn as premises on a rail running into the conclusion.
- **Maps:** "Places in this lesson" pins the places a lesson names on coastlines from Natural Earth at 1:50 million (public domain, taken from the `sane-topojson` npm package into `src/content/mapLand.ts`: one drawing for Europe to India, and one for the United States with its lakes and state lines). Coordinates were checked against OpenStreetMap and, for ancient sites, the Pleiades gazetteer.
- **Timelines and charts:** a lesson's dated events are shown on a scaled time axis, and comparison charts sit with the section that discusses them. `/timeline` shows every dated event on one axis.
- **Emblems:** each lesson has its own drawn picture (plain SVG shapes, no faces or figures), shown on the path, the lesson header and in the games.

## Practice features

- **Today (home):** a feed of full-screen cards, one swipe each. A round is up to eighteen: objections to answer out loud and rate, the comeback to each, two parts of a lesson to read, quick questions, arguments to judge, and verses to finish. Each part is its key line, then its essentials usually on two to five short cards (a verse or quotation has a card of its own), then a question that those cards answer; “Go deeper” on the last card opens the full text. The essentials are sentences of the lesson itself, picked by number in `src/content/essentials.ts`, so nothing in the feed is separate text to keep in step; after editing a lesson, run the tests, which name any pick that has moved. New cards come only from the next lesson on the path; cards seen before and now due are mixed in, four on most days and up to nine of the round's twelve questions while many are waiting, so that they do not pile up faster than they are asked. Every day still brings something new from the lesson. A missed card comes back once, a few places on. The top of the screen says about how many minutes of the day's round are left. It ends on a finish card, which says that today's practice is done, and what tomorrow holds and how long that will take. Another round starts only if the learner asks, and is called extra practice. Answers go into the same record as lessons, quizzes and drills, so the feed moves a learner along the path: a lesson counts as read once the essentials of every part have been swiped through, and its quiz as passed once at least ten of its questions have been answered with 80% right. The rules are in `src/lib/feed.ts` and `src/lib/feedState.ts`; the verses are in `src/content/verseGaps.ts`.
- **Rounds:** every quiz, game, challenge, review and exam is played on the same full-screen cards as Today, one question to a card, with the button that moves on always in view. One button, always in the same place at the foot of the card, shows a strong answer or a verse and hides it again, before or after rating it, to say it from memory; that changes no rating. A finished round ends with its cards coming together and a seal pressed onto them (`src/components/Finale.tsx`); a lesson passed, a section and an exam have their own seals. Nothing moves for someone who has turned movement off. On a phone a round has the whole screen; the X goes back to where it was opened, and the slider button holds its options. Opening a lesson from a round and going back returns to the same card (`src/lib/kept.ts`), and the second tap of an accidental double tap is ignored (`src/lib/taps.ts`). Apart from a lesson's own quiz and objections, rounds draw on lessons already started, and on the next ones along the path only where those hold too little for a game. `src/lib/cards.ts` says what a card can ask and how an answer is recorded, `src/lib/rounds.ts` draws each round, `src/components/Cards.tsx` draws each kind of card, and `src/components/Round.tsx` plays any list of them.
- **Answers said in other ways:** a strong answer can be read in full, in a sentence or two of everyday words (Short), or as a question to ask back. The one chosen last is kept for the next answer. The other ways are in `src/content/ways/` by the id of the objection or comeback, and claim nothing that the full answer does not. Every objection and its first comeback has them, which is every one that Today and the lessons deal; a test fails if one is missing. The later comebacks of a long conversation have only their one answer.
- **Listen on every card:** the button at the top of a card reads what the card shows at that moment: the objection, then the strong answer once it is shown, or the text of a reading card or verse. While it reads, it offers Auto-play, which reads each card as it comes into view and each answer as it is shown, until it is turned off there or in Settings (`src/components/CardVoice.tsx`). Quiz questions, arguments to judge and exams are not read. Comebacks, reading cards and the other ways of answering are still to be recorded: until `CARDS_RECORDED` in `src/lib/clips.ts` is turned on they have no button, and Auto-play passes over them.
- **Practice tab:** one big card starts a round of everything (`/round`): ten cards of mixed kinds from the lessons begun, or from the first lesson for someone new. What is due for review comes first, then what has never been asked. It opens with the objection the card shows, and the round grows out of that card. Below it is a small tile for each kind of round by itself, in the color of its cards. Section challenges and exams are listed only while they are open.
- **Awards:** fourteen, each for something the learner can now do (`src/lib/awards.ts`), shown full screen when earned (at once on the day's cards and a lesson's, on leaving any other round, those earned together on one screen, and not at all once an hour has passed) and kept as small seals on the Progress page, where a tap says what one is for or how far there is to go. By design there are no random rewards, leaderboards or messages meant to make anyone feel guilty.
- **Path:** the Path tab shows the next step on one big card, then the road of the track it is on, then the other tracks, in the order set by whom the learner is preparing to talk with. “How the path works” (`src/components/PathHelp.tsx`) says how Today and the path fit together; it is open until it has been closed once. Today and the path are one journey: Today deals the cards of the path's next lesson, and its finish card shows how far along that lesson is.
- **Quizzes draw from the bank:** each quiz asks a fresh random set, with options shuffled every time. Every question answered is scheduled for review: a miss comes back at once, a right answer after 1, 3, 7, 14, 30, 60 and then 120 days (answering early does not rush it, and nor does rating an objection again before its date). Due reviews fill up to half of each quiz, missed ones first, then questions you have not seen, then the rest (`src/lib/quizDraw.ts`). The mixed quiz runs 10, 25, 50 or 100 questions and can ask only the ones due for review.
- **From memory:** recall practice with nothing to pick from: fill the missing word in a key line (typed, forgiving case, accents and a slip in a long word), put a numbered argument's steps in order, or name the passage the lesson cites for a point. It starts from each lesson's page or from Practice (`/recall`), built from the lesson itself (`src/lib/recall.ts`), and every answer is scheduled for review like a quiz question.
- **Conversation (default):** each objection plays out as a conversation. You reply, see a strong answer, then they come back with their next line, following one path through the `followUps` tree. Switch to **One at a time** or **Listen** in the options of Practice → Answer objections; the choice is remembered. A lesson's Objections page lists its objections, and each opens to its full answer, references and every comeback.
- **What's due:** the big button on the Progress page starts a round of only what is due for review (`/due`): up to five objections, five From memory items, ten quiz questions and three passages being memorized, with another round offered while anything is still due (`src/lib/due.ts`). When that comes from more than one track, or from what is being memorized too, each also has a row of its own that starts a round of just those (`/due/:trackId`).
- **First-run focus:** a first visit opens with a few seconds of movement (`src/components/Opening.tsx`): the shield of the phone's launch screen floods the screen with red, three questions come in and an answer follows, and the card says what the app is for. A tap shows the rest at once, and nothing moves for someone who has turned movement off. The next card asks one question and says why: who you are preparing to talk with (a skeptical friend, a friend of another faith, your own doubts, or anyone who asks). A friend of another faith asks once more, for which one (`track` in `src/lib/profile.ts` names the track it puts first). The answer is marked at once, and the card lifts away as a swiped card does. It orders the tracks, the next step and the feed. Change it in Settings.
- **How it works** (`src/components/Intro.tsx`): shown once, after that first question and before any practice, on four or five cards that are swiped as every other card is: one card at a time, answer before you look, how Today and the path fit together, a few minutes and then you're done (with an offer of a daily reminder), and, in the phone app, that the app is free and a tip is welcome but never required. Back from the tip page returns to the card it was opened from. It can be skipped, and is in Settings to look at again.
- **Listen:** in the options of Practice → Answer objections, choose Listen to hear each objection, pause to answer in your head, then hear a strong answer and the key points, hands-free. An objection's full answer has a Listen button too. Bible, Quran and hadith popups have one too. The voice is a recording (see [Recordings](#recordings)); citations in parentheses are skipped. Some phones pause it when the screen locks. While something is read, the lock screen can pause or stop it; once it has ended nothing is left there to play (`src/lib/clips.ts`).
- **Share a card:** on an objection's full answer, Share card makes a 1080×1350 image of the objection, answer, key points and references, and opens the share sheet (or downloads it on desktop).
- **Memorize** (Practice → Memorize, `/verses`): tap Memorize on any Bible, Quran or hadith popup, on the bookmark after a quotation in a lesson, or pick from the sets on the page (`src/content/memorize.ts`; a test checks that each passage is bundled and that each quotation is word for word in its lesson). From a passage of more than about sixty words the popup asks which verses. A new passage is read, then loses a third of its words, two thirds, all but the first letters, and then those; a longer one can be learned part by part, broken where a reader would breathe. It is checked by tapping its words in order, by typing the missing letters into the passage itself (`src/lib/writeIn.ts`; slips of the finger are forgiven, and the line being typed stays in view over the keyboard), or by looking and rating it. A round (`src/pages/MemorizeRound.tsx`) takes up to six passages, asks for each the other way around too (the words, and four places they might be from), and brings back whatever was missed until it is right. The next time is set by the same review schedule as objections, and one or two due passages join the feed. Hadith are here only in our own summaries, so what is learned is the number and what it reports, and the card says so. The method follows published work on [fading cues](https://doi.org/10.3758/s13423-017-1366-9), on recall repeated until right and then again on later days, and on saying things aloud.
- **Conversations:** a private journal of real conversations (Progress → Conversations, `/journal`): who, when, what came up, notes and a next step. Tag the objections that came up by typing roughly what was said; tagged objections you have practiced become due for review, and Practice these opens just those. Entries are saved on the device and included in the progress backup.
- **Settings:** the gear on the Progress page (`/settings`) opens everything that can be set: whom you are preparing to talk with, the daily reminder (phone app only), light or dark colors, and the progress backup. The pages about the app are listed there too.
- **Weak spots:** an option in Practice → Answer objections for those last rated Again or Shaky.
- **Readiness and seals:** each topic shows a readiness ring (lesson, best quiz score, and objection confidence, equally weighted). A topic earns its shield seal when the lesson is read, the quiz is 80% or better and every objection is Solid; a track's seal turns gold when all its topics are sealed.
- **Phone-first:** on small screens the tabs are at the bottom, and the top bar and the footer are left out so that pages start right under the phone's status bar (the footer's links are in Settings, its verse on the About page). Larger tap targets; a round, and the first screen, take the whole screen. Ratings and quiz answers give a short vibration in the phone app and on Android browsers, skipped under reduced motion.
- **Follow-up replies:** many objections include "If they reply…" with the likely next response and how to answer it (`followUps` in the content files).
- **Key-point self-check:** once the answer is shown, tap the key points yours covered. The count suggests a confidence rating.
- **Confidence ratings and spaced repetition:** rate each objection Again (today), Shaky (tomorrow), Solid (1, 3, 7, 14, 30, 60, then 120 days as the run grows) or Could teach it (jumps to 14+ days). Each button shows when the objection will come back.
- **They just said…:** the Search page opens in this mode. Type roughly what someone said and the closest objection or follow-up reply appears with its answer, key points and references, plus other likely matches. Matching is offline and word-based (`src/lib/quickAnswer.ts`); switch to Everything for a plain search. A result in a lesson that is still locked opens over the search, so what it says is never out of reach.
- **Search:** finds lessons, objections and references (try a hadith number). A result opens over the list at the very part it is in, whether or not its lesson is open yet on the path.
- **Summary and notes:** each lesson has a printable one-page review of its main points and objections (`/topic/:topicId/summary`).
- **Glossary:** Islamic terms in plain English (`src/content/glossary.ts`).
- **Progress backup:** download or restore progress in Settings. If part of a saved record is damaged, only that part is dropped. Tabs open side by side share their progress, and a new version of the site loads when the learner next opens Today, Path, Practice or Progress, never during a round, over an unsaved note or before an award has been shown. Settings says so when the browser is not saving, and when it is one that clears a site after a week without a visit (Safari, and every browser on an iPhone).

## Recordings

Everything with a Listen button is recorded with [ElevenLabs](https://elevenlabs.io), in two voices: Philippa (Female, the default) and James (Male). A voice is offered in Settings once it is in `RECORDED` in `src/lib/clips.ts`; James is still to be recorded. `src/lib/spoken.ts` holds the words of every recording and `src/lib/clips.ts` finds, plays and keeps them. Where there is no recording, or no connection the first time, the device's own voice reads instead.

- Each recording is an MP3 named after its words, so a text that is edited falls back to the device's voice until it is recorded again.
- They are kept as `philippa.zip` and `james.zip` with the release named `voice` and not in the repository. The deploy puts them on the website under `voice/`; the phone apps download each from there the first time it is played.
- To record: Actions → Voice → Run workflow. It needs an `ELEVENLABS_API_KEY` secret from an account on a paid plan, sends only texts without a recording, and stops at the number of characters you give it. It starts with “Only count” on, which spends nothing.
- To count on your own computer: `node scripts/record-voice.mjs --to voice --reader philippa --what everything --dry`. `--what` can be `answers` (objections, their answers and key points), `passages`, `cards` (the comebacks, reading cards and other ways of answering, lesson by lesson) or `everything`.

## The guided path, points and games

- **Guided path:** each track is a path, drawn on its page as one road of emblem stops and challenge gates, solid as far as the learner has come and dotted beyond. Its sections fold: the one with the "You are here" marker is open, and the others open with a tap (`src/components/Road.tsx`). Above the road, one big card holds the step to take now (`src/lib/nextUp.ts`). The main tracks come first and their sub-tracks after them (`pathTracks` in `src/lib/profile.ts`). Topics open in order, and a topic is cleared, wherever the work was done, when its lesson is read, every objection has been tried and its quiz is 80% or better. Scoring 90% on the quiz clears it without the lesson (test-out). Topics already begun are never locked, and Search and "They just said…" are always open. Someone who chose "my own questions and doubts" can open the hardest questions at once. The rules are in `src/lib/path.ts`.
- **Section challenges:** each section ends with a challenge of ten mixed objections and comebacks in random order (`/boss/:trackId/:section`). Two misses are allowed. Passing it opens the next section.
- **Final exams:** each track (and each sub-track) ends with an exam (`/exam/:trackId`) that opens once every step of its path is cleared. It asks 30 questions (12 to 24 on tracks of one to three lessons, one per lesson on tracks with more than thirty), shared evenly between the lessons: two thirds multiple choice, one third recall. Nothing is graded until the end, then each miss is shown with its answer, grouped by lesson. 80% passes and earns the exam seal; it can be taken again with a fresh draw. An unfinished exam is kept on the device, and answers join the review schedule. The rules are in `src/lib/exam.ts`.
- **Points and levels:** points are paid for a lesson read, each objection practiced (the same whatever the self-rating, a little more for a review done once it is due), right answers in quizzes and games, and a challenge or exam passed. Ten levels run from Inquirer to Sage; each track also shows a rank. The values are in `XP` and `LEVELS` in `src/lib/progress.ts`.
- **Daily goal and streak:** 30 points a day meets the goal. Days practiced in a row make a streak; one freeze covers a single missed day, and a new one is earned for every seventh day of a run.
- **Fading seals:** a sealed topic whose reviews run more than a week late shows a faded seal until they are done.
- **Games** (the Practice tab): **Volley** plays a topic's follow-up chains as a timed back-and-forth with a combo for answers in a row (the clock can be turned off). **Sound or weak?** asks whether to use an argument as it stands, call it overstated, or leave it alone. **Timeline** asks for sources and events in order, then shows how far apart they are. **Build the argument** removes one step of an argument the lesson makes; the wrong options are written near misses (the real step overstated, reversed or cut loose), each shown with the reason it fails. **Where was it?** asks for one place on a lesson's map, by its mark or by what the lesson says happened there, to be named from four. A round holds only what the lessons begun have covered: what was missed last time first (up to half of it), then what was never asked, then what was asked longest ago. The four games that ask about one kind of thing stay closed until those lessons can fill a round, and their tile says how many lessons are left. The claims and dates are in `src/content/games.ts`, the arguments in `src/content/arguments.ts` and the near misses beside them or in `src/content/argumentTraps.ts`; each points to the lesson that settles it.

## Citation popups

Tapping a Bible, Quran or hadith citation shows the passage text in a popup, with a link to the source site. The texts are bundled in `src/content/data/passages.json` so they work offline:

- Bible: Berean Standard Bible (public domain since 2023). Lesson quotations use the same translation.
- Quran: Marmaduke Pickthall, *The Meaning of the Glorious Koran* (1930, in the public domain in the United States since January 1, 2026), checked against scans of the 1930 edition; `scripts/pickthall-1930.json` holds the corrections. Beneath it the popup shows ClearQuran by Talal Itani (CC BY-ND: free to use, also commercially, with the credit line and with the words unchanged). Lesson quotations use Pickthall, and ClearQuran where noted.
- Hadith: our own summary of each report, written from the Arabic (`src/content/data/hadith-summaries.json`), with a link to the full text on sunnah.com, whose numbering we follow. The English translations are under copyright, so the app holds none of them. Lessons quote a few words where the exact wording matters. Sahih al-Bukhari and Sahih Muslim are the main sources; Sunan Abi Dawud, Jami at-Tirmidhi, Sunan Ibn Majah and Musnad Ahmad can also be cited, and their popups show each hadith's grade.

Some Islam lessons also refer to classical commentaries, the early biography of Muhammad and manuscript scholarship. The app holds no text for those, so they have no popups; they are listed under Further reading.

After adding or changing citations, regenerate it (needs Python 3):

```sh
scripts/fetch-sources.sh            # once: downloads the source texts into .sources/
python3 scripts/build-passages.py
```

`npm test` fails if any citation is missing its passage text, cites a verse or hadith that doesn't exist, or if a quotation followed by a citation doesn't match the wording of the cited passage. The full hadith texts stay in `.sources/` (not in the repository), so `build-passages.py` checks hadith quotations against them and records the checked wording in `src/content/data/hadith-quotes.json`; run it again after changing one. A new hadith needs a summary first, and `npm test` fails if one is missing.

## Deploy

**GitHub Pages:** the workflow in `.github/workflows/deploy.yml` builds and deploys on push to `master` (or `main`). Enable it under *Settings → Pages → Source: GitHub Actions*. (Pages on a private repo needs a paid GitHub plan.)

**Cloudflare Pages / Netlify:** build command `npm run build`, output directory `dist`.

## Phone apps

The iPhone and Android apps are this same app, built with `--mode native` and wrapped by [Capacitor](https://capacitorjs.com). Everything runs on the phone: no server, no account, nothing collected. `isNative` in `src/lib/native.ts` is fixed at build time, so the website contains none of the phone code. What the phone app adds is in `src/native/`:

- **Practice reminders** (`src/lib/reminders.ts`, off until turned on in Settings or when offered on the first visit or at the end of a round): one notification a day at a chosen time, saying how much there is to do and about how long it takes. Days already practiced and days with nothing to do have none; after two weeks away they come once a week. They are worked out again after each practice and handed to the phone, so no server or connection is needed. The wording never names a lesson or a religion, because others may see a lock screen.
- **Safer progress:** a second copy in the phone's own settings store, brought back if the phone clears the web view's storage.
- **Support this app** (Settings → Support this app, `src/pages/Support.tsx`): the app is free, and no lesson costs anything. (Lessons do open in order, so the wording never says that nothing is locked.) Someone who wants to help pay for it can leave a one-time tip or start a Supporter plan, bought through the phone's own store with `@capgo/native-purchases` (no account, no server, and nothing about the buyer reaches the app). A payment that waits for a parent or a bank says so, and one approved later is noticed when it comes through (`src/native/bridge.ts`). A Supporter may choose another home-screen icon (`HomeIconPlugin` in each phone project). The last card of “How it works” mentions it on a first visit. After that the only invitation is one quiet card at the end of a Today round: not before ten days of practice, at most once in ninety days, never beside the reminder offer, and “Don’t show this again” ends it for good (`mayAsk` in `src/lib/support.ts`). These are payments to the app's maker, so the wording never says “donation.”
- **Opening** (`src/native/launch.ts`): the phone's launch screen does not just vanish. Its shield is pressed, and the page opens out from the middle of it.
- **Vibration** (`src/lib/haptics.ts`): a light tap as each card settles into place and when an answer is marked, with a switch in Settings.
- The phone's own voice where Listen has no recording, the share sheet for cards and backups, the Android back button, and status bar colors that follow the theme. Print is hidden.

```sh
npm run build:app             # needs Node 24; builds dist-app/ and copies it into android/ and ios/
npx cap open android          # Android Studio (JDK 21, Android SDK 37)
npx cap open ios              # Xcode, on a Mac
```

Run `npm run build:app` after any change to the app, before building in Android Studio or Xcode. `.github/workflows/apps.yml` builds both apps and tries them on a simulated phone (`.github/device-checks/`) whenever the phone side changes; screenshots are attached to each run.

**Releasing.** Raise `version` in `package.json` for a new version. Every upload also needs a higher build number (`BUILD_NUMBER` for Android; the iPhone's is set by the workflow below).

- *Google Play:* make an upload key once with `keytool -genkeypair -keystore upload.jks -alias upload -keyalg RSA -validity 10000` and keep it, with its password, somewhere safe and outside the repository. Set `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`, then run `./gradlew bundleRelease` in `android/` and upload the `.aab`.
- *App Store:* `.github/workflows/testflight.yml` builds, signs and sends the iPhone app to TestFlight after every merge that changes it, or for any branch from Actions → TestFlight → Run workflow. No Mac is needed, and any of these builds can be submitted to the App Store later. It waits until Apple has gone through the build, so a green run means that it can be installed. Set up once:
  1. Register the App ID `com.apologeticstrainer.app` under [Identifiers](https://developer.apple.com/account/resources/identifiers/list), and add the app with it in [App Store Connect](https://appstoreconnect.apple.com/apps).
  2. In App Store Connect, under Users and Access → Integrations, make a **team key with Admin access** (Apple signs for the store with no lesser one). Its file can be downloaded only once.
  3. Save three secrets in the repository's Settings → Secrets and variables → Actions: `APP_STORE_KEY` (the whole text of the `.p8` file), `APP_STORE_KEY_ID` and `APP_STORE_ISSUER_ID`. Until then the workflow sends nothing.
  4. Under the app's TestFlight tab, make an internal testing group with automatic distribution on, and add the testers.
- The app's identity, `com.apologeticstrainer.app` (in `capacitor.config.ts` and both projects), cannot change after the first upload.
- *Products to create before Support this app can sell anything* (until then its page says the store cannot be reached). The names are fixed in `src/lib/support.ts`, and the app shows the store's own prices:

  | | App Store Connect | Google Play Console |
  |---|---|---|
  | Tips | four **consumable** in-app purchases: `tip_1`, `tip_2`, `tip_3`, `tip_4` (suggested $2.99, $4.99, $9.99, $24.99) | four one-time products with the same ids |
  | Supporter plan | one subscription group with two auto-renewable subscriptions: `supporter_monthly` ($1.99) and `supporter_yearly` ($19.99) | one subscription `supporter` with two base plans: `monthly` and `yearly` |

  Apple also needs the Paid Apps agreement, bank and tax details, and (for the 15% rate) the Small Business Program; Google needs a payments profile. The App Store listing of an app with a subscription must link to the privacy policy and to terms of use: the app links to Apple's standard agreement, so choose that one in App Store Connect. If the app says that the store has nothing to offer yet, first look under Business in App Store Connect: until the Paid Apps agreement, the bank account and the tax forms all say Active, Apple gives the app no products. Then run Actions → TestFlight with “shop” on: it lists each product as Apple has it, and says what is missing. A new product can take an hour to reach the app.
- *Home-screen icons.* `npm run icons` draws the iPhone ones; Android's are vectors in `res/`. On Android each icon is an `activity-alias` in `AndroidManifest.xml`, whose names must never change after release.
- Both stores ask for a privacy policy address: use the site's `#/privacy` page.

## Design: Reading Room

The look is the *Reading Room* design system: EditorialUI's quiet surfaces, hairlines and Inter Tight, plus one signature color, the rubric (vermilion), used only for the objection being answered, round labels, verse numbers and the wax seal. Everything in `src/styles.css` resolves through EditorialUI's `--ed-*` tokens or the app's own `--at-*` tokens defined at its top; never inline a color. What you *do* fills the screen with bold, colored cards. What you *browse* stays quiet, with at most one bold card, at the top, for the thing to do next (`StartCard`), so that the colors keep their meaning. Under it, tracks are list rows (`TrackRow`), what can be opened or practiced is a small tile (`Tile`), citations are set in mono, each lesson has a drawn emblem (`src/content/emblems/`, colored only through five `e-*` classes), and track and section icons are lucide line icons mapped from the content glyphs in `src/lib/icons.ts`. Light and dark both follow EditorialUI's `data-theme`; "auto" resolves the device setting in `src/lib/theme.ts`.

EditorialUI's barrel imports the table libraries its data tables are built on, so `@tanstack/react-table` and `@tanstack/react-virtual` are installed even though the app does not use them; they are tree-shaken out of the build.

EditorialUI's `EdIcon` looks icon names up in the whole lucide set, which would add about 800 KB. `vite.config.ts` swaps it for `src/lib/EdIconShim.tsx` (same API and styles) that resolves names from `src/lib/iconRegistry.ts`. **Add an icon to the registry before using its name**; a test checks every topic and track icon is there.

## Icons

`public/icon.svg` (the wax seal) is the source. Regenerate PNGs with `npm i -D playwright && npm run icons`.

## Store pictures

`npm i -D playwright && npm run shots` writes the pictures the App Store and Google Play ask for to `store/`: nine iPhone screenshots at 1206 × 2622 and again at 1320 × 2868, eight phone screenshots at 1080 × 1920, and Google Play's feature graphic and icon. Each screenshot is a real screen of the phone app under two lines of words. `scripts/make-store-shots.mjs` opens the app as a sample learner (`scripts/store-learner.json`) on a fixed day with a fixed shuffle, so the same pictures come out every time; the words, the screens and the sizes are set at its top. Run it again after a change the pictures should show.
