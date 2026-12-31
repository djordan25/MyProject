import { Link } from 'react-router-dom';
import Back from '../components/Back';
import Motto from '../components/Motto';
import RefText from '../components/RefText';
import { READERS } from '../lib/clips';
import { isNative } from '../lib/native';

export default function About() {
  return (
    <>
      <Back to="/settings" />
      <h1>About and sources</h1>
      <Motto className="motto" />
      <section className="card lesson">
        <h2>What this is</h2>
        <p>
          A training tool for Christians who want to give a reason for their hope: short lessons, objection drills with
          model answers, and quizzes. Progress is stored only on your device.
        </p>
        <p>
          Each objection comes with the exchange that usually follows: what the other person is likely to say to your
          answer, how to reply, what they say to that, and so on for as many rounds as the real argument runs. Open
          each round in turn after you have tried your own answer.
        </p>
        <p>
          Each quiz draws ten questions at random from the topic’s bank and shuffles the answers, so a second attempt
          is a different test. The mixed quiz and the games ask only about lessons you have started: what you missed comes back
          first, then what you have not been asked. A game stays closed until those lessons can fill a round of it.
        </p>
        <p>
          The Islam Specialization has sub-tracks for the groups you are most likely to meet: Sunni and Shia Muslims,
          Quran-only Muslims, the Ahmadiyya, the Nation of Islam, the Druze, and Alawites and Alevis. Jehovah’s Witnesses,
          Latter-day Saints and Hindus each have a track of their own.
        </p>
      </section>
      <section className="card lesson">
        <h2>What this is not</h2>
        <p>
          It is a tool, and only one of them. It is no substitute for reading the Bible itself, for prayer, or for a church
          where people know you. The verses here are short pieces, chosen to answer a question. Read them where they stand,
          in your own Bible, with what comes before and after.
        </p>
        <p>
          Nor is it the only way to practice. Talk with a friend who disagrees with you, and listen more than you speak. Read
          a good book on one question. Ask a pastor or an older Christian how they would answer.
        </p>
        <p>
          <RefText text="And a person is not a quiz to get right. Paul said that with all knowledge, but without love, he would be nothing (1 Corinthians 13:1-2)." />
        </p>
      </section>
      <section className="card lesson">
        <h2>Sources and translations</h2>
        <p><strong>Bible:</strong> Berean Standard Bible (public domain). Lesson quotations and popups use the same text.</p>
        <p>
          <strong>Quran:</strong> <em>The Meaning of the Glorious Koran</em> by Marmaduke Pickthall (1930, public domain
          in the United States), an English Muslim, checked against scans of the 1930 edition. Lessons quote it unless
          they say otherwise. Words in (parentheses) are his additions and are not in the Arabic. His English is
          old-fashioned, so each popup also shows a modern translation: Translation by Talal Itani,{' '}
          <a href="https://www.clearquran.com" target="_blank" rel="noopener noreferrer">ClearQuran.com</a>,
          shown unchanged under the{' '}
          <a href="https://creativecommons.org/licenses/by-nd/4.0/" target="_blank" rel="noopener noreferrer">CC BY-ND 4.0</a> license.
        </p>
        <p>
          <strong>Hadith:</strong> Sahih al-Bukhari and Sahih Muslim, the two collections Sunni Muslims regard as most
          authentic, numbered as on sunnah.com. The English translations are under copyright, so popups give our own
          short summary, written from the Arabic, with a link to the full text. A summary is not a translation: follow
          the link before you rely on the exact words. Lessons quote a few words where the wording itself matters.
        </p>
        <p>
          These three are the backbone of the Islam Specialization. Some lessons also cite other hadith collections
          (Abu Dawud, Tirmidhi, Ibn Majah, Musnad Ahmad), whose popups show how Muslim scholars grade each report, and
          refer to classical Muslim commentaries, the early biography of Muhammad, and manuscript scholarship. What
          the lessons say about the commentaries (al-Tabari, Ibn Kathir, the Jalalayn) and about Ibn Ishaq’s biography
          has been checked against their text; the app describes them without showing the text in a popup. The
          manuscript lesson is drawn from published scholarship, listed under its Further reading.
        </p>
        <p>
          The sub-track lessons also describe the history and teaching of particular communities. Those facts are
          taken from each community’s own publications, from primary texts and from published scholarship and
          standard reference works. Encyclopedias that anyone can edit are not used as a source. For closed
          communities such as the Druze and the Alawites, whose teaching is not public, the lessons say what outside
          scholars report and say that it is a report.
        </p>
        <p>
          What the lessons say Jehovah’s Witnesses believe is taken from their own website, magazines, books and Bible, and
          each is named with its date. Their New World Translation is under copyright, so lessons quote only the few words
          whose wording matters. Websites run by former members or by critics are not used as a source.
        </p>
        <p>
          What the lessons say Latter-day Saints believe is taken from their church’s own scriptures, essays, handbook and
          talks, and from the Joseph Smith Papers, which it publishes. The Egyptian papyri are described from the church’s
          own essay and from the work of Egyptologists. Here too, websites run by critics are not used as a source.
        </p>
        <p>
          What the lessons say Hindus believe is taken from their scriptures in translations by Hindu teachers and by
          scholars, from teachers such as Shankara, Ramanuja and Vivekananda in their own words, and from Hindu groups that
          explain their faith to others. Hindus differ about a great deal, so the lessons try to say who holds which view.
        </p>
      </section>
      <section className="card lesson">
        <h2>The voices</h2>
        <p>
          The voices you hear are not people in a studio. They are computer voices made by{' '}
          <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer">ElevenLabs</a>, reading the words on the
          screen. Citations in parentheses are left out.{READERS.length > 1 && <> Choose between two voices in <Link to="/settings">Settings</Link>.</>}
        </p>
      </section>
      <section className="card lesson">
        <h2>How accuracy is checked</h2>
        <p>
          Every reference must point to a real verse or hadith, and every quotation that is followed by a reference
          must match the wording of that passage; the app’s automated tests fail otherwise. Each hadith summary was
          compared with the Arabic and then checked a second time. Tap any reference to read the passage or its summary,
          and follow the link in the popup to see it in context.
        </p>
        <p>No tool replaces your own checking. If something looks wrong, read the source and correct it.</p>
      </section>
      {isNative && (
        <section className="card lesson">
          <h2>How it is paid for</h2>
          <p>
            The app is free, with no ads, and no lesson costs anything. It is paid for by its maker and by people who choose
            to <Link to="/support">support it</Link>.
          </p>
        </section>
      )}
    </>
  );
}
