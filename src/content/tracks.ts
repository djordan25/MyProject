import type { Track } from './types';

export const tracks: Track[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    icon: '✦',
    summary: 'The core case for Christianity: truth, God’s existence, science, the Bible, who Jesus is, the resurrection, and the hard questions people ask.',
    sections: [
      {
        title: 'Starting points',
        description: 'Whether truth can be known at all.',
        topicIds: ['truth-and-relativism'],
      },
      {
        title: 'Does God exist?',
        description: 'The case for a Creator, and whether science counts against it.',
        topicIds: ['existence-of-god', 'science-and-faith'],
      },
      {
        title: 'Can we trust the Bible?',
        description: 'How the Bible came to us, why its record of Jesus is reliable, and what to do with the verses translators dispute.',
        topicIds: ['reliability-of-scripture', 'how-we-got-the-bible', 'disputed-translations'],
      },
      {
        title: 'Books outside the Bible',
        description: 'Why Bibles differ in length, and the Apocrypha, the other gospels and the books at the edge: what they are, and why they are not in the Bible.',
        topicIds: ['canons-compared', 'old-testament-apocrypha', 'other-gospels', 'edges-of-the-canon'],
      },
      {
        title: 'Evidence outside the Bible',
        description: 'What ancient writers and archaeology confirm, what they cannot, and the hardest objections drawn from the same evidence.',
        topicIds: ['ancient-writers', 'archaeology-and-the-bible'],
      },
      {
        title: 'Who is Jesus?',
        description: 'His claims, the prophecies about him, his resurrection, and whether he is the only way.',
        topicIds: ['identity-of-jesus', 'fulfilled-prophecy', 'resurrection', 'jesus-only-way'],
      },
      {
        title: 'Hard questions',
        description: 'The objections people feel most deeply.',
        topicIds: ['problem-of-evil', 'hard-passages'],
      },
      {
        title: 'In conversation',
        description: 'How to listen, ask questions and bring the conversation to Jesus.',
        topicIds: ['having-the-conversation'],
      },
    ],
  },
  {
    id: 'islam',
    title: 'Islam Specialization',
    icon: '☪',
    summary: 'An in-depth course on talking with Muslims: what Islam teaches, how its claims hold up when tested, and why Christianity is true.',
    intro: [
      'The backbone of this specialization is three sources: the Bible, the Quran, and the two hadith collections Sunni Muslims regard as most authentic, Sahih al-Bukhari and Sahih Muslim. These are sources a Muslim cannot simply dismiss. Some lessons also draw on other hadith collections (with their grading shown), classical Muslim commentaries and biographies, and manuscript scholarship. Each is named for what it is, so you know how much weight it carries.',
      'Quran quotations follow Marmaduke Pickthall’s 1930 translation, and words in (parentheses) are his additions. Where his English is hard to follow, a lesson may quote Talal Itani’s ClearQuran instead. Hadith numbers follow sunnah.com. Bible quotations follow the Berean Standard Bible. Tap a Bible or Quran citation to read the passage, or a hadith citation to read our summary with a link to the full text.',
      '“Always be prepared to give a defense… But respond with gentleness and respect” (1 Peter 3:15). We critique ideas, never people.',
    ],
    sections: [
      {
        title: 'Start here',
        description: 'Understand Islam accurately before you answer it.',
        topicIds: ['islam-understanding', 'islam-branches'],
      },
      {
        title: 'Testing Islam’s claims',
        description: 'Hard questions about the Quran and the life of Muhammad, from Islam’s own sources.',
        topicIds: ['islam-dilemma', 'islam-misunderstands-christianity', 'islam-crucifixion', 'islam-muhammad-tested', 'islam-muhammad-warfare'],
      },
      {
        title: 'Reliability of the Quran and hadith',
        description: 'How the Quran was collected and standardized, the readings in print today, hard questions about its consistency, its history and its stories, and how far the hadith can be trusted.',
        topicIds: ['islam-quran-oral', 'islam-quran-preservation', 'islam-quran-manuscripts', 'islam-quran-readings', 'islam-quran-consistency', 'islam-quran-history', 'islam-quran-sources', 'islam-hadith-reliability'],
      },
      {
        title: 'Evidence outside Islam',
        description: 'What early writers outside Islam and archaeology show about Muhammad and the first Muslims, what they cannot show, and the Muslim replies drawn from the same evidence.',
        topicIds: ['islam-outside-writers', 'islam-archaeology'],
      },
      {
        title: 'The Night Journey',
        description: 'Muhammad’s journey by night to Jerusalem and the heavens, and the “farthest mosque”: what the sources say, which arguments are sound, and which to leave alone.',
        topicIds: ['islam-night-journey', 'islam-farthest-mosque'],
      },
      {
        title: 'Answering the arguments for Islam',
        description: 'The most common proofs offered for Islam, and how to answer them.',
        topicIds: ['islam-muhammad-in-bible', 'islam-quran-challenge', 'islam-scientific-miracles'],
      },
      {
        title: 'Why Christianity is true',
        description: 'The positive case: who Jesus is, the cross and resurrection, and the gospel of grace.',
        topicIds: ['islam-jesus-more-than-prophet', 'islam-cross-resurrection', 'islam-gospel-of-grace'],
      },
      {
        title: 'Answering objections to Christianity',
        description: 'The most common Muslim objections — the Trinity, Jesus’ deity, the atonement, and the Bible’s reliability.',
        topicIds: ['islam-trinity', 'islam-deity-objections', 'islam-atonement', 'islam-bible-corruption'],
      },
      {
        title: 'Sharing the gospel',
        description: 'Where every conversation should lead: the message itself, and what it costs a Muslim to believe it.',
        topicIds: ['islam-sharing-the-gospel'],
      },
    ],
  },
  {
    id: 'islam-sunni',
    parent: 'islam',
    title: 'Sunni Islam',
    icon: '📚',
    summary: 'The large majority of Muslims. What Sunnis rely on, the companions and caliphs they trust, and the Salafi and Sufi streams you will meet.',
    sections: [
      { title: 'Sunni Islam', description: 'Its authorities, its heroes and its main streams, and how to answer its distinctive claims.', topicIds: ['sunni-overview', 'sunni-companions', 'sunni-salafi-sufi'] },
    ],
  },
  {
    id: 'islam-shia',
    parent: 'islam',
    title: 'Shia Islam',
    icon: '🕌',
    summary: 'The majority in Iran and Iraq and one of the two largest communities in Lebanon. The Imams, the dispute over Muhammad’s successor, and the meaning of Karbala.',
    sections: [
      { title: 'Shia Islam', description: 'What the Shia believe, whether the Imamate stands, what the split means for Islam’s sources, and how to share the gospel.', topicIds: ['shia-overview', 'shia-imamate', 'shia-sources', 'shia-karbala-gospel'] },
    ],
  },
  {
    id: 'islam-quranist',
    parent: 'islam',
    title: 'Quran-only Muslims',
    icon: '📖',
    summary: 'Muslims who reject the hadith and follow the Quran alone. Who they are, and whether the Quran can stand without the tradition around it.',
    sections: [
      { title: 'Quran-only Islam', description: 'The movement and its arguments, and the questions it cannot answer from the Quran alone.', topicIds: ['quranist-overview', 'quranist-answering'] },
    ],
  },
  {
    id: 'islam-ahmadiyya',
    parent: 'islam',
    title: 'Ahmadiyya',
    icon: '🕊',
    summary: 'A missionary movement, strong in Britain, Germany and North America, that follows Mirza Ghulam Ahmad and teaches that Jesus survived the cross and died in Kashmir.',
    sections: [
      { title: 'The Ahmadiyya movement', description: 'Its founder and his claims, and its account of what happened to Jesus.', topicIds: ['ahmadiyya-overview', 'ahmadiyya-jesus-in-india'] },
    ],
  },
  {
    id: 'islam-noi',
    parent: 'islam',
    title: 'Nation of Islam',
    icon: '✊',
    summary: 'An American movement founded in Detroit in 1930. Its history, its teachings about God and race, and how to answer them with the gospel.',
    sections: [
      { title: 'The Nation of Islam', description: 'Where it came from, what it teaches, and how to respond.', topicIds: ['noi-overview', 'noi-answering'] },
    ],
  },
  {
    id: 'islam-druze',
    parent: 'islam',
    title: 'The Druze',
    icon: '⭐',
    summary: 'A closed community of Lebanon, Syria and Israel that grew out of Shia Islam a thousand years ago and now stands apart from it.',
    sections: [
      { title: 'The Druze', description: 'Their origins, their beliefs so far as outsiders can know them, and how to talk with a Druze friend.', topicIds: ['druze-overview'] },
    ],
  },
  {
    id: 'islam-alawi-alevi',
    parent: 'islam',
    title: 'Alawites and Alevis',
    icon: '🌙',
    summary: 'Two different communities that are often confused: the Alawites of Syria and Lebanon, and the Alevis of Turkey and its diaspora in Europe.',
    sections: [
      { title: 'Alawites and Alevis', description: 'Who each group is, what it believes, and where to begin.', topicIds: ['alawites', 'alevis'] },
    ],
  },
  {
    id: 'witnesses',
    title: 'Jehovah’s Witnesses',
    icon: '🚪',
    summary: 'How to talk with the people who come to your door: what Witnesses believe, whom they trust, who Jesus is in their Bible and yours, and how to share the gospel with them.',
    intro: [
      'What Witnesses believe is taken here from their own publications: their website, jw.org, their online library, their Bible and their books. Each is named with its date, so that you, or a Witness friend, can look it up. Their teaching changes from time to time, and these lessons give it as it stood at the end of 2026.',
      'Bible quotations follow the Berean Standard Bible. Where the wording of the Witnesses’ own New World Translation matters, a lesson says so and quotes it.',
      '“But respond with gentleness and respect” (1 Peter 3:15). We critique ideas, never people.',
    ],
    sections: [
      {
        title: 'Meet your neighbor',
        description: 'Who the Witnesses are, what they believe, and what their faith costs them.',
        topicIds: ['jw-understanding'],
      },
      {
        title: 'Whom do they trust?',
        description: 'The Governing Body and its record, and the Bible that Witnesses use.',
        topicIds: ['jw-governing-body', 'jw-new-world-translation'],
      },
      {
        title: 'Who is Jesus?',
        description: 'Whether he is the archangel Michael, and what Christians mean by Father, Son and Holy Spirit.',
        topicIds: ['jw-jesus-michael', 'jw-trinity-spirit'],
      },
      {
        title: 'Hope and grace',
        description: 'The 144,000, the soul and hell, and the good news that a Witness may never have heard.',
        topicIds: ['jw-hope-death', 'jw-sharing'],
      },
    ],
  },
  {
    id: 'saints',
    title: 'Latter-day Saints',
    icon: '🏔',
    summary: 'How to talk with the friends many people call Mormons: who they are, how their church began, what their scriptures say about God, and the good news of grace.',
    intro: [
      'What Latter-day Saints believe is taken here from their own church: its scriptures, its essays, its handbook, talks by its leaders and the Joseph Smith Papers, which it publishes. Where history or the Egyptian papyri come in, the lessons use scholars’ work and say whose it is. The lessons give things as they stood at the end of 2026.',
      'The church asks people not to call its members Mormons, so these lessons say Latter-day Saints. You may hear both.',
      'Bible quotations follow the Berean Standard Bible. Your friend will probably use the King James Bible, and nearly everywhere it says the same thing.',
      '“But respond with gentleness and respect” (1 Peter 3:15). We critique ideas, never people.',
    ],
    sections: [
      {
        title: 'Meet your neighbor',
        description: 'Who Latter-day Saints are, what they have been through, and what they believe.',
        topicIds: ['lds-understanding'],
      },
      {
        title: 'Joseph Smith and his books',
        description: 'The First Vision, the Book of Mormon, and the book of Abraham.',
        topicIds: ['lds-first-vision', 'lds-book-of-mormon', 'lds-abraham'],
      },
      {
        title: 'Who is God?',
        description: 'Whether God was once a man, and whether we can become gods.',
        topicIds: ['lds-god'],
      },
      {
        title: 'Grace and rest',
        description: 'What it takes to live with the Father, and how to share good news with a friend.',
        topicIds: ['lds-grace', 'lds-sharing'],
      },
    ],
  },
  {
    id: 'hindus',
    title: 'Hindus',
    icon: '🪔',
    summary: 'How to talk with Hindu friends: who they are, what their scriptures say about God, karma and rebirth, the thought that all paths lead to God, and the grace they already sing about.',
    intro: [
      'There is no single creed that every Hindu holds, so these lessons say who believes what. It is taken from their own scriptures, their teachers, and Hindu groups that explain their faith to others. The history comes from scholars and public records. The lessons give things as they stood at the end of 2026.',
      'Your friend is the expert on what your friend believes. Use these lessons to ask better questions, and not to tell people what they think.',
      'Bible quotations follow the Berean Standard Bible. The Bhagavad Gita is quoted from the translation by Swami Swarupananda, a Hindu monk, unless a lesson says otherwise.',
      '“But respond with gentleness and respect” (1 Peter 3:15). We critique ideas, never people.',
    ],
    sections: [
      {
        title: 'Meet your neighbor',
        description: 'Who Hindus are, how varied they are, and what they read.',
        topicIds: ['hin-understanding', 'hin-scriptures'],
      },
      {
        title: 'God and the soul',
        description: 'Whether God is one, many or everything, and whether we live once or many times.',
        topicIds: ['hin-one-god', 'hin-karma'],
      },
      {
        title: 'Jesus and the other paths',
        description: 'Whether all paths lead to God, and whether Jesus is one avatar among many.',
        topicIds: ['hin-all-paths', 'hin-jesus'],
      },
      {
        title: 'Grace and friendship',
        description: 'The longing for grace, what it can cost to follow Jesus, and how to share good news.',
        topicIds: ['hin-sharing'],
      },
    ],
  },
];
