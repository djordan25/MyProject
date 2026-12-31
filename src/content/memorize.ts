/**
 * What there is to learn by heart besides the passages a learner saves from the lessons: sets to start from, and short
 * quotations from books that are neither the Bible, the Quran nor the hadith.
 */

export type ShelfId = 'bible' | 'quran' | 'hadith' | 'book';

export interface MemorySet {
  shelf: ShelfId;
  title: string;
  /** Each with what it says in a few words, where its number alone would tell a newcomer nothing. */
  items: { ref: string; about?: string }[];
}

const verses = (title: string, ...refs: string[]): MemorySet => ({ shelf: 'bible', title, items: refs.map((ref) => ({ ref })) });
const told = (shelf: ShelfId, title: string, items: Record<string, string>): MemorySet => ({ shelf, title, items: Object.entries(items).map(([ref, about]) => ({ ref, about })) });

/** Every reference is bundled in passages.json (checked by a test), and none is in two sets. */
const SETS: MemorySet[] = [
  verses('Why we give answers', '1 Peter 3:15', 'Colossians 4:6', 'Jude 1:3', 'Acts 17:11'),
  verses('God and creation', 'Genesis 1:1', 'Psalm 19:1', 'Romans 1:20', 'Colossians 1:16-17'),
  verses('Who Jesus is', 'John 1:1', 'John 1:14', 'John 8:58', 'John 10:30', 'John 14:9', 'John 20:28', 'Colossians 2:9', 'Hebrews 1:3', 'Titus 2:13'),
  verses('The cross and the resurrection', 'Isaiah 53:5', '1 Corinthians 15:3-4', '1 Corinthians 15:14', 'Romans 4:25', 'Luke 24:39', 'John 11:25', 'Acts 2:32'),
  verses('The gospel', 'John 3:16', 'Romans 3:23', 'Romans 5:8', 'Romans 6:23', 'Ephesians 2:8-9', 'Romans 10:9'),
  verses('The only way', 'John 14:6', 'Acts 4:12', '1 Timothy 2:5'),
  verses('Scripture', '2 Timothy 3:16', 'Luke 24:27', '2 Peter 1:16'),

  told('quran', 'On the Bible', {
    'Quran 3:3': 'God sent down the Torah and the Gospel',
    'Quran 5:47': 'Christians are to judge by the Gospel',
    'Quran 5:68': 'Jews and Christians are to keep the Torah, the Gospel and what their Lord revealed',
    'Quran 10:94': 'If in doubt, ask those who read the Scripture before you',
  }),
  told('quran', 'On Jesus', {
    'Quran 3:45': 'He is a word from God, the Messiah, son of Mary',
    'Quran 19:19': 'Mary is promised a faultless son',
    'Quran 19:33': 'Jesus speaks of the days he is born, dies and is raised alive',
    'Quran 4:157': 'The verse that denies the crucifixion',
  }),
  told('quran', 'On God and the Quran', {
    'Quran 112:1-4': 'God is One. He begets no one, and was not begotten',
    'Quran 5:73': 'Against saying that God is the third of three',
    'Quran 15:9': 'God is the guardian of the Reminder',
    'Quran 6:115': 'Nothing can change God’s words',
    'Quran 4:82': 'If it were not from God, it would not agree with itself',
    'Quran 2:106': 'For a verse abrogated or forgotten, God brings one as good or better',
  }),

  told('hadith', 'How the Quran was written down', {
    'Sahih al-Bukhari 4986': 'Zayd gathers it after the battle of Yamama',
    'Sahih al-Bukhari 4987': 'Uthman sends out copies and has the rest burned',
    'Sahih al-Bukhari 4988': 'Zayd searches for a verse he had heard Muhammad recite',
    'Sahih al-Bukhari 4992': 'Umar hears a surah recited in another way',
    'Sahih Muslim 1452': 'Aisha tells of verses on breastfeeding',
  }),
  told('hadith', 'What Muslims believe and do', {
    'Sahih al-Bukhari 8': 'Islam is built on five things',
    'Sahih Muslim 8': 'Gabriel asks about Islam, faith and excellence',
    'Sahih al-Bukhari 6463': 'Nobody is saved by what he does, unless God covers him with mercy',
  }),
  told('hadith', 'On Muhammad and Jesus', {
    'Sahih al-Bukhari 3': 'How the revelations began',
    'Sahih al-Bukhari 3431': 'Satan touches every newborn but Mary and her son',
    'Sahih al-Bukhari 3448': 'Jesus will come down as a just judge',
  }),
];

