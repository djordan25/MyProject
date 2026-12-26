/**
 * "Finish the verse" cards. The word to supply is in braces; the rest is the bundled Berean Standard Bible text, word
 * for word (checked by a test). The wrong words fit the grammar but say something the verse does not, and none is a
 * wording that another major translation uses there.
 */
export interface VerseGap {
  ref: string;
  text: string;
  wrong: [string, string, string];
}

export const VERSE_GAPS: VerseGap[] = [
  { ref: '1 Peter 3:15', text: 'Always be prepared to give a defense to everyone who asks you the reason for the hope that is in you. But respond with gentleness and {respect}', wrong: ['boldness', 'certainty', 'silence'] },
  { ref: 'Psalm 19:1', text: 'The heavens declare the {glory} of God; the skies proclaim the work of His hands.', wrong: ['mercy', 'patience', 'silence'] },
  { ref: 'Colossians 4:6', text: 'Let your speech always be gracious, seasoned with {salt}, so that you may know how to answer everyone.', wrong: ['honey', 'wisdom', 'silence'] },
  { ref: 'John 14:6', text: 'I am the way and the {truth} and the life. No one comes to the Father except through Me.', wrong: ['light', 'door', 'bread'] },
  { ref: '1 Corinthians 15:14', text: 'And if Christ has not been {raised}, our preaching is worthless, and so is your faith.', wrong: ['baptized', 'believed', 'worshiped'] },
  { ref: 'Romans 5:8', text: 'But God proves His love for us in this: While we were still {sinners}, Christ died for us.', wrong: ['children', 'praying', 'strangers'] },
  { ref: 'Acts 17:11', text: 'they received the message with great eagerness and examined the {Scriptures} every day to see if these teachings were true.', wrong: ['prophets', 'traditions', 'apostles'] },
  { ref: 'John 3:16', text: 'For God so loved the world that He gave His one and only Son, that everyone who {believes} in Him shall not perish but have eternal life.', wrong: ['works', 'delights', 'grows'] },
  { ref: 'Genesis 1:1', text: 'In the {beginning} God created the heavens and the earth.', wrong: ['darkness', 'wilderness', 'garden'] },
  { ref: 'Ephesians 2:8-9', text: 'For it is by {grace} you have been saved through faith, and this not from yourselves; it is the gift of God, not by works, so that no one can boast.', wrong: ['effort', 'knowledge', 'sacrifice'] },
  { ref: '2 Peter 1:16', text: 'For we did not follow cleverly devised fables when we made known to you the power and coming of our Lord Jesus Christ, but we were {eyewitnesses} of His majesty.', wrong: ['students', 'servants', 'defenders'] },
  { ref: 'Romans 1:20', text: 'For since the creation of the world God’s invisible qualities, His eternal power and divine nature, have been clearly seen, being understood from His workmanship, so that men are without {excuse}.', wrong: ['hope', 'fear', 'number'] },
  { ref: 'John 1:1', text: 'In the beginning was the {Word}, and the {Word} was with God, and the {Word} was God.', wrong: ['Light', 'Spirit', 'Law'] },
  { ref: 'Isaiah 53:5', text: 'But He was {pierced} for our transgressions, He was crushed for our iniquities; the punishment that brought us peace was upon Him, and by His stripes we are healed.', wrong: ['rewarded', 'praised', 'anointed'] },
  { ref: 'Romans 6:23', text: 'For the wages of sin is {death}, but the gift of God is eternal life in Christ Jesus our Lord.', wrong: ['shame', 'sorrow', 'pride'] },
  { ref: 'Jude 1:3', text: 'I felt it necessary to write and urge you to contend earnestly for the {faith} entrusted once for all to the saints.', wrong: ['land', 'temple', 'crown'] },
  { ref: 'John 11:25', text: 'I am the {resurrection} and the life. Whoever believes in Me will live, even though he dies.', wrong: ['shepherd', 'vine', 'light'] },
  { ref: 'Acts 4:12', text: 'Salvation exists in no one else, for there is no other {name} under heaven given to men by which we must be saved.', wrong: ['law', 'temple', 'prophet'] },
  { ref: 'Colossians 2:9', text: 'For in Christ all the fullness of the Deity dwells in {bodily} form.', wrong: ['hidden', 'angelic', 'symbolic'] },
  { ref: '1 Timothy 2:5', text: 'For there is one God, and there is one {mediator} between God and men, the man Christ Jesus,', wrong: ['prophet', 'covenant', 'temple'] },
  { ref: 'John 20:28', text: 'Thomas replied, “My Lord and my {God}!”', wrong: ['teacher', 'king', 'friend'] },
  { ref: 'Romans 4:25', text: 'He was delivered over to death for our trespasses and was raised to life for our {justification}.', wrong: ['instruction', 'comfort', 'protection'] },
  { ref: '2 Timothy 3:16', text: 'All Scripture is {God-breathed} and is useful for instruction, for conviction, for correction, and for training in righteousness,', wrong: ['hard to understand', 'man-made', 'secret'] },
  { ref: 'Romans 10:9', text: 'if you confess with your mouth, “Jesus is Lord,” and believe in your heart that God {raised} Him from the dead, you will be saved.', wrong: ['hid', 'kept', 'called'] },
];