export interface Quote {
  id: string;
  set: string;
  /** Where it is from, as it would be named in a conversation. */
  cite: string;
  /** Who is speaking, and of what. Said over the words, since many begin in the middle of a sentence. */
  about: string;
  /** Word for word as the lesson quotes it (checked by a test). */
  text: string;
  topicId: string;
}

const SAINTS = 'Latter-day Saint scripture and teaching';
const WITNESSES = 'Jehovah’s Witnesses in print';
const HINDUS = 'Hindu scriptures and teachers';
const ANCIENT = 'Ancient writers and finds';
const CHRISTIANS = 'Christians through the centuries';
const MOVEMENTS = 'The Nation of Islam and the Ahmadiyya';

export const QUOTES: Quote[] = [
  { id: 'nephi-25-23', set: SAINTS, topicId: 'lds-grace', cite: '2 Nephi 25:23', about: 'The Book of Mormon, on being saved. Some of the church’s leaders say that “after” doesn’t mean “because”', text: 'it is by grace that we are saved, after all we can do.' },
  { id: 'nephi-31-19', set: SAINTS, topicId: 'lds-grace', cite: '2 Nephi 31:19', about: 'The Book of Mormon, on trusting Christ', text: 'relying wholly upon the merits of him who is mighty to save' },
  { id: 'uchtdorf', set: SAINTS, topicId: 'lds-grace', cite: 'Dieter F. Uchtdorf, April 2015', about: 'A leader of the church, on grace', text: 'Salvation cannot be bought with the currency of obedience' },
  { id: 'moroni-10-32', set: SAINTS, topicId: 'lds-grace', cite: 'Moroni 10:32', about: 'The Book of Mormon, on grace. If you', text: 'deny yourselves of all ungodliness, and love God with all your might, mind and strength, then is his grace sufficient for you.' },
  { id: 'moroni-8-18', set: SAINTS, topicId: 'lds-god', cite: 'Moroni 8:18', about: 'The Book of Mormon, on God', text: 'God is not a partial God, neither a changeable being; but he is unchangeable from all eternity to all eternity' },
  { id: 'mosiah-15-1', set: SAINTS, topicId: 'lds-book-of-mormon', cite: 'Mosiah 15:1', about: 'The Book of Mormon, on who would come', text: 'God himself shall come down among the children of men, and shall redeem his people' },
  { id: 'dc-20-17', set: SAINTS, topicId: 'lds-god', cite: 'Doctrine and Covenants 20:17', about: 'Given when the church was organized. God is', text: 'infinite and eternal, from everlasting to everlasting the same unchangeable God' },
  { id: 'dc-130-22', set: SAINTS, topicId: 'lds-god', cite: 'Doctrine and Covenants 130:22', about: 'Joseph Smith in 1843. The Father', text: 'has a body of flesh and bones as tangible as man’s.' },
  { id: 'article-8', set: SAINTS, topicId: 'lds-abraham', cite: 'The eighth Article of Faith', about: 'Its first half, on the Bible', text: 'We believe the Bible to be the word of God as far as it is translated correctly.' },
  { id: 'creeds', set: SAINTS, topicId: 'lds-first-vision', cite: 'Joseph Smith’s account of his first vision', about: 'What he said he was told of the churches', text: 'all their creeds were an abomination in his sight' },
  { id: 'king-follett', set: SAINTS, topicId: 'lds-god', cite: 'Joseph Smith’s sermon of April 1844', about: 'On what God once was, as a church magazine printed it in 1971. The church says that the sermon isn’t scripture', text: 'God himself was once as we are now, and is an exalted man, and sits enthroned in yonder heavens!' },
  { id: 'snow', set: SAINTS, topicId: 'lds-god', cite: 'Lorenzo Snow', about: 'On God and man. The church says that little is taught about its first half', text: 'As man now is, God once was: As God now is, man may be.' },
  { id: 'abraham-essay', set: SAINTS, topicId: 'lds-abraham', cite: 'The church’s essay on the book of Abraham', about: 'On the pieces of papyrus that survive', text: 'none of the characters on the papyrus fragments mentioned Abraham’s name or any of the events recorded in the book of Abraham.' },

  { id: 'wt-2017', set: WITNESSES, topicId: 'jw-governing-body', cite: 'The Watchtower, February 2017', about: 'On how far the Governing Body can be relied on', text: 'The Governing Body is neither inspired nor infallible. Therefore, it can err in doctrinal matters or in organizational direction.' },
  { id: 'wt-2013', set: WITNESSES, topicId: 'jw-governing-body', cite: 'The Watchtower, November 2013', about: 'On what the organization may ask of them in a coming attack on God’s people', text: 'All of us must be ready to obey any instructions we may receive, whether these appear sound from a strategic or human standpoint or not.' },
  { id: 'wt-1972', set: WITNESSES, topicId: 'jw-governing-body', cite: 'The Watchtower, April 1, 1972', about: 'On its own claim that Jehovah’s Witnesses are a “prophet”', text: 'Of course, it is easy to say that this group acts as a ‘prophet’ of God. It is another thing to prove it. The only way that this can be done is to review the record.' },
  { id: 'russell-1889', set: WITNESSES, topicId: 'jw-governing-body', cite: 'Charles Russell, The Time Is at Hand (1889)', about: 'On 1914', text: 'we consider it an established truth that the final end of the kingdoms of this world, and the full establishment of the Kingdom of God, will be accomplished by the end of A.D. 1914.' },
  { id: 'rutherford-1920', set: WITNESSES, topicId: 'jw-governing-body', cite: 'Joseph Rutherford, Millions Now Living Will Never Die (1920)', about: 'On 1925', text: 'we may confidently expect that 1925 will mark the return of Abraham, Isaac, Jacob and the faithful prophets of old.' },
  { id: 'km-1974', set: WITNESSES, topicId: 'jw-governing-body', cite: 'The Witnesses’ monthly newsletter, May 1974', about: 'On members who sold their homes to go and preach', text: 'Certainly this is a fine way to spend the short time remaining before the wicked world’s end.' },
  { id: 'wt-1980', set: WITNESSES, topicId: 'jw-governing-body', cite: 'The Watchtower, 1980', about: 'Looking back on what was said of 1975. Along with words of caution', text: 'there were other statements published that implied that such realization of hopes by that year was more of a probability than a mere possibility.' },
  { id: 'mediator', set: WITNESSES, topicId: 'jw-sharing', cite: 'Worldwide Security Under the “Prince of Peace” (1986)', about: 'One of the Witnesses’ books. It calls Jesus the mediator for 144,000 people. He', text: 'is not the Mediator between Jehovah God and all mankind.' },
  { id: 'nwt-colossians', set: WITNESSES, topicId: 'jw-new-world-translation', cite: 'The Witnesses’ study Bible, on Colossians 1:16', about: 'On the literal wording, “all things.” The note also gives its reasons for “all other things”', text: 'However, such a rendering could give the impression that Jesus was not created but was the Creator himself.' },
  { id: 'nwt-john-1-3', set: WITNESSES, topicId: 'jw-new-world-translation', cite: 'John 1:3 in the New World Translation', about: 'On the Word, through whom all things came into existence', text: 'and apart from him not even one thing came into existence.' },

  { id: 'rig-10-129', set: HINDUS, topicId: 'hin-scriptures', cite: 'Rig Veda 10.129', about: 'A hymn that asks how everything began', text: 'Who verily knows and who can here declare it?' },
  { id: 'rig-10-121', set: HINDUS, topicId: 'hin-scriptures', cite: 'Rig Veda 10.121', about: 'A hymn to one Lord of everything', text: 'What God shall we adore with our oblation?' },
  { id: 'brihad-1-3-28', set: HINDUS, topicId: 'hin-scriptures', cite: 'Brihadaranyaka Upanishad 1.3.28', about: 'A prayer', text: 'Lead me from the unreal to the real! Lead me from darkness to light! Lead me from death to immortality!' },
  { id: 'chandogya-6-8-7', set: HINDUS, topicId: 'hin-scriptures', cite: 'Chandogya Upanishad 6.8.7', about: 'A father to his son, on the hidden source of all things', text: 'It is the True. It is the Self, and thou, O Svetaketu, art it' },
  { id: 'brihad-4-4-5', set: HINDUS, topicId: 'hin-karma', cite: 'Brihadaranyaka Upanishad 4.4.5', about: 'On karma', text: 'a man of good acts will become good, a man of bad acts, bad' },
  { id: 'gita-2-22', set: HINDUS, topicId: 'hin-scriptures', cite: 'Bhagavad Gita 2.22', about: 'Krishna, on the soul', text: 'Even as man casts off worn-out clothes, and puts on others which are new, so the embodied casts off worn-out bodies, and enters into others which are new' },
  { id: 'gita-4-8', set: HINDUS, topicId: 'hin-jesus', cite: 'Bhagavad Gita 4.8', about: 'Krishna, on why he comes', text: 'For the protection of the good, for the destruction of the wicked, and for the establishment of Dharma, I come into being in every age' },
  { id: 'gita-4-11', set: HINDUS, topicId: 'hin-all-paths', cite: 'Bhagavad Gita 4.11', about: 'Krishna, on those who worship him', text: 'In whatever way men worship Me, in the same way do I fulfil their desires.' },
  { id: 'gita-7-23', set: HINDUS, topicId: 'hin-all-paths', cite: 'Bhagavad Gita 7.23', about: 'Krishna, on those who worship other gods (Devas)', text: 'The worshippers of Devas go to the Devas; My devotees too come to Me' },
  { id: 'gita-18-66', set: HINDUS, topicId: 'hin-scriptures', cite: 'Bhagavad Gita 18.66', about: 'Krishna, in the verse that many Hindus love best', text: 'take refuge in Me alone; I will liberate thee from all sins; grieve not' },
  { id: 'vivekananda', set: HINDUS, topicId: 'hin-jesus', cite: 'Swami Vivekananda', about: 'On Jesus, whom he counted as one of many “great Ones”', text: 'If I, as an Oriental, have to worship Jesus of Nazareth, there is only one way left to me, that is, to worship him as God and nothing else.' },
  { id: 'hawaii-monks', set: HINDUS, topicId: 'hin-all-paths', cite: 'A group of Hindu monks in Hawaii', about: 'From a booklet that also says all faiths do good', text: 'In reality, all religions are not the same.' },

  { id: 'tacitus', set: ANCIENT, topicId: 'ancient-writers', cite: 'Tacitus, Annals 15.44', about: 'A Roman historian, about AD 116', text: 'Christus, from whom the name had its origin, suffered the extreme penalty during the reign of Tiberius at the hands of one of our procurators, Pontius Pilatus' },
  { id: 'suetonius', set: ANCIENT, topicId: 'ancient-writers', cite: 'Suetonius, Nero 16', about: 'A Roman writer, on the Christians', text: 'a class of men given to a new and mischievous superstition' },
  { id: 'josephus', set: ANCIENT, topicId: 'ancient-writers', cite: 'Josephus, Antiquities 20.200', about: 'A Jewish historian, on a man stoned in AD 62', text: 'the brother of Jesus, who was called Christ, whose name was James' },
  { id: 'talmud', set: ANCIENT, topicId: 'ancient-writers', cite: 'The Babylonian Talmud, Sanhedrin 43a', about: 'Written down centuries later. Many scholars, though not all, think that it means Jesus', text: 'on the eve of the Passover Yeshu was hanged' },
  { id: 'merneptah', set: ANCIENT, topicId: 'archaeology-and-the-bible', cite: 'The monument of the pharaoh Merneptah', about: 'Carved about 1208 BC', text: 'Israel is laid waste, his seed is not.' },
  { id: 'sennacherib', set: ANCIENT, topicId: 'archaeology-and-the-bible', cite: 'The Assyrian king Sennacherib', about: 'On King Hezekiah, in 701 BC', text: 'Himself, like a caged bird, I shut up in Jerusalem, his royal city.' },
  { id: 'doctrina', set: ANCIENT, topicId: 'islam-outside-writers', cite: 'The Teaching of Jacob', about: 'A Christian tract set in 634, which goes on to call him false. A letter in it says', text: 'a prophet has appeared, coming with the Saracens.' },

  { id: 'muratorian', set: CHRISTIANS, topicId: 'edges-of-the-canon', cite: 'The Muratorian fragment', about: 'On when the Shepherd of Hermas was written', text: 'very recently, in our times, in the city of Rome.' },
  { id: 'athenagoras', set: CHRISTIANS, topicId: 'jw-trinity-spirit', cite: 'Athenagoras, about 177', about: 'Defending the Christians to the emperors. They speak', text: 'of God the Father, and of God the Son, and of the Holy Spirit' },
  { id: 'athanasius', set: CHRISTIANS, topicId: 'lds-god', cite: 'Athanasius', about: 'On God sharing his life with us as a gift. The Son of God', text: 'was made man that we might be made God.' },
  { id: 'irenaeus', set: CHRISTIANS, topicId: 'lds-god', cite: 'Irenaeus', about: 'On God and people', text: 'in this respect God differs from man, that God indeed makes, but man is made.' },
  { id: 'origen-hebrews', set: CHRISTIANS, topicId: 'edges-of-the-canon', cite: 'Origen, on Hebrews', about: 'On who its author was', text: 'who wrote the Epistle, in truth, God knows.' },
  { id: 'origen-rebirth', set: CHRISTIANS, topicId: 'hin-karma', cite: 'Origen, on Matthew', about: 'About the year 250, on souls passing from body to body. The idea', text: 'is foreign to the church of God, and not handed down by the Apostles, nor anywhere set forth in the Scriptures.' },
  { id: 'creed', set: CHRISTIANS, topicId: 'jw-trinity-spirit', cite: 'The Athanasian Creed', about: 'On the three persons', text: 'So the Father is God, the Son is God, and the Holy Ghost is God. And yet they are not three Gods, but one God.' },
  { id: 'douglass', set: CHRISTIANS, topicId: 'noi-answering', cite: 'Frederick Douglass, 1845', about: 'Once a slave himself, on slaveholders’ religion', text: 'between the Christianity of this land, and the Christianity of Christ, I recognize the widest possible difference' },

  { id: 'noi-man', set: MOVEMENTS, topicId: 'noi-overview', cite: 'Elijah Muhammad, “Is God a Spirit or a Man?”', about: 'How that chapter of Message to the Blackman opens', text: 'God is a man and we just cannot make Him other than man' },
  { id: 'noi-fard', set: MOVEMENTS, topicId: 'noi-overview', cite: 'The Nation of Islam’s Muslim Program', about: 'From its last article', text: 'Allah (God) appeared in the Person of Master W. Fard Muhammad, July, 1930' },
  { id: 'noi-bible', set: MOVEMENTS, topicId: 'noi-overview', cite: 'The Nation of Islam’s Muslim Program', about: 'On the Bible, in its statement of belief', text: 'We believe in the truth of the Bible, but we believe that it has been tampered with and must be reinterpreted.' },
  { id: 'ahmad-tomb', set: MOVEMENTS, topicId: 'ahmadiyya-jesus-in-india', cite: 'Mirza Ghulam Ahmad, Jesus in India', about: 'On what became of Jesus. He', text: 'died at the age of 120 years at Srinagar, Kashmir, where his tomb is still to be found in the Khanyar quarter.' },
  { id: 'ahmadi-motto', set: MOVEMENTS, topicId: 'ahmadiyya-overview', cite: 'The Ahmadiyya motto', about: 'First proclaimed in 1980', text: 'Love for all, hatred for none' },
];

/** The set to put first for someone preparing to talk with a friend of that faith. */
export const SET_FOR: Partial<Record<string, string>> = { saint: SAINTS, witness: WITNESSES, hindu: HINDUS };

const QUOTE = 'quote:';
/** What a quotation is saved under. */
export const quoteRef = (q: Quote): string => QUOTE + q.id;
export const isQuote = (ref: string): boolean => ref.startsWith(QUOTE);
const BY_REF = new Map(QUOTES.map((q) => [quoteRef(q), q]));
export const getQuote = (ref: string): Quote | undefined => BY_REF.get(ref);

/** The quotations in a text, in order, each with the place after it and whatever closes it. */
export function quotesIn(text: string): { quote: Quote; end: number }[] {
  if (!text.includes('“')) return [];
  return QUOTES.flatMap((quote) => {
    const at = text.indexOf(quote.text);
    if (at < 0) return [];
    const end = at + quote.text.length;
    return [{ quote, end: end + text.slice(end).match(/^[.,;:!?…’”]*/)![0].length }];
  }).sort((a, b) => a.end - b.end);
}

export const MEMORY_SETS: MemorySet[] = [
  ...SETS,
  ...[...new Set(QUOTES.map((q) => q.set))].map((title): MemorySet => ({ shelf: 'book', title, items: QUOTES.filter((q) => q.set === title).map((q) => ({ ref: quoteRef(q), about: q.text })) })),
];
