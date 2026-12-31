import type { Trap } from './argumentTraps';

/**
 * Arguments for "Build the argument" that the lessons make in running text, set out here in steps: premises, then the
 * conclusion, with three near misses for each step. Nothing here says more than the lesson it points to.
 */
export interface GameArgument {
  topicId: string;
  heading: string;
  steps: string[];
  /** One list of near misses per step, in the order of the steps. */
  traps: Trap[][];
}

export const MORE_ARGUMENTS: GameArgument[] = [
  {
    topicId: 'truth-and-relativism',
    heading: 'Answering “That’s true for you”',
    steps: [
      'A statement is true when it matches the way things are, whatever anyone believes about it.',
      '“Jesus rose from the dead” is a claim about something that either happened or did not.',
      'Whether something happened in the past does not change from one person to another.',
      'So the resurrection of Jesus is either true for everyone or true for no one.',
    ],
    traps: [
      [
        { text: 'A statement is true when it has been shown to match the way things are, beyond all doubt.', why: 'That confuses being true with being proved. There can be milk in the fridge before anyone has looked.' },
        { text: 'A statement is true for a person when that person sincerely believes it and lives by it.', why: 'This is the view the argument answers. The milk is in the fridge or it is not, however sincerely anyone believes it.' },
        { text: 'A statement is true when most of the people who have thought about it agree.', why: 'Agreement is still only belief. The step ties truth to the way things are, not to how many accept it.' },
      ],
      [
        { text: '“Jesus rose from the dead” is a claim about what his rising means to those who believe it.', why: 'That makes it a report about believers. The claim is about what happened to Jesus himself.' },
        { text: '“Jesus rose from the dead” is a claim that can be proved the way a sum is proved.', why: 'The lesson says nothing in history is proved that way. The step is about what kind of claim this is.' },
        { text: '“Jesus rose from the dead” is a claim that can comfort people whether or not it happened.', why: 'Comfort is beside the point. The argument needs a claim about an event, which took place or did not.' },
      ],
      [
        { text: 'Whether something happened in the past can never be proved, so each person has to choose.', why: 'Hard to prove is not the same as different for each person. Nobody says that about the assassination of Julius Caesar.' },
        { text: 'Whether something happened in the past matters more to some people than to others.', why: 'True, but beside the point. How much an event matters to someone does not touch whether it took place.' },
        { text: 'Whether something happened in the past depends on which witnesses a person trusts.', why: 'Trust shapes what a person believes about an event. It does not decide whether the event took place.' },
      ],
      [
        { text: 'So the resurrection of Jesus is true for everyone, including those who do not believe it.', why: 'The premises say only that it happened or did not. Which of the two is a question for the evidence.' },
        { text: 'So the resurrection of Jesus is true for Christians, and others may see it another way.', why: 'People are free to disagree. But the premises rule out an event that happened for some and not for others.' },
        { text: 'So the resurrection of Jesus is a fact that no reasonable person could doubt.', why: 'The premises show what kind of claim it is. They do not show how strong the evidence for it is.' },
      ],
    ],
  },
  {
    topicId: 'truth-and-relativism',
    heading: 'What a birthplace can and cannot show',
    steps: [
      'Where people were born may explain how they first came to hold a belief.',
      'How someone came to hold a belief cannot tell us whether the belief is true.',
      'The same reasoning applies to every view, including the view of the person who raises the objection.',
      'So birthplace settles nothing for either side, and both have to ask what the evidence is.',
    ],
    traps: [
      [
        { text: 'Where people were born decides which beliefs they will hold for life.', why: 'Too strong. The lesson points to people who change their minds on the evidence, and in every direction.' },
        { text: 'Where people were born has nothing to do with the beliefs they come to hold.', why: 'The lesson grants the link. Denying it throws away what is fair in the objection.' },
        { text: 'Where people were born may explain whether the beliefs they hold are true or false.', why: 'This mixes two questions. The argument turns on keeping the source of a belief apart from its truth.' },
      ],
      [
        { text: 'How someone came to hold a belief shows it to be doubtful, if they learned it at home.', why: 'A true belief can be learned at home too. Germs are real, whoever was taught to believe in them.' },
        { text: 'How someone came to hold a belief cannot tell us anything about that person.', why: 'Too strong. It may explain how they first heard it. What it cannot settle is whether the belief is true.' },
        { text: 'How someone came to hold a belief does not matter, as long as they are sincere.', why: 'Sincerity is not the test either. The step is about whether a belief is true, not how honestly it is held.' },
      ],
      [
        { text: 'The same reasoning applies to every religion, but not to the view of people who have no religion.', why: 'People with no religion were also born in some time and place. Leaving them out makes the test one-sided.' },
        { text: 'The same reasoning shows that every view, religious or not, is only the product of upbringing.', why: 'That turns it round. The point is that upbringing cannot settle whether any view is true, not that it explains them all away.' },
        { text: 'The same reasoning applies to other religions, but Christianity is an exception to it.', why: 'The lesson claims no exception. A Christian’s upbringing explains as much, and proves as little, as anyone else’s.' },
      ],
      [
        { text: 'So birthplace settles nothing for either side, and neither can ever know what is true.', why: 'One bad test does not mean there is no good one. The lesson says to test the claims, as we do everywhere else.' },
        { text: 'So the objection fails, and Christianity has been shown to be true wherever a person was born.', why: 'Answering an objection is not the same as proving the faith. The evidence still has to be weighed.' },
        { text: 'So it is best for each of us to stay in the faith we were born into.', why: 'Nothing in the premises says so. If birthplace cannot show what is true, it is no reason to stay.' },
      ],
    ],
  },
  {
    topicId: 'existence-of-god',
    heading: 'Can we trust our own reasoning?',
    steps: [
      'If the universe is only matter in motion, our thinking is only the by-product of a process that rewards survival.',
      'If our thinking is only such a by-product, we have little reason to trust it on questions far from survival.',
      'Whether the universe is only matter in motion is a question far from survival.',
      'So if the universe is only matter in motion, we have little reason to trust the reasoning that says so.',
    ],
    traps: [
      [
        { text: 'If our thinking helps us to survive, then the universe must be only matter in motion, with nothing behind it.', why: 'This is turned round. Our thinking could help us survive and still come from a Mind.' },
        { text: 'If the universe is only matter in motion, nobody has ever had a thought that was true.', why: 'Too strong. A by-product could still be right at times. The question is how far we have reason to trust it.' },
        { text: 'If the universe is only matter in motion, science can tell us how every part of it behaves, our bodies included.', why: 'This is about explaining bodies. The argument needs to say where our thinking comes from on this view.' },
      ],
      [
        { text: 'If our thinking is only such a by-product, we have no reason to trust it on any question at all, survival included.', why: 'Too strong. A process that rewards survival may make us good at surviving. The doubt is about questions far from that.' },
        { text: 'If our thinking is only such a by-product, surviving this long shows that we can trust it on every question.', why: 'Survival rewards what helps us survive. It gives no such check on questions that lie far from it.' },
        { text: 'If our thinking is only such a by-product, it is not really thinking, and we only seem to be conscious.', why: 'The argument takes it as plain that we are conscious and that we reason. It asks how far that reasoning can be trusted.' },
      ],
      [
        { text: 'Whether the universe is only matter in motion is a question that people answer in different ways.', why: 'True, but beside the point. The argument needs to say how far this question lies from survival.' },
        { text: 'Whether the universe is only matter in motion is a question our survival depends on.', why: 'This is the opposite of the step. If it were so, a process that rewards survival might help us answer it.' },
        { text: 'Whether the universe is only matter in motion is a question science has settled.', why: 'That takes one side for granted. What the argument needs is that this question lies far from survival.' },
      ],
      [
        { text: 'So the universe is not only matter in motion, and the God who has spoken in Scripture made us to reason.', why: 'This goes further than the premises. They show a problem for one view, not that the Creator has spoken.' },
        { text: 'So if people think that the universe is only matter in motion, we have little reason to trust what they say.', why: 'The argument is about a view, not about the people who hold it. They may reason very well.' },
        { text: 'So if the universe is only matter in motion, the reasoning that says so has to be mistaken.', why: 'Too strong. Having little reason to trust a conclusion is not the same as showing that it is false.' },
      ],
    ],
  },
  {
    topicId: 'science-and-faith',
    heading: 'Do the laws of nature forbid miracles?',
    steps: [
      'The laws of nature describe what happens when nothing from outside nature steps in.',
      'The laws cannot tell us whether anything from outside nature ever does step in.',
      'If there is a God who made nature, he can act within what he has made.',
      'So the laws of nature cannot rule miracles out, and each report has to be weighed on its evidence.',
    ],
    traps: [
      [
        { text: 'The laws of nature describe what must always happen, because nothing outside nature could ever step in.', why: 'That assumes the very point in dispute. The laws tell us how nature behaves when it is left to itself.' },
        { text: 'The laws of nature describe what usually happens, but now and then nature goes wrong.', why: 'The lesson says that a miracle is not nature going wrong. The question is whether nature is always left to itself.' },
        { text: 'The laws of nature are only our best guesses, so they tell us little about how the world behaves.', why: 'The argument does not run science down. It takes the laws as sound and asks what they describe.' },
      ],
      [
        { text: 'The laws show that nothing from outside nature has ever yet stepped in.', why: 'A description of nature left to itself cannot show that it always has been. On that question the laws are silent.' },
        { text: 'The laws show that something from outside nature must have stepped in at times.', why: 'This claims too much the other way. The laws do not tell us that anything has stepped in, or that it has not.' },
        { text: 'The laws cannot tell us how nature behaves when nothing from outside steps in.', why: 'This is exactly what they do tell us, as the first step says. What they cannot tell us is whether anything ever steps in.' },
      ],
      [
        { text: 'If miracles happen, there must be a God who made nature and acts within it.', why: 'This is turned round. It says what would follow from a miracle. The argument needs to say why one is possible.' },
        { text: 'If there is a God who made nature, he must act within it often and openly.', why: 'That he can act does not mean that he must. The lesson says he acts in exceptional ways rarely, and for a purpose.' },
        { text: 'If there is a God who made nature, he has to leave it to run by itself.', why: 'Nothing in the lesson says so. The one who wrote the laws can act within what he made.' },
      ],
      [
        { text: 'So the laws of nature cannot rule miracles out, and the reports of them ought to be believed.', why: 'Possible is not the same as real. Miracles are rare, and a report of one needs strong evidence.' },
        { text: 'So the laws of nature rule miracles out, unless a new law is found that would allow them.', why: 'The premises say that the laws do not touch the question. A miracle is not a law waiting to be found.' },
        { text: 'So the laws of nature and miracles cannot both be accepted, and each of us has to choose between them.', why: 'The premises take that conflict away. The laws describe nature left to itself, and a miracle is God acting.' },
      ],
    ],
  },
  {
    topicId: 'science-and-faith',
    heading: 'Believing only what science can prove',
    steps: [
      'The rule that we should believe only what science can prove is itself something we are asked to believe.',
      'Science cannot prove that rule, so the rule fails its own test.',
      'Most of what matters to us is known in other ways, such as that cruelty is wrong or that another person loves us.',
      'So science is an excellent way of knowing, but it is not the only one.',
    ],
    traps: [
      [
        { text: 'The rule that we should believe only what science can prove is one that every careful person already lives by.', why: 'The lesson says that none of us lives that way. We all believe things that no laboratory can show.' },
        { text: 'The rule that we should believe only what science can prove is a matter of taste, neither true nor false.', why: 'Then there would be nothing to test. People who hold the rule mean it as something everyone should believe.' },
        { text: 'The rule that we should believe only what science can prove was made up to keep people away from God.', why: 'That guesses at motives. The argument looks at the rule itself and asks whether it can stand.' },
      ],
      [
        { text: 'Science cannot prove that rule, so science itself is not to be trusted.', why: 'The fault lies in the rule, not in science. The lesson calls science one excellent way of knowing.' },
        { text: 'Science cannot prove that rule yet, but later discoveries may do so.', why: 'The rule is not a claim about how nature behaves. No amount of measuring could show what we ought to believe.' },
        { text: 'Science proves that rule by being right about so many things.', why: 'Being right often shows that science is a good way of knowing. It does not show that it is the only one.' },
      ],
      [
        { text: 'Most of what matters to us is only opinion, since things like love and cruelty cannot be measured or tested by experiment.', why: 'That takes the rule for granted. The lesson says we know that cruelty is wrong, though no laboratory can show it.' },
        { text: 'Most of what matters to us will be proved by science in the end, including that cruelty is wrong.', why: 'We do not have to wait for that. The lesson says that such things are already known in other ways.' },
        { text: 'Most of what matters to us has to be believed with no evidence at all, because science cannot reach it.', why: 'Other ways of knowing have evidence too. History, for one, is known by testimony and evidence.' },
      ],
      [
        { text: 'So science is one opinion among many, and no better than any other.', why: 'The premises count against the word “only,” not against science. It is superb at the questions it can measure.' },
        { text: 'So science is not the only way of knowing, and the Christian faith is true.', why: 'This goes further than the premises. They clear away a bad rule. The claims of Christianity still need their own evidence.' },
        { text: 'So science is an excellent way of knowing, and nothing else gives us knowledge.', why: 'The second half brings back the rule that has just failed. The third step names things we know in other ways.' },
      ],
    ],
  },
  {
    topicId: 'reliability-of-scripture',
    heading: 'How copies with mistakes can be trusted',
    steps: [
      'Copyists made mistakes, so the thousands of copies of the New Testament differ from one another in many places.',
      'The copies come from many regions, and nobody controlled them all.',
      'A slip in one line of copying is absent from the others, so comparing the copies shows where it was made.',
      'So the original wording can be recovered with great confidence, though some places remain uncertain.',
    ],
    traps: [
      [
        { text: 'Copyists made almost no mistakes, so the thousands of copies of the New Testament are very nearly identical.', why: 'The lesson grants that the differences are numerous. The argument has to start from that fact, not hide it.' },
        { text: 'Copyists made mistakes, so nobody can now say what the first copies of the New Testament said.', why: 'That jumps to a conclusion, and to the wrong one. First we have to ask whether the mistakes can be found.' },
        { text: 'Copyists usually changed the text on purpose, so the copies of the New Testament differ in many places.', why: 'Scribes did that now and then. The vast majority of the differences are spelling, word order or plain slips.' },
      ],
      [
        { text: 'The copies come from one careful center, which made sure that they agreed.', why: 'Then a mistake made there would be in every copy, with nothing to check it against. It helps that nobody was in control.' },
        { text: 'The copies come from many regions, and each region had a different text.', why: 'The lesson says that lines of copying from different regions agree closely.' },
        { text: 'The copies come mostly from the Middle Ages, long after the authors.', why: 'True, but beside the point here. Mistakes can be caught because the lines of copying are independent of each other.' },
      ],
      [
        { text: 'A slip in one line of copying spreads to all the others, so comparing the copies cannot bring it to light.', why: 'This is the opposite of the step. With no one in control, a slip stays in its own line, and that is how it is caught.' },
        { text: 'A slip in one line of copying shows that the whole line is worthless, so those copies have to be set aside.', why: 'Every line has slips. Comparing the lines corrects them, and there is no need to throw any line away.' },
        { text: 'A slip in one line of copying is most often a small matter, such as a spelling or the order of the words.', why: 'True, but it does not say how a mistake is found out, and that is what the conclusion needs.' },
      ],
      [
        { text: 'So the original wording is certain at every point, and footnotes about other readings can be left out.', why: 'Too strong. The lesson says there are uncertain places, and that they are marked in the footnotes of any study Bible.' },
        { text: 'So the original wording can be recovered with great confidence, and what it reports must be true.', why: 'This mixes two questions. Knowing what was written does not yet show that what was written is true.' },
        { text: 'So the original wording is lost, and we can know only what later copyists believed.', why: 'The premises point the other way. Copies that check one another let us work back to what was first written.' },
      ],
    ],
  },
  {
    topicId: 'reliability-of-scripture',
    heading: 'Details an inventor would leave out',
    steps: [
      'People who invent a story make their heroes look good.',
      'The Gospels keep details that make their own heroes look bad, such as Peter denying Jesus three times.',
      'The Gospels also keep hard sayings that a church making up a divine Savior would have left out.',
      'So the simplest reason these details and sayings are in the Gospels is that they happened.',
    ],
    traps: [
      [
        { text: 'People who invent a story get names, places and customs wrong.', why: 'That belongs to a different line of evidence. The next step is about how the heroes of the story are shown.' },
        { text: 'People who admire their heroes do not invent stories about them.', why: 'Admirers may well invent stories. What matters is how the heroes come out when they do.' },
        { text: 'People who tell the truth make their heroes look bad.', why: 'Too strong, and turned round. Honest writers do not set out to shame anyone. The step is about what inventors do.' },
      ],
      [
        { text: 'The Gospels keep details that show the disciples in the best light, as we would expect from their loyal friends.', why: 'The Gospels do the opposite. The disciples are slow to understand, quick to quarrel, and Peter denies Jesus.' },
        { text: 'The Gospels keep details that agree in every point, such as the number of angels at the tomb.', why: 'They differ on that very detail. This argument rests on unflattering details, not on perfect agreement.' },
        { text: 'The Gospels keep details about rulers and officials, such as the five rulers that Luke names at once.', why: 'True, but it is a different line of evidence. An inventor would have no reason to be embarrassed by such details.' },
      ],
      [
        { text: 'The Gospels also keep hard sayings, which shows that the writers did not think Jesus was divine.', why: 'That does not follow. The plainest statements that Jesus is God, such as John 1:1 and John 20:28, stand in the text too.' },
        { text: 'The Gospels also keep hard sayings, though the church could easily explain every one of them.', why: 'If they had been easy, an inventor would have had no reason to drop them. The step needs them to be hard.' },
        { text: 'The Gospels also leave out every saying that a church with a divine Savior would find hard.', why: 'The opposite is true. The Gospels keep his cry of abandonment and his not knowing the day of his return.' },
      ],
      [
        { text: 'So everything that the Gospels report, from the first page to the last, is proved to have happened.', why: 'Too strong. The premises concern certain details. They speak well for the writers but do not prove every report.' },
        { text: 'So the writers of the Gospels thought little of the disciples and wanted us to do the same.', why: 'The premises call the disciples the writers’ own heroes. The writers tell the truth about people they honor.' },
        { text: 'So these details and sayings are in the Gospels, but nothing can be said about why.', why: 'Too weak. An inventor would have left them out, so the premises do point to a reason.' },
      ],
    ],
  },
  {
    topicId: 'how-we-got-the-bible',
    heading: 'Did the powerful pick the books?',
    steps: [
      'The four Gospels and Paul’s letters were read as Scripture across the churches more than a century before Nicaea.',
      'In the second and third centuries the church was an illegal minority with no power to suppress anyone.',
      'What the churches asked about a book was historical: did it go back to the apostles and their circle?',
      'So the core of the New Testament was recognized for where it came from, not chosen by those in power.',
    ],
    traps: [
      [
        { text: 'The four Gospels and Paul’s letters were first read as Scripture after the bishops at Nicaea had given them their approval.', why: 'Nicaea made no decision about which books belong. The churches had been reading these as Scripture long before.' },
        { text: 'All twenty-seven books of the New Testament were read as Scripture everywhere more than a century before Nicaea.', why: 'Too strong. Books at the edge, such as Hebrews, James and 2 Peter, were discussed for longer.' },
        { text: 'The four Gospels are the only narrative accounts of Jesus’ life generally dated to the first century.', why: 'True, but it is about when they were written. This argument needs to know when the churches recognized them.' },
      ],
      [
        { text: 'In the second and third centuries the church had the emperor on its side, and he wanted one list of books.', why: 'At that time the church was illegal, and was persecuted from time to time.' },
        { text: 'In the second and third centuries the church was already strong enough to destroy the books of its rivals.', why: 'This is the opposite of the step. Bishops had that kind of power only later, when the core was long settled.' },
        { text: 'In the second and third centuries there were no rival groups with scriptures of their own.', why: 'There were, and the lesson grants it. The point is that the church had no power over them.' },
      ],
      [
        { text: 'What the churches asked about a book was practical: did it make the church’s first leaders look good?', why: 'The books they recognized include plenty that embarrasses those leaders, such as Peter denying Jesus.' },
        { text: 'What the churches asked about a book was simple: did it carry the name of an apostle as its author?', why: 'A name was not enough. The Gospel of Peter borrowed a famous one, and it was rejected.' },
        { text: 'What the churches asked about a book was personal: did its readers feel that God was speaking to them through it?', why: 'The lesson names no such test. They asked where a book came from, who used it, and whether it fit the apostles’ teaching.' },
      ],
      [
        { text: 'So the core of the New Testament was chosen by the churches, and it was they who gave these books their authority.', why: 'This is turned round. The churches recognized an authority that the books already had.' },
        { text: 'So the churches could not have been wrong about any book, and the whole list is beyond question.', why: 'Too strong. The lesson says that in principle they could have erred, and the premises cover only the core.' },
        { text: 'So the core of the New Testament was recognized early, which proves that God spoke through it.', why: 'This goes further than the premises. They tell us how the books were recognized, not that God spoke through them.' },
      ],
    ],
  },
  {
    topicId: 'how-we-got-the-bible',
    heading: 'Trusting the Bible without a circle',
    steps: [
      'The New Testament writings can be tested as ordinary historical sources, with nothing more assumed.',
      'Tested as other sources are tested, these writings lead to the conclusion that Jesus died and rose.',
      'If Jesus rose, his claims stand, and he treated the Scriptures as the word of God.',
      'So Christians can believe the Bible because of Jesus, and that is not arguing in a circle.',
    ],
    traps: [
      [
        { text: 'The New Testament writings have to be accepted as the word of God before they can be fairly tested.', why: 'That would make the argument a circle. It has to begin by treating them as ordinary sources and nothing more.' },
        { text: 'The New Testament writings say that they are from God, which sets them apart from all other books.', why: 'Every religion says its book is from God, so the claim alone settles nothing.' },
        { text: 'The New Testament writings were written by men, so they cannot tell us anything about God.', why: 'Being written by people does not make something false. The question is whether what they wrote is true.' },
      ],
      [
        { text: 'Tested as other sources are tested, these writings turn out to have no difficulties of any kind.', why: 'The argument does not claim this or need it. It needs only good sources for one great event.' },
        { text: 'Tested as other sources are tested, these writings show that Jesus was a teacher with many followers.', why: 'Too weak. Having followers does not show that his claims stand. The next step needs the resurrection.' },
        { text: 'Tested as other sources are tested, these writings are shown to be God’s word, and so Jesus must have risen.', why: 'This has the order backward. The argument goes from the event to the book, not from the book to the event.' },
      ],
      [
        { text: 'If Jesus rose, his claims stand, and he gave a list of the books that belong in the New Testament.', why: 'He gave no list, since the books were not yet written. The lesson says he provided for them through his apostles.' },
        { text: 'If the Scriptures are the word of God, then Jesus rose, because they say so.', why: 'This turns the step round and makes a circle. The book would then be used to prove the event.' },
        { text: 'If Jesus rose, his claims stand, but he left no sign of what he thought about the Scriptures.', why: 'He did leave one. He said that “the Scripture cannot be broken” (John 10:35).' },
      ],
      [
        { text: 'So Christians can believe the Bible because it says that it is the word of God, and that is enough.', why: 'That is the circle the argument sets out to avoid. Its reason for trusting the Bible is Jesus.' },
        { text: 'So Christians can believe the Bible because of Jesus, and no honest person could disagree.', why: 'Too strong. The premises give a good reason. They do not say that all who disagree are dishonest.' },
        { text: 'So Christians can believe in Jesus, but the argument gives them no reason to believe the Bible.', why: 'This forgets the third step. If his claims stand, so does what he said about the Scriptures.' },
      ],
    ],
  },
  {
    topicId: 'disputed-translations',
    heading: 'What “firstborn” means in Colossians 1:15',
    steps: [
      'In Scripture “firstborn” is often a title of rank: God gives it to David, who was the youngest of his brothers.',
      'Paul gives his reason for the title in the next line: “For in Him all things were created” (Colossians 1:16).',
      'The one in whom all things were created is not himself one of the things created.',
      'So “firstborn” here speaks of Christ’s rank over creation, not of a time when he was made.',
    ],
    traps: [
      [
        { text: 'In Scripture “firstborn” is always a title of rank, and it is never used of the child who was born first.', why: 'Too strong. The lesson says “often.” Which sense is meant has to be shown from the passage itself.' },
        { text: 'In Scripture “firstborn” always means the one who came first in time, as it does when God gives the title to David.', why: 'David was the youngest of his brothers, so his case shows the opposite. The title can mean rank.' },
        { text: 'Colossians 1:15 is literally “firstborn of all creation” in the Greek, and some take that to mean the first thing created.', why: 'True, but that is the question to be settled. The argument starts from how Scripture uses the title elsewhere.' },
      ],
      [
        { text: 'Paul gives his reason for the title in the next line: in Christ “all other things” were created, after he was made himself.', why: 'The New World Translation adds “other.” It is not in the Greek, and Paul says nothing of Christ being made.' },
        { text: 'Paul gives no reason for the title, so each reader has to decide what he meant by it.', why: 'He gives one in the very next line. Reading on is how the lesson settles most of these verses.' },
        { text: 'Paul calls the Son “the image of the invisible God” just before he gives him the title.', why: 'True, but it is not the reason Paul gives for “firstborn.” That comes after the title, not before it.' },
      ],
      [
        { text: 'The one in whom all things were created was the first and greatest of the things created.', why: 'Then not all things were created in him, because he would be one of them. Paul’s line leaves no room for that.' },
        { text: 'The one in whom all things were created is far above the things created.', why: 'True, but too weak. Someone might say that of a first and highest creature. The step must say whether he was created.' },
        { text: 'The one in whom all things were created is the same person as the Father.', why: 'Paul calls him the Son. The step says that he is not a creature, not that he is the Father.' },
      ],
      [
        { text: 'So “firstborn” here means that Christ was made before everything else and set over it all.', why: 'The premises rule this out. If all things were created in him, he is not one of the things made.' },
        { text: 'So “firstborn” here is enough by itself to prove everything Christians believe about Christ.', why: 'Too strong. The lesson says never to rest a doctrine on one verse.' },
        { text: 'So “firstborn” here could mean either thing, and the passage cannot help us decide.', why: 'Too weak. The word alone may be open, but Paul’s next line shows which sense he has in mind.' },
      ],
    ],
  },
  {
    topicId: 'canons-compared',
    heading: 'Did Protestants keep half a decision?',
    steps: [
      'Councils such as Hippo and Carthage did not create a list; they reported what their churches already read.',
      'The New Testament books on those lists had been read by churches far and wide for generations.',
      'For the Old Testament the early church was divided: Jerome followed the Hebrew count and Augustine the wider one.',
      'Where the early church was divided on the Old Testament, Protestants follow the Scriptures Jesus received from the Jewish people.',
      'So Protestants have a reason to agree with those councils on the New Testament but not on all of the Old.',
    ],
    traps: [
      [
        { text: 'Councils such as Hippo and Carthage chose the books of the Bible on behalf of the whole church, east and west.', why: 'They were regional councils. No council chose the books for the whole church before the churches divided.' },
        { text: 'Councils such as Hippo and Carthage listed only the books of the Hebrew Bible for the Old Testament.', why: 'They listed the wider books with the rest. That is what makes the objection a real difficulty for Protestants.' },
        { text: 'Councils such as Hippo and Carthage were only regional, so what they said about the books is worth nothing.', why: 'The argument does not dismiss them. It takes them seriously, as reports of what their churches were reading.' },
      ],
      [
        { text: 'The books on those lists, for both Testaments alike, had been agreed on by all the churches for generations.', why: 'That was not so for the Old Testament, where Athanasius and Jerome followed one count and Augustine another.' },
        { text: 'The New Testament books on those lists had never been left out by any church anywhere.', why: 'Too strong. The old Syriac New Testament had twenty-two books, without 2 Peter, 2 and 3 John, Jude and Revelation.' },
        { text: 'The New Testament books on those lists had been picked out by the councils from among many others.', why: 'That is the objection’s picture of it. The lesson says that the councils reported what the churches had long read.' },
      ],
      [
        { text: 'For the Old Testament the early church was united on the Hebrew count, and the wider books came in much later.', why: 'Much of the early church read the wider collection. The lesson asks Protestants to say so openly.' },
        { text: 'For the Old Testament the early church was united on the wider count, and Luther was the first to question it.', why: 'Jerome had set these books apart eleven centuries before Luther. The early church did not speak with one voice.' },
        { text: 'For the Old Testament the early church was divided, so nobody was sure that Genesis or Isaiah was Scripture.', why: 'The differences are all at one edge. Nobody’s Bible lacks Genesis, the Psalms or Isaiah.' },
      ],
      [
        { text: 'Where the early church was divided, Protestants follow the list that the greater number of churches had received.', why: 'Much of the early church read the wider books, so this would not lead to the Protestant list.' },
        { text: 'Where the early church was divided, Protestants leave out the books that teach something they dislike.', why: 'That is the charge made against them. Doctrine was part of the argument, but the doubt about these books was far older.' },
        { text: 'Where the early church was divided on the Old Testament, Protestants hold that the wider books are false and are not worth reading.', why: 'The lesson says never to call them false. Protestants can read them with profit and still not count them as Scripture.' },
      ],
      [
        { text: 'So Protestants owe their New Testament to those councils, and ought to accept all of their Old Testament list too.', why: 'That is the objection itself. The premises answer it: the councils reported, and on the Old Testament the church was divided.' },
        { text: 'So Protestants have settled where the edge of the Old Testament lies, and the matter is closed.', why: 'Too strong. The lesson says to hold the view modestly, because it has difficulties of its own.' },
        { text: 'So Protestants have no reason to care what those councils said about either Testament.', why: 'The premises do not set the councils aside. They agree with them on the New Testament and give a reason for differing on the Old.' },
      ],
    ],
  },
  {
    topicId: 'old-testament-apocrypha',
    heading: 'Does being quoted make a book Scripture?',
    steps: [
      'Several books that everyone accepts, such as Esther and Ecclesiastes, are not quoted in the New Testament.',
      'Jude quotes a prophecy in words found in 1 Enoch, a book that is in neither the Catholic nor the Protestant Bible.',
      'So not being quoted does not shut a book out, and being quoted does not make it Scripture.',
      'Therefore, the case for or against the Apocrypha has to rest on something more than quotation.',
    ],
    traps: [
      [
        { text: 'Every book that everyone accepts, Esther and Ecclesiastes included, is quoted somewhere in the New Testament.', why: 'The lesson says that these two are not quoted. That is why quotation makes a poor test.' },
        { text: 'No New Testament writer quotes a book of the Apocrypha with words such as “it is written.”', why: 'True, but that is the fact whose weight is being tested. We need to see how accepted books fare by the same test.' },
        { text: 'Several books that everyone accepts, such as Esther and Ecclesiastes, were still argued over in the first century.', why: 'True, but that is about how settled the list was. This argument asks what quotation can show.' },
      ],
      [
        { text: 'Jude quotes a prophecy in words found in 1 Enoch, and this shows that 1 Enoch ought to be in every Christian Bible.', why: 'That takes for granted that being quoted makes a book Scripture, which is the very thing being tested.' },
        { text: 'Jude seems to know 1 Enoch but does not quote from it, much as Hebrews seems to know the martyrs of 2 Maccabees.', why: 'Jude does quote it. That is what makes the case useful: a quoted book that neither Bible contains.' },
        { text: 'Jude quotes a prophecy in words found in 1 Enoch, so his own letter cannot be Scripture.', why: 'Quoting another book does not count against the writer. Paul quoted a Greek poet. The step is about the book that is quoted.' },
      ],
      [
        { text: 'So not being quoted does shut a book out, but being quoted does not make it Scripture.', why: 'The first half fails. Esther and Ecclesiastes are not quoted, and everyone accepts them.' },
        { text: 'So being quoted makes a book Scripture, but not being quoted does not shut it out.', why: 'The first half fails. Jude quotes words found in 1 Enoch, and neither Catholics nor Protestants count it as Scripture.' },
        { text: 'So the quotations tell us nothing at all about which books the New Testament writers knew.', why: 'Too strong. They do show what the writers knew. What they cannot do by themselves is settle which books are Scripture.' },
      ],
      [
        { text: 'Therefore, the books of the Apocrypha have the same claim to be Scripture as Esther and Ecclesiastes.', why: 'That does not follow. One test has failed, but others remain. Esther is in the Hebrew Bible, and Tobit is not.' },
        { text: 'Therefore, the books of the Apocrypha are not Scripture, since the New Testament does not cite them.', why: 'This goes back to the test that has just failed. By that rule Esther would be lost as well.' },
        { text: 'Therefore, nobody can give a good reason for saying that any book is or is not Scripture.', why: 'Too strong. The premises weigh one kind of reason. The lesson offers others, such as the Scriptures of the Jewish people.' },
      ],
    ],
  },
  {
    topicId: 'other-gospels',
    heading: 'Early teachers who denied the crucifixion',
    steps: [
      'Irenaeus reports that Basilides, in the second century, said another man was crucified in Jesus’ place.',
      'By that account Basilides taught that Jesus was a bodiless power who only seemed to be a man, and so could not suffer.',
      'The Quran rejects that idea: it insists that the Messiah was a human being who ate food (Quran 5:75).',
      'Paul, about twenty years after the event, says that Christ died, and no first-century source says otherwise.',
      'So Basilides is a late witness, and his reason for denying the cross is one the Quran rejects.',
    ],
    traps: [
      [
        { text: 'Irenaeus reports that most Christians of the second century said another man was crucified in Jesus’ place.', why: 'He reports this of Basilides, not of Christians at large. Grant what is true in the objection, and no more.' },
        { text: 'Nobody in the early centuries ever said that another man was crucified in Jesus’ place.', why: 'By Irenaeus’s report, Basilides did. The lesson says that a friend is right to raise such teachers.' },
        { text: 'The Gospel of Peter, which most scholars date to the second century, has Jesus crucified and raised.', why: 'True, but it is not the teaching the objection relies on. The argument has to begin by facing that one.' },
      ],
      [
        { text: 'By that account Basilides honored Jesus as a human prophet, whom God would not allow to suffer at the hands of his enemies.', why: 'He is said to have taught that Jesus only seemed to be a man at all. That is a very different reason.' },
        { text: 'By that account Basilides was passing on what people who had stood at the cross remembered.', why: 'The account says nothing of the kind. It ties his teaching to his belief that Jesus was a bodiless power.' },
        { text: 'By that account Basilides said that it was Simon of Cyrene who was crucified, while Jesus stood by and laughed.', why: 'True, but it only fills out what he taught. The argument needs his reason for teaching it.' },
      ],
      [
        { text: 'The Quran shares that idea: it too says that Jesus was not crucified, and for the same reason.', why: 'The denial is alike but the reason is not. The Quran insists that Jesus was a human being.' },
        { text: 'The Quran rejects that idea, and so it has to teach that Jesus was crucified after all.', why: 'That does not follow. The Quran can reject this idea about Jesus and still deny the cross. This step is about his being human.' },
        { text: 'The Quran tells the Christians of its own day to judge by what God revealed in the Gospel (Quran 5:47).', why: 'True, but it belongs to another question. This step has to do with the reason Basilides gave.' },
      ],
      [
        { text: 'Paul says that Christ died, but he wrote about twenty years after the event, so his word counts for no more than that of Basilides.', why: 'Twenty years is far nearer than a hundred, which is about when the other teaching first appears.' },
        { text: 'Paul, about twenty years after the event, says that Christ died, and nobody ever taught otherwise.', why: 'The first step has just named someone who did. The point is that the denial comes so much later.' },
        { text: 'The Roman historian Tacitus mentions the execution under Pilate, and he is our only early source for it.', why: 'He is not the only one. Paul and all four Gospels tell of Jesus’ death as well.' },
      ],
      [
        { text: 'So Basilides can tell us nothing about what anyone believed in the second century.', why: 'Too strong. He shows what some people taught then. He is not a witness to an event a hundred years earlier.' },
        { text: 'So Basilides shows that the denial of the cross is as old as the news that Jesus died.', why: 'This is the opposite. The news is there in Paul, and the denial first appears about a hundred years after the event.' },
        { text: 'So Basilides was wrong about the cross, and that by itself proves that Jesus rose from the dead.', why: 'This goes further than the premises. They are about who died on the cross, not about what came after.' },
      ],
    ],
  },
  {
    topicId: 'edges-of-the-canon',
    heading: 'Does agreeing with the Quran show age?',
    steps: [
      'On some points the Gospel of Barnabas agrees with the Quran against every earlier account of Jesus.',
      'Either the book is an ancient witness, or it was written by someone who already knew Islam.',
      'The manuscripts, the hundred-year jubilee and the silence of the early Muslim writers all point to a late date.',
      'So the book is more likely the work of someone who knew Islam than an ancient witness to Jesus.',
    ],
    traps: [
      [
        { text: 'On every point the Gospel of Barnabas agrees with the Quran, and it differs from the four Gospels.', why: 'It does not agree on every point. The Quran calls Jesus the Messiah, and this book has him refuse the title.' },
        { text: 'On no point of any weight does the Gospel of Barnabas agree with the Quran about who Jesus was and what he did.', why: 'The lesson grants that they do agree on some: a prophet, not crucified, who announced Muhammad.' },
        { text: 'On some points the Gospel of Barnabas is wrong about the land, such as where Nazareth lies.', why: 'True, and it bears on the date. But this argument starts from the agreement with the Quran, and asks what explains it.' },
      ],
      [
        { text: 'Since the book agrees with the Quran, it has to be an ancient witness that the church had lost.', why: 'That leaves out the other explanation: a writer who already knew Islam. Both have to be weighed.' },
        { text: 'Since the book was written under the name of Barnabas, its writer must have hated the church.', why: 'That guesses at motives. The step is about when the book was written, and what its writer already knew.' },
        { text: 'Either the book is an ancient witness, or it is the one that the sixth-century list rejects.', why: 'These are not two rival explanations. The book on that list might itself have been ancient, and only its title is known.' },
      ],
      [
        { text: 'The manuscripts, the hundred-year jubilee and the silence of the early Muslim writers show just when it was written.', why: 'Too strong. Scholars differ: some say the fourteenth century, others the sixteenth or early seventeenth.' },
        { text: 'The manuscripts that survive are late, and nothing more is needed to show that the book itself is late.', why: 'A late copy can carry an early text. It takes the other evidence as well to point to a late date.' },
        { text: 'A Latin list from before Islam rejects a Gospel of Barnabas, and this points to an early date for the book we have.', why: 'Only the title is known. Nobody can show that the older book had anything in common with this one.' },
      ],
      [
        { text: 'So it has been proved beyond doubt that a Muslim wrote it to mislead Christians.', why: 'Too strong. The evidence points to a writer who knew Islam. It does not tell us the writer’s faith or purpose.' },
        { text: 'So its agreement with the Quran shows that it goes back to the first followers of Jesus.', why: 'This is the opposite. Agreement alone cannot show that a book is early, and the other evidence points to a late date.' },
        { text: 'So Muslims who value this book are not sincere, and it is no use to discuss it with them.', why: 'The argument is about a book, not about people. The lesson says that many sincere people have been told it is the lost Gospel.' },
      ],
    ],
  },
  {
    topicId: 'ancient-writers',
    heading: 'When a writer says nothing',
    steps: [
      'A writer’s silence about a person counts against that person only where the writer had a reason to speak.',
      'Roman writers of the time took no interest in a village teacher executed in a minor province.',
      'As for Judea itself, where he died, hardly any writing from those decades survives at all.',
      'So the silence of writers of Jesus’ own time is what we should expect, and it does not count against him.',
    ],
    traps: [
      [
        { text: 'A writer’s silence about a person counts against that person whenever the writer lived at the same time.', why: 'Philo lived at the same time and had no reason to mention Jesus. Being alive then is not enough to make silence tell.' },
        { text: 'A writer’s silence about a person never tells us anything, whatever the writer was writing about.', why: 'Too strong. Silence can count where a writer had a reason to speak. The argument needs that test, not a rule against all silence.' },
        { text: 'A writer’s silence about a person shows that the writer had heard of them and chose to say nothing.', why: 'That guesses at a motive. A silent writer may simply have had no reason to mention the person.' },
      ],
      [
        { text: 'Roman writers of the time kept quiet about Jesus on purpose, because his followers worried them.', why: 'The lesson speaks of no cover-up. They took no interest in such people, and that is why their silence tells us little.' },
        { text: 'Roman writers took no interest in Jesus or in his followers, either then or at any later time.', why: 'Tacitus and Pliny wrote about Christ and the Christians within about a century. The step is only about writers of his own time.' },
        { text: 'Roman writers of the time agreed that Jesus was only a village teacher in a minor province.', why: 'If they had said that, they would not be silent. The step has to say why they had nothing to say.' },
      ],
      [
        { text: 'As for Judea itself, where he died, much writing from those decades survives, and none of it names him.', why: 'This is the opposite of what the lesson says, and it would make the silence count against him.' },
        { text: 'As for Judea itself, where he died, nobody there wrote anything in those decades.', why: 'The lesson says that hardly any writing survives, not that nothing was written. Those are different things.' },
        { text: 'As for Judea itself, where he died, it was a minor province, and Pontius Pilate was its governor.', why: 'True, but it says nothing about surviving records. The step has to explain why we have no writer from the place itself.' },
      ],
      [
        { text: 'So the silence of writers of Jesus’ own time shows that he mattered to nobody who knew him.', why: 'The premises explain why outsiders would not notice him. They say nothing about what he meant to those who knew him.' },
        { text: 'So the silence of writers of Jesus’ own time shows that he did live, since nobody troubled to deny it.', why: 'Silence that does not count against him does not count for him either. That case rests on the sources that do speak.' },
        { text: 'So writers of Jesus’ own time must have mentioned him, and everything that they wrote about him has been lost.', why: 'The premises do not show that. Little survives from Judea, and Roman writers had no interest in writing about him.' },
      ],
    ],
  },
  {
    topicId: 'archaeology-and-the-bible',
    heading: 'Was there a King David?',
    steps: [
      'Ancient kingdoms were often named after the founder of the ruling family.',
      'On a monument found at Tel Dan, an enemy boasts of killing a king of the “House of David,” as most scholars read it.',
      'Archaeologists still disagree sharply about how large the kingdom of David and Solomon was.',
      'So there was a David who founded a royal house, though how great his kingdom was remains an open question.',
    ],
    traps: [
      [
        { text: 'Ancient kingdoms were often named after heroes who had never lived.', why: 'This would undo the argument. The name matters because it points back to a real founder.' },
        { text: 'Ancient kings often gave their own names to the kingdoms that they had defeated.', why: '“David” is not the name of the king who set up this stone. It belongs to the royal house of his enemy.' },
        { text: 'Ancient kingdoms were often named after the place where their first king was born.', why: 'That would make “David” a place name, which most scholars do not accept. The step is about a founder’s name.' },
      ],
      [
        { text: 'On a monument found at Tel Dan, a king of Judah boasts of his own victories and names David as his father.', why: 'The stone was set up by an enemy, an Aramean king, about a century and a half after David. That is part of its weight.' },
        { text: 'On a monument found at Tel Dan, an enemy boasts of killing King David himself, as most scholars read it.', why: 'The stone was cut about a century and a half after David. The king it speaks of belongs to his line.' },
        { text: 'On a monument found at Tel Dan, an enemy describes how large and how strong the kingdom of David was in his day.', why: 'The stone gives a name, not a description. The size of the kingdom is exactly what it does not settle.' },
      ],
      [
        { text: 'Archaeologists now agree that the kingdom of David and Solomon was as large as the Bible describes.', why: 'They disagree sharply about it. Saying more than the evidence gives costs you a friend’s trust.' },
        { text: 'Archaeologists now agree that David and Solomon were only the chiefs of a hill village.', why: 'That is the objection, stated as though it were settled. The lesson calls the size of the kingdom a fair debate.' },
        { text: 'Archaeologists still disagree sharply about whether the words “House of David” mean a royal family at all.', why: 'Most scholars now read the words that way, as the step before says. The live debate is about the size of the kingdom.' },
      ],
      [
        { text: 'So there was a David who founded a royal house, and all that the Bible says of his reign has now been confirmed.', why: 'One name on a stone cannot do that. It shows that he founded a dynasty, and the size of his kingdom is still debated.' },
        { text: 'So there may or may not have been a David, since archaeologists cannot agree about his kingdom.', why: 'They disagree about the kingdom’s size. A dynasty that carries his name is good reason to say that he lived.' },
        { text: 'So David’s kingdom must have been a great one, since an enemy thought its king worth boasting about.', why: 'The boast shows that the royal house was known, not how much land it ruled. The third step leaves that open.' },
      ],
    ],
  },
  {
    topicId: 'identity-of-jesus',
    heading: 'Why was Jesus condemned?',
    steps: [
      'Any account of who Jesus was has to explain why he was put to death.',
      'A teacher of kindness and tolerance, and of nothing more, threatens no one.',
      'The council charged Jesus with blasphemy, and the Romans crucified him as “THE KING OF THE JEWS” (Mark 15:26).',
      'So Jesus did more than teach ethics: he was heard as a king, and as one who spoke as though he stood in God’s place.',
    ],
    traps: [
      [
        { text: 'Any account of who Jesus was has to begin from the belief that he was divine.', why: 'That puts the conclusion first. The argument starts from his execution, which virtually all historians accept.' },
        { text: 'Any account of who Jesus was can set his death aside and look only at what he taught.', why: 'This is what the argument denies. His execution is the fact that has to be explained.' },
        { text: 'Anyone who was put to death by the Romans must have claimed to be a king or a god.', why: 'Far too strong, and not needed. The step asks only that his execution be explained. The charges come later.' },
      ],
      [
        { text: 'A teacher of kindness and tolerance is always hated by those who hold power.', why: 'The lesson says that such a teacher threatens no one. If this were true, his ethics alone would explain his death.' },
        { text: 'Jesus taught nothing about kindness or ethics, but only about himself and his own authority.', why: 'The lesson says that he did more than teach ethics, not that he taught none. The step is about a teacher of ethics alone.' },
        { text: 'A teacher of kindness and tolerance might well be put to death by a simple mistake.', why: 'That would leave both charges against him unexplained. The step has to say that ethics alone gives no reason for an execution.' },
      ],
      [
        { text: 'The council charged Jesus with teaching ethics of his own, and the Romans crucified him for the same offense.', why: 'Neither charge was about ethics. The council’s was blasphemy (Mark 14:61-64), and Rome’s was that he was king of the Jews.' },
        { text: 'The council found that Jesus had done nothing remarkable, and the Romans never said why they crucified him.', why: 'His enemies never said that. They said that he acted by an evil power, and the Romans nailed a charge above him.' },
        { text: 'The council and the Romans both condemned Jesus for saying in so many words, “I am God.”', why: 'He did not say it in those words, and there were two charges: blasphemy, and being king of the Jews.' },
      ],
      [
        { text: 'So Jesus really is God, since the council would not have charged him with blasphemy if his claim had been false.', why: 'The charge shows what his opponents heard him claim. Whether the claim was true is a further question.' },
        { text: 'So Jesus did not teach ethics at all, and the Sermon on the Mount must have been added by his followers.', why: 'The premises say that he taught more than ethics, not less. The Sermon itself carries his claim to authority.' },
        { text: 'So Jesus was a harmless teacher of ethics, and both the council and the Romans condemned him by misunderstanding him.', why: 'The premises point the other way. Such a teacher gives no reason for either charge, and it was his own words that led to the first.' },
      ],
    ],
  },
  {
    topicId: 'fulfilled-prophecy',
    heading: 'Who is the servant?',
    steps: [
      'In Isaiah 53 the servant suffers “for the transgression of My people” (Isaiah 53:8), so he is not simply that people.',
      'The servant has “done no violence” (Isaiah 53:9), while Isaiah calls the nation sinful.',
      'He is killed and buried as one person would be, and after that he prolongs his days.',
      'So the chapter reads most simply as one man who dies for the sins of others and afterward lives.',
    ],
    traps: [
      [
        { text: 'In Isaiah 53 the servant suffers for his own transgressions, and his people learn from what happens to him.', why: 'He suffers for the sins of others. If he were punished for his own, nothing here would set him apart from the nation.' },
        { text: 'In the book of Isaiah the word “servant” is never used of Israel, so the servant of this chapter cannot be Israel.', why: 'Isaiah does call Israel God’s servant in some places. The step has to come from what this chapter says of him.' },
        { text: 'In Isaiah 53 the servant suffers terribly, as Israel has suffered terribly at the hands of the nations.', why: 'That likeness is what the other reading rests on. The step needs what sets him apart: he suffers for the people’s sins.' },
      ],
      [
        { text: 'The servant has “done no violence” (Isaiah 53:9), and Isaiah says the same of the whole nation.', why: 'Isaiah calls the nation sinful. If both were innocent, this would help the reading that the argument is answering.' },
        { text: 'The servant is silent before his accusers, because he has no answer to their charges.', why: 'His silence is not a sign of guilt. The chapter says that he had done no wrong.' },
        { text: 'The servant is called the servant of the LORD, a title that Isaiah also gives to the nation of Israel.', why: 'True, but a shared title does not tell them apart. The step has to show a difference between the servant and the nation.' },
      ],
      [
        { text: 'He is killed and buried as one person would be, and the chapter says no more of him.', why: 'The chapter goes on past his death: “He will see His offspring, He will prolong His days” (Isaiah 53:10-11).' },
        { text: 'He enjoys children and a long life first, and after that he is killed and buried.', why: 'The order is the other way round. The offspring and the long life come after his death and burial.' },
        { text: 'He is killed and buried, and the chapter says that he rises on the third day.', why: 'Too much. Isaiah 53 says that he prolongs his days after his death. It does not mention a third day.' },
      ],
      [
        { text: 'So the chapter can only be about Jesus, and no honest reader could ever have taken it in another way.', why: 'Too strong, and unfair. The other reading is old and serious. The steps show what kind of person is described, not his name.' },
        { text: 'So the chapter reads most simply as the nation, which is punished for its sins and then restored.', why: 'The steps count against this. The servant is innocent, and he suffers for sins that are not his own.' },
        { text: 'So the word “servant” always means this one man, wherever it is found in the book of Isaiah.', why: 'Isaiah calls Israel God’s servant elsewhere. The steps are about this one chapter.' },
      ],
    ],
  },
  {
    topicId: 'fulfilled-prophecy',
    heading: 'Could he have staged it?',
    steps: [
      'A man who knew the prophecies could choose to act some of them out, such as riding a donkey into Jerusalem.',
      'He could not choose where he would be born, how he would be executed, or whether his body would stay in the grave.',
      'The prophecies that matter most are of that second kind, outside any man’s control.',
      'So the idea that Jesus acted out the prophecies on purpose does not explain the ones that matter most.',
    ],
    traps: [
      [
        { text: 'A man who knew the prophecies could arrange to fulfill all of them, if he planned with enough care.', why: 'This grants the whole objection. He could choose to ride a donkey, but he could not choose the town he was born in.' },
        { text: 'A man who knew the prophecies would never do anything on purpose in order to fulfill one of them.', why: 'The lesson grants that he could choose to ride a donkey into Jerusalem. The argument begins by conceding that much.' },
        { text: 'Jesus did not know the prophecies well, so he cannot have set out on purpose to act out any of them.', why: 'He pointed to the Scriptures himself. The argument does not rest on what he did not know, but on what no man can arrange.' },
      ],
      [
        { text: 'He could not choose how he would enter Jerusalem, what town he would be born in, or what family he would come from.', why: 'How he entered Jerusalem was his to choose. The step has to list only things that were out of his hands.' },
        { text: 'He could not choose whether to go up to Jerusalem, or know beforehand that he would be killed if he went.', why: 'He did go knowingly, and told his disciples beforehand that he would be killed (Mark 8:31-33).' },
        { text: 'He could not know which prophecies his followers would one day apply to him, or how they would explain them.', why: 'That is about what he knew. The objection says that he acted the prophecies out, so the answer is what he could not control.' },
      ],
      [
        { text: 'The prophecies that matter most are of the first kind, which a crowd could watch him fulfill.', why: 'Those are the ones that he could choose to act out. Putting the weight there would help the objection.' },
        { text: 'The prophecies that Jesus fulfilled are all of that second kind, outside any man’s control.', why: 'Not all of them: riding a donkey into Jerusalem was his choice. The step is about the ones that matter most.' },
        { text: 'The prophecies that matter most are the hundreds whose combined odds can be worked out.', why: 'Such statistics cannot be checked, and the lesson says to avoid them. The argument turns on control, not on odds.' },
      ],
      [
        { text: 'So Jesus must be the Messiah, since no other man was ever born in Bethlehem and crucified by Rome.', why: 'The lesson grants that others were. The steps answer only the charge that he staged the prophecies.' },
        { text: 'So Jesus never did anything on purpose in order to fulfill what the Scriptures had said of the Messiah.', why: 'The first step allows that he could, and gives the donkey as an example. The conclusion is that this cannot explain them all.' },
        { text: 'So the parts that Jesus could not have arranged must have been invented by the Gospel writers.', why: 'Nothing in the steps leads there. That is a different objection, and it needs an answer of its own.' },
      ],
    ],
  },
  {
    topicId: 'resurrection',
    heading: 'Would they die for a lie?',
    steps: [
      'People may die for a lie that they believe, but not for what they know is a lie.',
      'The apostles were in a position to know whether or not they had seen the risen Jesus.',
      'They announced it for decades, when it brought them prison and beatings and silence would have kept them safe.',
      'So whatever explains their message, they were not telling a story that they knew to be false.',
    ],
    traps: [
      [
        { text: 'People do not die for a belief unless the belief that they are dying for is true.', why: 'Many have died for beliefs that they had received from others and that were not true. The step is about knowing that one is lying.' },
        { text: 'People may die for what they know is a lie, if enough of them have agreed to tell it.', why: 'The lesson denies this. If it were true, the apostles’ suffering would say nothing about their honesty.' },
        { text: 'People who die for a belief have always received that belief from someone else.', why: 'The apostles are the exception that matters. They did not say that they had been told, but that they had seen.' },
      ],
      [
        { text: 'The apostles had received the news of the risen Jesus from others whom they trusted.', why: 'Then they could have been sincere and still have been deceived. The step is that they knew at first hand.' },
        { text: 'The apostles lived at a time when people easily believed that a dead man had been raised.', why: 'They knew that dead men stay dead as well as we do, and the first reports were not believed.' },
        { text: 'The apostles preached in Jerusalem, where anyone who wished could go and visit the tomb.', why: 'True, but that is about what their hearers could check. This argument turns on what the apostles themselves knew.' },
      ],
      [
        { text: 'They were all put to death for announcing it, as reliable early accounts of each one of them record.', why: 'The evidence is good for only a few of them. The argument needs only that they knew the cost and went on.' },
        { text: 'They announced it for decades, when it brought them comfort and honor, and when silence would have kept them poor.', why: 'The lesson says the opposite. They gained poverty, beatings and prison, so it is hard to find a motive for lying.' },
        { text: 'They kept silent about it for decades, and announced it only when there was no longer any danger in doing so.', why: 'They were preaching in the temple courts within weeks, before the council that had killed Jesus. The danger is the point.' },
      ],
      [
        { text: 'So Jesus did rise from the dead, since so many people were ready to suffer for saying so.', why: 'Suffering shows that they were sincere, not yet that they were right. The rest of the case has to be made from the other facts.' },
        { text: 'So they may have known that the story was false, and told it for the good that it would do.', why: 'This is what the steps rule out. People do not go on suffering for what they know is a lie.' },
        { text: 'So anyone who suffers for a religious belief must be telling the truth about what happened.', why: 'Too wide. Others suffer for beliefs they received from someone else. These steps fit only people in a position to know.' },
      ],
    ],
  },
  {
    topicId: 'jesus-only-way',
    heading: 'Guilt needs more than advice',
    steps: [
      'If our problem were ignorance or weakness, many teachers and many disciplines could help us.',
      'The Bible says that our problem is guilt before a holy God, and guilt needs more than advice.',
      'Christianity says that God became man and bore the sins of the world, which no other religion even claims.',
      'So, if that happened, it is not one path among many but the only rescue on offer.',
    ],
    traps: [
      [
        { text: 'If our problem were ignorance or weakness, only one teacher could be wise enough to help us.', why: 'That does not follow. Many teachers can teach and many disciplines can strengthen. It is guilt that narrows the way.' },
        { text: 'Our problem is ignorance and weakness, and many teachers and many disciplines can help us with it.', why: 'The step says “if.” Stated as a fact, this would make Jesus one helper among many, which is the view being answered.' },
        { text: 'If our problem were ignorance or weakness, no teacher and no discipline could do anything for us.', why: 'The lesson says that many could. The argument depends on the contrast with guilt, which advice cannot remove.' },
      ],
      [
        { text: 'The Bible says that our problem is feeling guilty, and good advice can help us get over that.', why: 'The problem is guilt, not the feeling of it. A person can feel well and be seriously ill.' },
        { text: 'The Bible says that our problem is guilt before a holy God, and good deeds can make up for it.', why: 'Good deeds are what we owed in the first place, so they cannot pay off the bad.' },
        { text: 'The Bible says that some people are guilty before a holy God, while others have lived well enough.', why: 'It says that “all have sinned and fall short of the glory of God” (Romans 3:23). The problem is everyone’s.' },
      ],
      [
        { text: 'Christianity says that God sent a good and wise teacher into the world, which other religions also claim.', why: 'A teacher can give advice, and guilt needs more than advice. The step has to say how the guilt was dealt with.' },
        { text: 'Christianity says that God became man and bore the sins of the world, which most religions also claim in some form.', why: 'The lesson says that no other religion even claims this. If most did, there would be many such rescues to compare.' },
        { text: 'Christianity says that God chose to overlook the sins of the world, at no cost to himself or to anyone.', why: 'At the cross God bore the cost himself. A judge who waves away what was done to the victims is unjust.' },
      ],
      [
        { text: 'So Christianity is true, because no other religion makes the claim that it makes.', why: 'A claim can be unique and still be false. Whether it happened is a further question, which is why the step says “if.”' },
        { text: 'So, if that happened, it is the best path of many, though the others also lead there.', why: 'Nothing in the steps gives the others a remedy for guilt, so there is nothing for this one to be the best of.' },
        { text: 'So, if that happened, God could never save anyone who had not heard the name of Jesus.', why: 'This goes further than the steps. Whoever is saved is saved by what Jesus did, but Christians differ about those who never heard.' },
      ],
    ],
  },
  {
    topicId: 'jesus-only-way',
    heading: 'One mountain, many paths?',
    steps: [
      'Christianity says that Jesus died on a cross and rose, while the Quran says that he was not crucified.',
      'Judaism says that he was not the Messiah, and classical Buddhism has no creator at all.',
      'Claims that contradict each other cannot all be right, however sincerely people hold them.',
      'So the religions do not all teach the same thing at bottom, though they share a good deal of moral teaching.',
    ],
    traps: [
      [
        { text: 'Christianity says that Jesus died on a cross and rose, and the Quran says the same in different words.', why: 'The Quran says “they did not kill him, nor did they crucify him” (Quran 4:157, ClearQuran). That is a different claim, not other words.' },
        { text: 'Christianity and Islam share a good deal of moral teaching about how people ought to treat one another.', why: 'The lesson grants that, and the objection starts from it. The step needs a central question on which they disagree.' },
        { text: 'Christianity and Islam disagree about everything, including how people ought to treat one another.', why: 'Too strong. They share a good deal of moral teaching. The step needs only one real contradiction on a central question.' },
      ],
      [
        { text: 'Judaism has no view of who Jesus was, and classical Buddhism leaves open whether there is a creator.', why: 'Both give an answer: Judaism says that he was not the Messiah, and classical Buddhism has no creator.' },
        { text: 'Judaism and classical Buddhism both teach that people should be good to one another.', why: 'Shared morals are what the objection points to. The step needs central questions on which the answers differ.' },
        { text: 'Judaism says that he was not the Messiah, but that is a small matter on which little depends.', why: 'It is one of the central questions. If it made no difference, the disagreement would not show that the religions differ.' },
      ],
      [
        { text: 'Claims that contradict each other can all be right, if the people who hold them are sincere.', why: 'Sincerity matters, but it cannot make a thing true. Either Jesus was crucified or he was not.' },
        { text: 'Claims that contradict each other must all be wrong, however sincerely people hold them.', why: 'One of them may still be right. A contradiction shows only that they cannot all be.' },
        { text: 'Claims about God are neither right nor wrong, so they can never contradict each other.', why: 'Whether Jesus died on a cross is a question with a right answer. On this view the conclusion would not follow.' },
      ],
      [
        { text: 'So Christianity is the one that is right, since the others contradict what it says about Jesus.', why: 'The steps show that they cannot all be right, not which one is. That turns on who Jesus was and whether he rose.' },
        { text: 'So the religions have nothing in common, and people who hold different ones cannot live together in peace.', why: 'They share a good deal of moral teaching, and tolerance means treating people well when you think they are wrong.' },
        { text: 'So the religions are different paths to one place, though each of them describes it in its own words.', why: 'This is the view that the steps answer. It tells every one of them that it has misunderstood its own faith.' },
      ],
    ],
  },
  {
    topicId: 'problem-of-evil',
    heading: 'Is there a contradiction?',
    steps: [
      'The claim that God and evil cannot both exist assumes that God could have no good reason to allow evil.',
      'It is possible that he has such a reason: he may want creatures who are free, and so able to love.',
      'Creatures who are free to love are also able to refuse, and that makes evil possible.',
      'So the existence of evil does not, by itself, show that there cannot be a good and all-powerful God.',
    ],
    traps: [
      [
        { text: 'The claim that God and evil cannot both exist assumes that there is far too much evil in the world.', why: 'That is the evidential problem, from the amount of evil. The logical problem says that God and evil are incompatible at all.' },
        { text: 'The claim that God and evil cannot both exist assumes that evil is not real, but only seems to be.', why: 'It takes evil to be real, and so does Christianity. What it assumes is that God could have no good reason to allow it.' },
        { text: 'The claim that God and evil cannot both exist assumes that we have been told why God allows evil.', why: 'It assumes the reverse, that there could be no such reason. Nobody here claims to have been told what it is.' },
      ],
      [
        { text: 'It is certain that he has only one reason for every evil: he wants creatures who are free, and so able to love.', why: 'Too strong, and more than the defense needs. A possible reason is enough to show that there is no contradiction.' },
        { text: 'It is possible that he would like to prevent evil, but does not have the power to do it.', why: 'That gives up an all-powerful God, and he is what the argument sets out to defend.' },
        { text: 'It is possible that he will explain to each of us one day why our own sorrows were allowed.', why: 'That is a hope about the future. The step has to offer a reason that God might have for allowing evil at all.' },
      ],
      [
        { text: 'Creatures who are free to love are sure to choose what is good in the end.', why: 'Then freedom would not account for evil. The step is that those who can love can also refuse to.' },
        { text: 'Creatures who are free to love are bound to do evil, and so God is the one who causes it.', why: 'Being able to refuse is not being bound to. Freedom makes evil possible, not necessary.' },
        { text: 'Creatures who are free to love could be made so that they were never able to refuse.', why: 'Love that could not be refused would not be freely given. This takes away the freedom that the step is about.' },
      ],
      [
        { text: 'So the existence of evil shows, by itself, that there must be a good and all-powerful God.', why: 'The steps remove a contradiction. They do not prove that God exists, which needs evidence of its own.' },
        { text: 'So the amount of suffering in the world should no longer trouble anyone who believes in God.', why: 'That is another question, and the lesson does not make light of it. The steps answer only the charge of contradiction.' },
        { text: 'So the free will defense explains every kind of suffering, including earthquakes and other natural disasters.', why: 'The lesson grants that natural disasters are not caused by free will. The steps answer a charge of contradiction, no more.' },
      ],
    ],
  },
  {
    topicId: 'problem-of-evil',
    heading: 'Reasons we cannot see',
    steps: [
      'The argument from pointless suffering moves from “I can see no reason for this” to “there is no reason for this.”',
      'That move works only for things that we would expect to see if they were there.',
      'If God exists, his understanding is so far beyond ours that we would not expect to see all his reasons.',
      'So when we see no reason for a suffering, that does not show that God has none for allowing it.',
    ],
    traps: [
      [
        { text: 'The argument from pointless suffering sets out to show that God and suffering are strictly contradictory.', why: 'It grants that they are not. It argues from the amount of suffering that there is probably no God.' },
        { text: 'The argument from pointless suffering depends on making the pain of animals and people sound worse than it really is.', why: 'The lesson does not deny the pain or make it smaller. It questions the move from seeing no reason to there being none.' },
        { text: 'The argument from pointless suffering moves from “there is no God” to “there is no reason for this.”', why: 'That has it backward. It starts from suffering with no reason that we can see, and ends with “probably there is no God.”' },
      ],
      [
        { text: 'That move never works, because not seeing a thing can never tell us anything about it.', why: 'Too strong. If we would expect to see a thing, not seeing it does count. The step keeps that.' },
        { text: 'That move works whenever we have looked for a reason as hard and as honestly as we can.', why: 'Looking hard is not enough. A baby held still for an injection can see no reason for it, however hard it looks.' },
        { text: 'That move works only for people who have already made up their minds that God is not there.', why: 'The step is a test of the reasoning, whoever uses it. It asks what we would expect to see, not what we want to be true.' },
      ],
      [
        { text: 'If God exists, he would surely let us see the reason for everything that he allows to happen to us.', why: 'Job was never told why. If this were true, seeing no reason would count heavily against God.' },
        { text: 'If God exists, his understanding is so far beyond ours that we can know nothing at all of what he is like.', why: 'The lesson says that God has shown his character in the open, at the cross. It is his reasons that may be hidden.' },
        { text: 'If God exists, whatever he allows to happen must really be good, though it may seem evil to us.', why: 'Christianity says that evil is real and that God is against it. The step is about how much of his reasons we could see.' },
      ],
      [
        { text: 'So when we see no reason for a suffering, we can work out God’s reason if we think about it for long enough.', why: 'The steps point the other way: his reasons may be beyond us. The lesson does not claim to know why each sorrow was allowed.' },
        { text: 'So when someone is grieving, the kindest thing is to tell them that God has a reason.', why: 'The steps answer an argument, not a grief. With someone in pain, the lesson says to be present, listen and weep.' },
        { text: 'So nothing that anyone could ever point to would count as evidence against God.', why: 'The lesson says that it is not claiming this, only that this one argument needs a premise that none of us can know.' },
      ],
    ],
  },
  {
    topicId: 'hard-passages',
    heading: 'Judgment or hatred?',
    steps: [
      'The Bible gives the wickedness of those nations as a reason for the conquest, after centuries of patience.',
      'Rahab was a Canaanite who confessed Israel’s God, and she was spared with her whole family.',
      'Israel was warned that it would be driven out in the same way if it did the same things, and later it was.',
      'So the text presents the conquest as the act of a judge who held Israel to the same rule, and not as racial hatred.',
    ],
    traps: [
      [
        { text: 'The Bible gives the goodness of Israel as a reason for the conquest, since it had earned the land for itself.', why: 'Israel was told plainly that it was not for its own goodness, but “because of their wickedness” (Deuteronomy 9:4-5).' },
        { text: 'The Bible gives no reason for the conquest of Canaan, and simply tells its readers to accept that God commanded it.', why: 'It does give a reason: “because of their wickedness” (Deuteronomy 9:4-5). The argument starts from there.' },
        { text: 'The Bible gives the race of those nations as a reason for the conquest, since it was not that of Israel.', why: 'That is the charge being answered. The text speaks of what those nations did, such as burning children as sacrifices.' },
      ],
      [
        { text: 'All the Canaanites who wished for peace were spared, as Rahab was with her whole family.', why: 'Too strong. The lesson tells of Rahab’s household and the Gibeonites, not of everyone who wished for peace. The step needs only that some were spared.' },
        { text: 'No Canaanite was spared, whatever they did or believed, because the command was total.', why: 'Rahab and her whole family were. If nobody could be spared, the charge of racial hatred would be far harder to answer.' },
        { text: 'The only Canaanites who were spared were the Gibeonites, and what saved them was a trick.', why: 'Rahab was spared too, with her whole family, and not by a trick. She had confessed Israel’s God (Joshua 2:9-11).' },
      ],
      [
        { text: 'Israel was promised that it would keep the land whatever it did, because it was the nation God had chosen.', why: 'The warning was the reverse: the land would “vomit you out as it spewed out the nations before you” (Leviticus 18:28).' },
        { text: 'Israel was warned that it would be driven out if it did the same things, but when it did them nothing happened.', why: 'It was driven out, by Assyria and Babylon. The argument needs one rule that was really applied to both.' },
        { text: 'Israel was told to judge other nations in the same way, wherever it found them doing the same things.', why: 'The command concerned particular peoples in one land at one time. It was never a general permission to make war.' },
      ],
      [
        { text: 'So the conquest should no longer trouble anyone who has read the whole story with enough care.', why: 'The lesson says to admit that it troubles you too. The steps answer one charge and leave a real difficulty.' },
        { text: 'So the text allows the people of God to make war on wicked nations, in any land and in any age, as Israel did in Canaan.', why: 'The command was limited to particular peoples at one point in history. Nothing like it is given to the church.' },
        { text: 'So the text presents the conquest as Israel’s own plan, which God allowed but had not commanded.', why: 'The text says that God commanded it, and the lesson does not soften that. The steps are about the grounds he gives.' },
      ],
    ],
  },
  {
    topicId: 'hard-passages',
    heading: 'Could slave-owners claim the Bible?',
    steps: [
      'The slavery that came with the Atlantic trade was built on kidnapping, which the law of Moses punished with death (Exodus 21:16).',
      'It hunted down runaways, though the law said that a slave who fled to Israel for refuge was not to be handed back.',
      'It rested on race, though Scripture says that God made every nation “from one man” (Acts 17:26).',
      'So those who quoted the Bible to defend that slavery were defending something that broke the Bible’s own words.',
    ],
    traps: [
      [
        { text: 'The slavery that came with the Atlantic trade was built on kidnapping, which the law of Moses allowed if the person was a foreigner.', why: 'Exodus 21:16 makes no such exception. The law let foreign slaves be held for life, but it punished kidnapping with death.' },
        { text: 'The slavery that came with the Atlantic trade was much like debt service in ancient Israel, which ended in the seventh year.', why: 'They were very different. People were taken by force and sold as property for life, on the basis of race.' },
        { text: 'The slavery that came with the Atlantic trade broke the law of Moses, because that law did not allow slavery of any kind.', why: 'Too strong. The law regulated slavery and did not abolish it. What it punished with death was kidnapping.' },
      ],
      [
        { text: 'It hunted down runaways, as the law of Moses required when a slave had fled from his master.', why: 'The law said the reverse. A slave who fled to Israel for refuge was not to be handed back (Deuteronomy 23:15-16).' },
        { text: 'It hunted down runaways, much as Paul did when he sent Onesimus back to the man who owned him.', why: 'Paul sent him home to be received “no longer as a slave” (Philemon 1:15-16). That is not hunting a man down.' },
        { text: 'It hunted down runaways, which was cruel, although the Bible has nothing to say on that point.', why: 'It has a law on that very point: a slave who fled to Israel for refuge was not to be handed back (Deuteronomy 23:15-16).' },
      ],
      [
        { text: 'It rested on race, a subject on which Scripture says nothing that could guide a reader either way.', why: 'Scripture says that every nation comes “from one man” (Acts 17:26), and that human beings are made in God’s image.' },
        { text: 'It rested on what was common in the world, since almost every society in history has kept slaves.', why: 'Slavery was almost universal, but that says nothing about the Bible. The step has to show what this system went against.' },
        { text: 'It rested on race, and the people who profited from it did not look to the Bible for support.', why: 'Some of them did, and they quoted the verses that regulate servitude. That is why the argument is needed.' },
      ],
      [
        { text: 'So the Bible’s own laws about slavery are good ones, with nothing in them that needs to trouble a reader today.', why: 'The lesson grants that they fall short of what we would want: foreign slaves could be held for life. The steps are about the later system.' },
        { text: 'So those who quoted the Bible to defend that slavery cannot have been sincere in anything they believed.', why: 'The steps judge a claim, not people’s hearts. The lesson says that many sincere readers were persuaded.' },
        { text: 'So those who quoted the Bible to defend that slavery had the better argument, since they could cite its verses.', why: 'They could cite verses that regulate servitude. The steps show that the system itself broke the same law.' },
      ],
    ],
  },
  {
    topicId: 'having-the-conversation',
    heading: 'Why give reasons at all?',
    steps: [
      'No one is argued into faith, because it is God who has to open a person’s heart.',
      'God uses means to do it, and reasons are one of them, as when Paul reasoned from the Scriptures.',
      'Reasons clear away the things that stop a person from considering Jesus.',
      'So it is worth giving people reasons, even though arguments do not create faith.',
    ],
    traps: [
      [
        { text: 'No one is argued into faith, because faith has nothing to do with reasons or evidence.', why: 'Reasons are one of the means that God uses. The step says who opens the heart, not that reasons are useless.' },
        { text: 'Most people can be argued into faith, if the Christian they talk to is well prepared.', why: 'The lesson says that no one is. Faith rests on God’s power, not on our cleverness.' },
        { text: 'No one is argued into faith, so a Christian should wait in silence for God to act.', why: 'That does not follow. God uses means, and we are told to be ready with an answer (1 Peter 3:15).' },
      ],
      [
        { text: 'God uses means to do it, and reasons are the only means that a Christian can offer to anyone.', why: 'Friendship wins a hearing, and prayer matters too. Reasons are one of the means, not the only one.' },
        { text: 'God does it without using any means at all, so nothing that a Christian says can play a part.', why: 'Paul made it his custom to reason, explain and give evidence (Acts 17:2-3). On this view he was wasting his time.' },
        { text: 'God used reasons through Paul, who was an apostle, but he does not ask that of other Christians.', why: 'We are told to be ready with an answer as well (1 Peter 3:15). Paul is the example here, not the exception.' },
      ],
      [
        { text: 'Reasons bring a person to believe in Jesus, once every question has been answered.', why: 'Arguments do not create faith. They remove obstacles, so that a person can consider him.' },
        { text: 'Reasons show other people that Christians are cleverer than they had thought.', why: 'The aim is not to win or to look clever. The step is about what a reason does for the person who asked.' },
        { text: 'Reasons get in the way when a person is considering Jesus, since arguing leads to quarrels.', why: 'Some do argue badly, but the cure is to do it with gentleness and respect, not to stop.' },
      ],
      [
        { text: 'So it is a waste of time to give people reasons, since arguments do not create faith.', why: 'That is the objection, not the answer. It forgets that God uses means and that reasons are one of them.' },
        { text: 'So giving people reasons matters more than anything else that a Christian can do for them.', why: 'Too strong. Without love the best argument is only noise. The steps show that reasons are worth giving, not that they come first.' },
        { text: 'So people will come to faith if they are given good reasons with gentleness and respect.', why: 'Gentleness is commanded, but it does not turn reasons into faith. The result belongs to God.' },
      ],
    ],
  },
  {
    topicId: 'having-the-conversation',
    heading: 'Why listen before you answer?',
    steps: [
      'The objection that a person states is often not the real one.',
      'Behind it there may be a grief, a harsh father, or a church that failed them.',
      'You will find out what lies behind it only by listening to that person.',
      'So listen, and ask questions, before you give an answer.',
    ],
    traps: [
      [
        { text: 'The objection that a person states is never the real one, so you can pass over it.', why: 'Too strong. The lesson says “often,” and many people have a real question that deserves an answer.' },
        { text: 'The objection that a person states is usually one that is answered in the books.', why: 'The lesson says that most people’s objections are not the ones in the books. That is why you have to ask.' },
        { text: 'The objection that a person states is often meant only to annoy you.', why: 'That assumes the worst. The person in front of you is not the enemy, and there may be a hurt behind the words.' },
      ],
      [
        { text: 'Behind it there is always some wrong that the person does not want to admit to you.', why: 'You could not know that, and saying it is an accusation. The lesson names hurts that may lie behind an objection.' },
        { text: 'Behind it there is nothing more, so a clear answer to the words will be enough.', why: 'That contradicts the step before. If the stated objection is often not the real one, there may well be something more.' },
        { text: 'Behind it there may be a wish to win, which you should meet by arguing harder.', why: 'The aim is not to win. If you feel yourself getting heated, the lesson says to slow down.' },
      ],
      [
        { text: 'You will find out what lies behind it by telling the person what you think it is.', why: 'That is answering before you have heard. The lesson tells you to listen, and to ask, “What do you mean by that?”' },
        { text: 'You will find out what lies behind it by studying the usual objections beforehand.', why: 'Study helps you with answers. What this person thinks, and why, only this person can tell you.' },
        { text: 'You will never find out what lies behind it, however long you listen.', why: 'The lesson says that you can find out, and that listening is the way. This would leave no reason to try.' },
      ],
      [
        { text: 'So listen, and ask questions, and never give an answer of your own.', why: 'Listening comes first, but it is not everything. We are also told to be ready with an answer (1 Peter 3:15).' },
        { text: 'So give your best answer at once, before the person has time to raise something else.', why: 'The steps lead the other way. An answer given too soon may be an answer to the wrong question.' },
        { text: 'So listen for the weak point in what the person says, and then press on it.', why: 'That turns listening into a way of winning. The aim is to understand, and to remove what keeps the person from considering Jesus.' },
      ],
    ],
  },
  {
    topicId: 'islam-understanding',
    heading: 'Why the Quran alone is not enough',
    steps: [
      'The Quran commands Muslims to obey the Messenger as well as Allah (Quran 3:32).',
      'To obey Muhammad’s decisions and follow his example, people have to know what he said and did.',
      'The Quran does not supply all of this; it does not even give the details of the five daily prayers.',
      'So the Quran’s command to obey the Messenger cannot be kept today without some record of him from outside the Quran.',
    ],
    traps: [
      [
        { text: 'The Quran commands Muslims to obey Allah and leaves obedience to the Messenger as a matter of choice.', why: 'The verse commands both. If obeying Muhammad were a matter of choice, no record of him would be needed.' },
        { text: 'The hadith command Muslims to obey the Messenger as well as Allah.', why: 'Someone who rejects the hadith will not accept that. The argument works because the command is in the Quran itself.' },
        { text: 'The Quran commands Muslims to accept whatever is reported of the Messenger in the hadith.', why: 'The command is to obey the Messenger. Which reports of him are true is a further question, and this step must not assume the answer.' },
      ],
      [
        { text: 'To obey Muhammad’s decisions and follow his example, people have to have lived in his own lifetime.', why: 'Too strong. A trustworthy record would be enough, and that is what the conclusion is about.' },
        { text: 'To obey the Messenger is simply to obey the message he delivered, which is the Quran.', why: 'That is the reply being answered. The Quran also speaks of his decisions, his example and his explanations.' },
        { text: 'To know what Muhammad said and did, people have to obey him first.', why: 'This turns the step around. Obeying him depends on knowing what he said, not the other way around.' },
      ],
      [
        { text: 'The Quran is fully detailed, so what Muhammad said and did can be learned from its own pages.', why: 'This is the objection. The lesson answers it by asking where the Quran gives the number of daily prayers and what to say in them.' },
        { text: 'The Quran says nothing at all about prayer or about Muhammad’s example.', why: 'Too strong. It calls him “a good example” and speaks of the direction of prayer. What it leaves out is the details.' },
        { text: 'The Quran was gathered after Muhammad’s death, and Uthman had standard copies made and burned the rest.', why: 'That is how the hadith tell the Quran’s history. This step is about what the Quran’s text does and does not contain.' },
      ],
      [
        { text: 'So every report about Muhammad in the hadith collections has to be accepted as true.', why: 'Needing a record does not make every record sound. Muslim scholars themselves grade some hadith as weak.' },
        { text: 'So the hadith must carry more authority for Muslims than the Quran does, since the Quran cannot be obeyed without them.', why: 'The steps show that the Quran needs a record beside it, not above it. In order of strength the Quran still comes first.' },
        { text: 'So the Quran’s commands were never meant to be obeyed by anyone after Muhammad had died.', why: 'Nothing in the steps says so. They show what is needed if the commands are to be obeyed today.' },
      ],
    ],
  },
  {
    topicId: 'islam-understanding',
    heading: 'Honoring Jesus on his own terms',
    steps: [
      'Muslims and Christians both want to honor Jesus, whom the Quran calls the Messiah and a worker of miracles.',
      'To honor a man is to take him at his word and not to give him less than he claimed.',
      'Jesus said that all are to honor the Son just as they honor the Father (John 5:23).',
      'He also said that he must be killed and rise again (Mark 8:31), giving his life as a ransom.',
      'So to call Jesus only a messenger, and to deny that he was killed, is not to honor him as he asked.',
    ],
    traps: [
      [
        { text: 'Muslims and Christians both honor Jesus, and so they already agree about who he is and what he did.', why: 'They share respect for him, not one view of him. If they already agreed, there would be nothing left to talk about.' },
        { text: 'Muslims have little respect for Jesus, since the Quran says that he was only a messenger.', why: 'Muslims honor him as one of the greatest prophets. That shared respect is where this argument begins.' },
        { text: 'Muslims and Christians both believe that Jesus is the Son of God who was crucified.', why: 'The Quran denies both of these. What the two share is the wish to honor him.' },
      ],
      [
        { text: 'To honor a man is to give him the highest title we can think of, whether or not he claimed it.', why: 'Then honor would rest on our own ideas. The argument needs his words to be the measure.' },
        { text: 'To honor a man is to speak of him politely, whatever we make of the claims he made about himself.', why: 'Too weak. Politeness can sit beside refusing everything he said, and then the next two steps would not matter.' },
        { text: 'To honor a man is to refuse to believe that he ever suffered shame.', why: 'That is the thinking the argument answers. Jesus spoke of his death as the hour when he would be glorified.' },
      ],
      [
        { text: 'The church teaches that all are to honor the Son just as they honor the Father.', why: 'It does, but the last step asked us to take Jesus at his word. This step needs words of his own.' },
        { text: 'Jesus said that all are to honor the Father, and that no such honor belongs to the Son.', why: 'This is the opposite of what he said. In John 5:23 the honor given to the Son is the same as the Father’s.' },
        { text: 'Jesus said that all are to honor the Son as they honor the prophets who came before him.', why: 'Too weak. His comparison was with the Father, not with the prophets, and the argument turns on that.' },
      ],
      [
        { text: 'He also forgave a man’s sins and called himself Lord of the Sabbath (Mark 2:28).', why: 'True, but that is about his authority. The conclusion also speaks of his death, so his own words about it are needed.' },
        { text: 'His followers said that he had been killed and raised, though he had never spoken of it himself.', why: 'He did speak of it beforehand, in Mark 8:31. The argument depends on his own words, not only on theirs.' },
        { text: 'He also said that he might be killed, though this was no part of what he had come to do.', why: 'He said that he must be killed, and that he came to give his life as a ransom for many (Mark 10:45).' },
      ],
      [
        { text: 'So Muslims have no respect for Jesus, whatever they may say, and no wish to honor him.', why: 'The first step says that they do wish to honor him. The question is whether this way of doing it fits what he said.' },
        { text: 'So Jesus is honored well enough by anyone who calls him a great prophet and defends his mother from slander.', why: 'That gives him less than he claimed, which the second step says is not honor.' },
        { text: 'So everything that Jesus claimed about himself has now been shown to be true.', why: 'The steps show what honoring him would mean. Whether his claims are true needs evidence of its own.' },
      ],
    ],
  },
  {
    topicId: 'islam-branches',
    heading: 'Why to ask which books they follow',
    steps: [
      'An argument carries weight only with someone who accepts the source it is drawn from.',
      'Sunnis trust Bukhari and Muslim, but Shia Muslims have other collections and Quran-only Muslims reject all hadith.',
      'Nearly every Muslim group accepts the Quran, though the Druze and many Alevis read it for an inner meaning.',
      'So ask early which books your friend follows, and lean on the Quran where Bukhari would carry little weight.',
    ],
    traps: [
      [
        { text: 'An argument carries weight whenever its source is old and widely respected, whoever is listening.', why: 'Bukhari is trusted by the large majority, yet quoting it does little for a Shia friend. What counts is whether the listener accepts it.' },
        { text: 'An argument carries weight only with someone who already accepts its conclusion.', why: 'Then no argument could ever change a mind. The listener has to accept the source, not the conclusion.' },
        { text: 'An argument carries weight only when it is drawn from several different sources.', why: 'The number of sources is not the point. One source your friend accepts does more than many that they do not.' },
      ],
      [
        { text: 'Shia Muslims reject the hadith altogether, but Sunnis and Quran-only Muslims both trust Bukhari and Muslim.', why: 'This mixes the groups up. Shia Muslims have hadith collections of their own, and it is Quran-only Muslims who reject them all.' },
        { text: 'All Muslims trust Bukhari and Muslim, though Shia and Quran-only Muslims explain what they say in ways of their own.', why: 'Bukhari carries little weight with Shia Muslims, and none with those who follow the Quran alone. That difference is the reason to ask.' },
        { text: 'Sunnis trust Bukhari and Muslim most, and follow one of four schools of law.', why: 'True of most Sunnis, but the step has to show that other Muslims do not accept the same books.' },
      ],
      [
        { text: 'Nearly every Muslim group accepts the Quran, and so nearly every group accepts Bukhari and Muslim as well.', why: 'The second does not follow from the first. Shia and Quran-only Muslims accept the Quran without accepting those collections.' },
        { text: 'Each Muslim group has a Quran of its own, though the Sunni one is the most widely read.', why: 'Sunni and Shia share one Quran. What they disagree about is which accounts of Muhammad are genuine.' },
        { text: 'Nearly every Muslim group accepts the Quran alone and sets aside every other book, including the hadith collections.', why: 'That describes only the small minority often called Quranists. The point is that the Quran is shared, not that it stands alone.' },
      ],
      [
        { text: 'So begin with Bukhari, since most Muslims accept it, and trust that your friend will turn out to be one of them.', why: 'The steps say that not everyone accepts Bukhari. Asking takes the place of guessing.' },
        { text: 'So leave all of the sources aside, since no two groups of Muslims agree about any of them.', why: 'Too strong. Nearly every group accepts the Quran, so there is still a book that both of you can open.' },
        { text: 'So argue from Bukhari with a Shia friend, and from the Quran only with a Sunni friend.', why: 'This has it the wrong way around. Bukhari works best with Sunnis, and the Quran is shared by both.' },
      ],
    ],
  },
  {
    topicId: 'islam-branches',
    heading: 'What the split over the hadith shows',
    steps: [
      'The Quran tells Muslims who disagree to refer the matter to Allah and the messenger (Quran 4:59).',
      'To refer a dispute to Muhammad today, both sides need reports of his words that they accept as genuine.',
      'Sunni and Shia Muslims disagree about which of those reports are genuine, and they have different hadith books.',
      'So the two cannot refer a dispute to the Messenger with confidence, and that difficulty comes from inside Islam.',
    ],
    traps: [
      [
        { text: 'The Quran tells Muslims who disagree that their differences are a mercy and do not need to be settled.', why: 'That is a reply some Muslims give. Quran 4:59 says something else: it tells them where to take the dispute.' },
        { text: 'The Quran tells Muslims who disagree to settle the matter from the Quran and from nothing else.', why: 'The verse names the messenger as well as Allah. That is why reports of what he said matter so much here.' },
        { text: 'The Quran tells Muslims who disagree to follow Ali and the twelve Imams, whom it calls by name.', why: 'No verse names Ali or twelve Imams. That reading has to be brought to the Quran from a report outside it.' },
      ],
      [
        { text: 'To refer a dispute to Muhammad today, each side needs only a report of his words that it accepts as genuine itself.', why: 'Each side already has reports like that. A dispute is settled only by one that both of them accept.' },
        { text: 'To refer a dispute to Muhammad today, both sides need only to agree that he was Allah’s messenger.', why: 'Sunni and Shia already agree on that and still differ. They need to know what he said about the matter.' },
        { text: 'To refer a dispute to Muhammad today, each side needs only to ask its own scholars what he would have said.', why: 'Then each side would get an answer from the reports that it already trusts. A shared dispute needs a record that both accept.' },
      ],
      [
        { text: 'Sunni and Shia Muslims accept the same reports as genuine and disagree only about who should have led after Muhammad.', why: 'It began as a question of leadership, but it became a question of sources. The two have different hadith books.' },
        { text: 'Sunni and Shia Muslims disagree about some points of law, such as whether temporary marriage is allowed.', why: 'True, but that is one example of a dispute. This step has to say why such a dispute cannot be settled by the Messenger’s words.' },
        { text: 'Sunni and Shia Muslims disagree about the text of the Quran, and each side has a Quran of its own.', why: 'They share one Quran. The disagreement lies in the reports of Muhammad’s words and deeds.' },
      ],
      [
        { text: 'So none of the reports about Muhammad can be genuine, whichever side has handed them down.', why: 'Too strong. Disagreement over which reports are genuine does not show that none of them are.' },
        { text: 'So the Shia reports should be trusted over the Sunni ones, since they are said to come through the Prophet’s own family.', why: 'Nothing in the steps favors either side. They only show that the two do not have one agreed record.' },
        { text: 'So Sunni and Shia Muslims have no beliefs in common, and it is wrong to call both of them Muslims.', why: 'They share one Quran. The argument is about one difficulty, not about who counts as a Muslim.' },
      ],
    ],
  },
  {
    topicId: 'islam-dilemma',
    heading: 'Can the Quran abrogate an event?',
    steps: [
      'A lawgiver can replace an earlier ruling with a later one, such as a rule about food or the direction of prayer.',
      'An event is different: it either happened or it did not, and no later message can make it untrue.',
      'Whether Jesus died on a cross is a question about an event and not about a ruling.',
      'So saying that the Quran abrogated the Gospel does not settle their disagreement about the cross.',
    ],
    traps: [
      [
        { text: 'A lawgiver can never change a ruling once it has been given, whether about food or about the direction of prayer.', why: 'The lesson grants that rulings can change. The argument is stronger for granting what is true in the objection.' },
        { text: 'A lawgiver can replace any earlier statement with a later one, whether it is a rule or a report of something that happened.', why: 'That is the very thing in dispute. A rule can be changed, but a report of what happened is either true or false.' },
        { text: 'A lawgiver who replaces an earlier ruling admits that the earlier ruling was a mistake.', why: 'A rule can be right for its time and still be replaced. Nothing in this argument needs the old ruling to have been wrong.' },
      ],
      [
        { text: 'An event is different: once enough time has passed, no one can say whether it happened or not.', why: 'The point is that the past cannot be altered, not that it cannot be known. The lesson treats the cross as a claim about history.' },
        { text: 'An event is different: a later message may tell us more about what it means.', why: 'True, but that leaves the event standing. This step must say that a later message cannot undo it.' },
        { text: 'An event is much the same: if a later message speaks of it, the later message takes the place of the earlier one.', why: 'This is the objection itself. It treats something that happened as if it were a rule that could be repealed.' },
      ],
      [
        { text: 'Whether Jesus died on a cross is a matter of faith, on which history has nothing to say.', why: 'The lesson calls it a claim about history. If it were not, the step before this one would not apply to it.' },
        { text: 'Whether Jesus died on a cross is a question the Quran and the Gospel answer in the same way.', why: 'They answer it in opposite ways. That is the disagreement the argument is about.' },
        { text: 'Whether Jesus’ followers must keep the food rules of the Torah is a question about a ruling.', why: 'True enough, and rulings can change. This step has to say on which side of the line the cross belongs.' },
      ],
      [
        { text: 'So the Quran may have replaced what the Gospel says about the cross, if that was Allah’s will.', why: 'The second step rules this out. A later message cannot make an event untrue.' },
        { text: 'So the Quran is wrong about the cross, and therefore about everything else that it says.', why: 'Too strong. The steps close off one reply. They do not judge the rest of what the Quran says.' },
        { text: 'So nothing in the Torah or the Gospel could ever be changed by a later message from God.', why: 'The first step grants that rulings can change. Only the events stay as they were.' },
      ],
    ],
  },
  {
    topicId: 'islam-misunderstands-christianity',
    heading: 'Rejecting is not the same as misdescribing',
    steps: [
      'If the Quran is the word of the all-knowing God, what it says about Christian belief should be accurate.',
      'Christian creeds confess Father, Son and Holy Spirit, and none has ever made Mary one of the three.',
      'As its verses are often read, the Quran takes the Christian Trinity to be Allah, Jesus and Mary (Quran 5:73; 5:116).',
      'So, read that way, the verses misdescribe Christian belief, and that points away from an all-knowing author.',
    ],
    traps: [
      [
        { text: 'If the Quran is the word of the all-knowing God, it should agree with everything that Christians believe.', why: 'Too strong. The Quran may reject Christian beliefs. The test is only whether it describes them correctly.' },
        { text: 'If the Quran describes Christian belief accurately, then it is the word of the all-knowing God.', why: 'This turns the step around. A human author can describe a belief accurately too.' },
        { text: 'If the Quran is a human book, what it says about Christian belief is sure to be wrong.', why: 'A human author may get things right. The step has to say what we should expect of an all-knowing one.' },
      ],
      [
        { text: 'Christian creeds confess Father, Son and Holy Spirit, and no Christian has ever asked Mary for her prayers.', why: 'Some do ask Mary to pray for them. The step is about whom the creeds confess as God, and must not claim more.' },
        { text: 'Christian creeds call Mary the “Mother of God,” which places her beside the Father and the Son.', why: 'The title was a statement about Jesus: the child she bore is God the Son. It was never a claim that Mary is divine.' },
        { text: 'Christian creeds once confessed God, Jesus and Mary, and only later put the Spirit in her place.', why: 'No Christian creed has ever taught this. It is the misunderstanding that the step corrects.' },
      ],
      [
        { text: 'The Quran lists Allah, Jesus and Mary by name as the three members of the Trinity that Christians confess.', why: 'No verse lists the three. The case rests on how the Quran argues, so the step has to be more careful.' },
        { text: 'As its verses are often read, the Quran rejects a Trinity of Father, Son and Holy Spirit, and names all three.', why: 'The Quran never mentions Father, Son and Holy Spirit as the Trinity. That silence is part of the difficulty.' },
        { text: 'The Quran calls Jesus a messenger and his mother a saintly woman (Quran 5:75).', why: 'True, but beside the point. The step has to show what the Quran takes the Christian Trinity to be.' },
      ],
      [
        { text: 'So, read that way, the verses show that the doctrine of the Trinity is true and that Muslims should believe it.', why: 'Whether a belief is described fairly and whether it is true are two questions. The steps are about the first.' },
        { text: 'So, read that way, the verses show that the whole Quran was copied from Christians whom Muhammad had met.', why: 'This goes far beyond the steps. They are about one belief, not about where every part of the Quran came from.' },
        { text: 'So, read that way, the verses show that Christians changed their creeds after the Quran had corrected them.', why: 'Nothing in the steps suggests a change. The second says that no creed has ever counted Mary as one of the three.' },
      ],
    ],
  },
  {
    topicId: 'islam-misunderstands-christianity',
    heading: 'A Son without a wife',
    steps: [
      'The Quran argues that God can have no child, because he has no consort, that is, no wife (Quran 6:101).',
      'That reason tells against a child fathered through a wife, and against nothing else.',
      'Christians agree that God has no wife, and by “Son of God” they mean an eternal relationship, not biology.',
      'So this argument misses what Christians believe when they call Jesus the Son of God.',
    ],
    traps: [
      [
        { text: 'The Quran argues that God needs nothing, for all that is in the heavens and the earth is his (Quran 4:171).', why: 'True, and Christians agree with it. But that is another reason, and the next step is about the one that speaks of a wife.' },
        { text: 'The Quran says that God has no child, but it never gives a reason for saying so.', why: 'It gives several. The one in Quran 6:101 is that he has no consort, and this argument depends on it.' },
        { text: 'The Quran argues that God can have no child, because Jesus himself was only a messenger.', why: 'The Quran does call Jesus a messenger, but the reason it gives in Quran 6:101 is that God has no consort.' },
      ],
      [
        { text: 'That reason tells against sonship of every kind, whether it is physical or not.', why: 'The Quran does reject every kind, but this reason speaks only of a wife. It cannot reach a sonship that never involved one.' },
        { text: 'That reason tells against nothing at all, since God could have fathered a child if he had wished.', why: 'Christians find that idea blasphemous too. As a reason against a physical child of God, it is a sound one.' },
        { text: 'That reason tells against the belief that Jesus was conceived by a virgin through God’s Spirit.', why: 'The virgin conception was not a union (Luke 1:35), and the Quran’s reason concerns only a child had through a consort.' },
      ],
      [
        { text: 'Christians agree that God has no wife, and by “Son of God” they mean a servant whom God loves.', why: 'Too weak. The Bible does use the phrase widely, but it sets Jesus apart as God’s “one and only Son” (John 3:16).' },
        { text: 'Christians agree that God has no wife, but they hold that he took Jesus as his Son from among his creatures.', why: 'That is adoption, which Christians deny as well. The Son is God’s eternal Word (John 1:1).' },
        { text: 'Christians believe that Jesus became the Son of God through a union between God and Mary.', why: 'This is the misunderstanding itself. The virgin conception was the work of the Holy Spirit, not a union.' },
      ],
      [
        { text: 'So the Quran has no reason of any kind for denying that Jesus is the Son of God.', why: 'Too strong. The Quran gives other reasons as well. The steps deal with only this one.' },
        { text: 'So Christians should stop calling Jesus the “Son,” because the word leads people to think of biology.', why: 'The steps do not lead there. The lesson says it is God’s own word for him, to be explained and not renamed.' },
        { text: 'So Christians and Muslims believe the same thing about Jesus and differ only in the words they use.', why: 'They agree that God has no wife, not on who Jesus is. The Quran rejects sonship of every kind.' },
      ],
    ],
  },
  {
    topicId: 'islam-crucifixion',
    heading: 'Early witnesses and one late verse',
    steps: [
      'On what happened in the past, sources close to the event carry more weight than one centuries away from it.',
      'Every main New Testament witness, from the four Gospels to Paul and Peter, says that Jesus died.',
      'The Quran’s one explicit denial was recited about 600 years later and hundreds of miles from Jerusalem.',
      'So, as a matter of history, that one verse cannot overturn what the first-century witnesses say about Jesus’ death.',
    ],
    traps: [
      [
        { text: 'On what happened in the past, the source that the largest number of people accept today carries the most weight.', why: 'How many believe a source now does not show what happened then. What matters is how near it stands to the event.' },
        { text: 'On what happened in the past, a later source carries more weight, because it can correct the earlier ones.', why: 'This is the step turned around. A later source can only correct earlier ones if it has something better to go on.' },
        { text: 'On what happened in the past, only a source written on the day itself deserves to be believed.', why: 'Too strong. The Gospels themselves were not written that day. Nearness counts for much, but it is not all or nothing.' },
      ],
      [
        { text: 'Some of the New Testament witnesses say that Jesus died, and the others leave the question open.', why: 'Too weak. The lesson says that every main witness affirms his death, and that it is the center of the message.' },
        { text: 'The Old Testament foretold a servant who would suffer, be pierced and die.', why: 'It did, but a prophecy is not a report of the event. This step needs the witnesses from the time.' },
        { text: 'The New Testament witnesses say that it appeared so to them, but that they could not be certain.', why: 'They say plainly that he died. “It appeared so” is the wording of the Quran’s verse, not of theirs.' },
      ],
      [
        { text: 'The Quran denies the crucifixion in verse after verse, all of them recited about 600 years after the event.', why: 'Quran 4:157 is its only explicit statement on the matter. The step should not claim more verses than there are.' },
        { text: 'The Quran’s one explicit denial does not say that another man was crucified in the place of Jesus.', why: 'True, but it belongs to another question. Here the point is how far the verse stands from the event.' },
        { text: 'The Quran’s one explicit denial was recited while people who had seen the crucifixion were still alive.', why: 'It was recited in the 620s. No one who had seen the crucifixion was there to ask.' },
      ],
      [
        { text: 'So, as a matter of history, that one verse and the first-century witnesses weigh the same, and we must leave the matter open.', why: 'The first step says that nearer sources weigh more, and these witnesses stand centuries nearer than the verse.' },
        { text: 'So that one verse shows that there is nothing true in the rest of the Quran.', why: 'This goes far beyond the steps, which weigh one verse on one event.' },
        { text: 'So Jesus rose from the dead on the third day, just as the first-century witnesses say.', why: 'The witnesses do say so, but these steps are about his death. The resurrection needs a case of its own.' },
      ],
    ],
  },
  {
    topicId: 'islam-crucifixion',
    heading: 'The disciples whom Allah helped',
    steps: [
      'The Quran calls Jesus’ disciples Allah’s helpers and says that Allah supported those who believed (Quran 61:14).',
      'Those same disciples proclaimed that Jesus had died and that God had raised him (Acts 2:23-24).',
      'If God supported those disciples, he supported the message that they proclaimed.',
      'So the Quran’s own praise of the disciples speaks against its denial of the crucifixion.',
    ],
    traps: [
      [
        { text: 'The Quran calls Jesus’ disciples Allah’s helpers, because they denied that Jesus had been crucified.', why: 'The Quran gives no such reason, and Acts shows these same disciples proclaiming his death and resurrection.' },
        { text: 'The Quran says that Jesus’ disciples turned away from his message as soon as he had been taken up to God.', why: 'It says the opposite and praises them as Allah’s helpers. If it accused them, this difficulty would not arise.' },
        { text: 'The Quran calls Jesus’ disciples Allah’s helpers, but it does not say whether Allah gave them any help in return.', why: 'It does: Allah strengthened those who believed until “they became the uppermost” (Quran 61:14). The argument needs that support.' },
      ],
      [
        { text: 'Paul, who was not one of those disciples, passed on a creed that Christ had died for our sins.', why: 'True, but the Quran’s praise is for the disciples themselves. The step must show what they proclaimed.' },
        { text: 'Those same disciples proclaimed that Jesus had been taken up to God without dying (Acts 2:23-24).', why: 'In that passage Peter proclaims the cross and the resurrection, within weeks of the event.' },
        { text: 'Those same disciples said little about how Jesus’ life had ended, and later followers filled in the story.', why: 'Peter was preaching the cross and the resurrection in Jerusalem within weeks. It was not left to later followers.' },
      ],
      [
        { text: 'If those disciples were sincere, then the message that they proclaimed was true.', why: 'Sincere people can be mistaken. This argument rests on God’s support for them, which the Quran itself affirms.' },
        { text: 'If God supported those disciples, he approved of everything that they ever said or did.', why: 'Too wide. The argument needs only the message they were proclaiming, not a claim that they never went wrong.' },
        { text: 'If God supported those disciples, he must have hidden from them what had really happened.', why: 'That is part of the difficulty, not a way through it. God would be supporting people whom he had himself deceived.' },
      ],
      [
        { text: 'So the disciples must have been mistaken about the crucifixion, and the Quran is right to deny it.', why: 'Then Allah gave his support to people who were spreading a mistake, which is just what the third step rules out.' },
        { text: 'So the Quran’s own praise of the disciples shows that it has nothing true to say about Jesus.', why: 'The steps show one conflict within the Quran. They do not say that everything in it about Jesus is false.' },
        { text: 'So Muslims and Christians agree that Jesus’ disciples were good and faithful men.', why: 'That may be so, but it stops at the first step. The conclusion has to use what the disciples proclaimed.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-tested',
    heading: 'Does success prove a prophet?',
    steps: [
      'If winning wars and lasting for centuries prove one faith true, they prove every faith true that has done the same.',
      'Rome had its own gods while it was winning, and Hinduism and Buddhism are older than Islam.',
      'Neither Rome’s victories nor the great age of Hinduism and Buddhism makes those beliefs true.',
      'So Muhammad’s success does not by itself show that God sent him, and his message still has to be tested.',
    ],
    traps: [
      [
        { text: 'If a faith is true, then sooner or later it will win its wars and last longer than all the others.', why: 'This turns the step around. The question is what success can prove, not what a true faith will achieve.' },
        { text: 'If winning wars and lasting for centuries prove a faith true, they prove it only of the one that has done best so far.', why: 'Then the truth would change hands whenever another empire took the lead. The same reasoning must hold for all of them.' },
        { text: 'If a faith wins wars and lasts for centuries, that is a sign that it is false.', why: 'Success does not count against a faith any more than it counts for it. The lesson says only that it is not proof.' },
      ],
      [
        { text: 'Christianity spread for its first three centuries without an army, while Christians were being killed for it.', why: 'True, but it answers another point. This step needs successes that Muslims themselves would not count as proof.' },
        { text: 'Muhammad died honored, and his religion has now lasted for fourteen centuries.', why: 'That is the success the objection points to. The step needs other cases, to see whether the reasoning holds.' },
        { text: 'Rome was winning while it had its own gods, so those gods must have been with Rome at the time.', why: 'This accepts the very reasoning being tested. Rome is named to show where that reasoning would lead.' },
      ],
      [
        { text: 'Rome’s gods were shown to be false on the day that Rome stopped winning its wars.', why: 'That still lets victory and defeat decide what is true. The step is that they do not decide it either way.' },
        { text: 'Rome’s victories tell us little, but the great age of a religion is a good sign that it is true.', why: 'The lesson says that age does not make Hinduism and Buddhism true. The same has to hold for Islam’s fourteen centuries.' },
        { text: 'Neither Rome’s victories nor the great age of other religions can be known for certain.', why: 'Nobody disputes that Rome won wars or that Hinduism is old. The question is what such facts can prove.' },
      ],
      [
        { text: 'So Muhammad’s success shows that God did not send him, whatever his message may have been.', why: 'Success proves nothing either way. Whether he was sent by God turns on the message.' },
        { text: 'So no one can ever tell whether a prophet has been sent by God, and there is no use in testing him or his message.', why: 'The steps set aside one test, not every test. Scripture asks whether the message agrees with what God has revealed.' },
        { text: 'So Muhammad had no real success, since so many other faiths have lasted as long as his.', why: 'The argument grants that he succeeded. It denies that success can tell us whether God sent him.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-warfare',
    heading: 'Were all the wars defensive?',
    steps: [
      'A war of self-defense is fought against people who have attacked or are about to attack.',
      'Quran 9:29 describes the people to be fought by what they believe, and it mentions no attack.',
      'Muhammad’s standing orders were to offer Islam, then the tribute, and to fight those who refused both.',
      'So the fighting that Muhammad ordered went beyond self-defense, even if some early battles can be described that way.',
    ],
    traps: [
      [
        { text: 'A war of self-defense is fought by people who are sure that God is on their side.', why: 'Many armies have been sure of that. Then nearly any war would count, and the question would lose its meaning.' },
        { text: 'A war of self-defense is fought without taking booty or captives from those who are defeated.', why: 'That is about how a war is conducted. The step has to say what the war is an answer to.' },
        { text: 'A war of self-defense is always wrong, even when a people has been attacked and driven from its homes.', why: 'The argument does not judge self-defense at all. It only asks whether all of these wars were that.' },
      ],
      [
        { text: 'Quran 9:29 tells Muslims to fight those who fight against them, and not to begin hostilities.', why: 'Those words belong to Quran 2:190, an earlier verse. Quran 9:29 speaks of belief and does not mention an attack.' },
        { text: 'Quran 9:29 names the Byzantines as the enemy and says that they were massing for an attack.', why: 'The verse does neither. That is the background some give for it, and al-Waqidi reports the rumor as untrue.' },
        { text: 'Quran 9:29 commands that all unbelievers be fought until they accept Islam, and it offers no other terms.', why: 'The verse is about the People of the Scripture, and the fighting ends when they pay the tribute.' },
      ],
      [
        { text: 'Muhammad’s standing orders were not to mutilate the dead and not to kill children.', why: 'True, and it is fair to acknowledge it. But rules for how to fight do not tell us why a war was begun.' },
        { text: 'Muhammad’s standing orders were to fight any enemy at once, without offering terms of any kind.', why: 'He told his commanders to offer Islam first and then the tribute. An argument that misreports him is unfair and easily answered.' },
        { text: 'Muhammad’s standing orders were to wait until an enemy attacked, and only then to offer terms of peace.', why: 'The hadith mentions no attack. All that it has the enemy do is decline the two offers.' },
      ],
      [
        { text: 'So none of the fighting that Muhammad ordered, from the first battle to the last, can be described as fought in self-defense.', why: 'Too strong. The lesson grants that some early battles can be. The steps only show that his orders went further than that.' },
        { text: 'So Muslims today believe that they ought to make war on Christians and Jews wherever they are able to do it.', why: 'The argument is about Muhammad’s campaigns, not about Muslims today. Many of them read these commands as defense only.' },
        { text: 'So Muhammad’s wars were crueler than the wars of other rulers in his time.', why: 'The steps compare him with no one. They ask why the wars were fought, not how gently.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-warfare',
    heading: 'Test a faith by its founder',
    steps: [
      'Followers of every faith have done evil, so the wrongs of followers cannot settle which faith is true.',
      'The better question is what each founder taught and how he lived.',
      'Jesus told his disciple to put away the sword and taught love for enemies (Matthew 26:52; 5:44).',
      'Muhammad led armies, and the Quran calls him a good example for believers (Quran 33:21).',
      'So Christians who killed in Christ’s name went against their founder, but Muhammad’s wars are part of his example.',
    ],
    traps: [
      [
        { text: 'Followers of every faith have done evil, so no faith can be any truer or better than another.', why: 'That does not follow. The wrongs of followers leave the question open, and the next step says how to go on with it.' },
        { text: 'Muslims have done more evil than Christians have, so the record of followers settles which faith is true.', why: 'The lesson makes no such count. It admits that Jews were often safer under Muslim rulers than in medieval Europe.' },
        { text: 'The Crusaders were not Christians in any sense, so there is nothing for a Christian to answer for.', why: 'The lesson does not take this way out. It admits that a pope proclaimed the Crusade and that the army massacred people.' },
      ],
      [
        { text: 'The better question is which founder had the greater success in his own lifetime.', why: 'Success is not the measure here. By that test the cross would count against Jesus, though it was his mission.' },
        { text: 'The better question is how each founder was understood by later rulers and popes.', why: 'That puts others in the founder’s place. The lesson says a pope too must be tested against Christ’s words.' },
        { text: 'The better question is which faith has the larger number of peaceful followers.', why: 'This goes back to counting followers, which the first step has just set aside.' },
      ],
      [
        { text: 'Jesus said that he came to bring a sword, and he expected his disciples to use one (Matthew 10:34).', why: 'The “sword” there is division inside families. When a disciple actually drew one, Jesus told him to put it away.' },
        { text: 'Jesus spoke of peace only because he had a handful of followers and no army to call on.', why: 'He said he could call on “more than twelve legions of angels” (Matthew 26:53). He had the choice and refused it.' },
        { text: 'Jesus taught love for enemies, because he believed that God will never judge anyone.', why: 'The lesson says he will return as judge. His followers do not avenge themselves, because judgment belongs to God.' },
      ],
      [
        { text: 'Muhammad led armies, but the Quran sets that part of his life aside as no example for believers.', why: 'The Quran calls him a good example, and the lesson says that his campaigns are included in that.' },
        { text: 'Muhammad led armies, and so his followers today are bound to be people of war.', why: 'The argument is about the founder. The great majority of Muslims live peacefully with their neighbors.' },
        { text: 'Muhammad forbade the killing of women and children in war (Sahih al-Bukhari 3015).', why: 'He did, and it is fair to say so. But this step must show that leading wars is part of the pattern he left.' },
      ],
      [
        { text: 'So Christians who killed in Christ’s name did less harm than the armies that Muhammad and his companions led.', why: 'The steps do not weigh one amount of harm against another. They ask what each founder taught and did.' },
        { text: 'So Christians and Muslims have the same record, and it makes no difference which founder a person follows.', why: 'Followers of both have done wrong, but the third and fourth steps show that the two founders differ.' },
        { text: 'So Christians have no need to be ashamed of the Crusades, since Jesus did not command them.', why: 'The lesson does not defend them. That they went against Christ’s words is a reason for shame, not an excuse.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-oral',
    heading: 'What Umar’s fear tells us',
    steps: [
      'After many reciters died at Yamama, Umar feared that much of the Quran might be lost if more fell (Sahih al-Bukhari 4986).',
      'If thousands had known the whole Quran by heart, more deaths like those would not have put much of it at risk.',
      'Abu Bakr then had Zaid gather the Quran from palm stalks, thin stones and the memories of men.',
      'So the leading companions did not think memory was enough, as they could have if thousands had known the whole Quran.',
    ],
    traps: [
      [
        { text: 'After many reciters died at Yamama, Umar reported that much of the Quran had already been lost with them.', why: 'He feared a loss that might come if more reciters fell. He did not report one that had taken place.' },
        { text: 'After many reciters died at Yamama, Umar was sure that nothing could be lost, since so many others still knew it.', why: 'This is the opposite of the report. It was his alarm that led to the Quran being collected.' },
        { text: 'After many reciters died at Yamama, Umar learned that each of them had known the whole Quran.', why: 'The reports do not say that each of them held the whole Quran. The step is about what Umar feared.' },
      ],
      [
        { text: 'If thousands had known the whole Quran by heart, all of them would have recited it in the same words.', why: 'That is about differences of wording, a separate question. This step is about whether the text was in danger of being lost.' },
        { text: 'If more reciters had died in battles like Yamama, much of the Quran would certainly have been lost for good.', why: 'Too strong. The report tells us what Umar feared, not what would have happened.' },
        { text: 'If even one man had known the whole Quran by heart, there would have been no reason for anyone to fear its loss.', why: 'One man could fall in the next battle. It is large numbers that would have made the fear needless.' },
      ],
      [
        { text: 'Abu Bakr then had Zaid copy out the complete, checked Quran that Muhammad had left behind.', why: 'No such book existed. Zaid had to gather the text from scattered pieces and from people’s memories.' },
        { text: 'Abu Bakr then refused to have the Quran collected, because Allah’s Messenger had never done so.', why: 'He did hesitate for that reason, but the work went ahead. The step needs what was done in the end.' },
        { text: 'Abu Bakr then had one copy of the Quran made and ordered that all the others be burned.', why: 'The burning came later, under Uthman. This step is about the first gathering of the text.' },
      ],
      [
        { text: 'So part of the Quran must have been lost at Yamama, whatever the companions may have said or done about it afterward.', why: 'The lesson grants that the fear does not prove a loss. It shows what the companions thought of memory.' },
        { text: 'So no one had learned the whole Quran by heart by the time that Muhammad died.', why: 'Too strong. Bukhari names a few men who had collected it by then. The steps tell against thousands, not against any.' },
        { text: 'So reciting the Quran together did nothing to help keep its words from changing.', why: 'The lesson says that communal recitation is more stable than one person whispering to the next. The point is that it was not enough.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-oral',
    heading: 'More than one wording from the start',
    steps: [
      'The popular claim is that there has only ever been one wording of the Quran.',
      'Umar and Hisham recited Surah 25 differently, and Muhammad said that both were revealed (Sahih al-Bukhari 4992).',
      'Both men were of Quraish, so the difference was one of wording and not of dialect.',
      'So the Quran was recited in more than one wording from the start, and the popular claim goes too far.',
    ],
    traps: [
      [
        { text: 'The popular claim is that the meaning of the Quran has been kept, whatever has happened to its words.', why: 'That is a smaller claim, and a difference of wording need not trouble it. The one being tested is about the words.' },
        { text: 'The popular claim is that the Quran was first recited in seven ways.', why: 'That is what the hadith report. The popular claim is that there has been one wording all along.' },
        { text: 'The popular claim is that Muslims have always recited the Quran with great care.', why: 'The lesson does not dispute their care. The question is whether there was one wording from the beginning.' },
      ],
      [
        { text: 'Umar and Hisham recited Surah 25 differently, and Muhammad told Hisham that he had learned it wrongly.', why: 'He said that both versions were revealed. If he had corrected one of them, there would still be a single wording.' },
        { text: 'Umar and Hisham recited Surah 25 differently, and the matter was settled only when Uthman later chose between them.', why: 'Umar took Hisham straight to Muhammad, who approved both. That is why the difference goes back to the start.' },
        { text: 'Umar and Hisham recited Surah 25 in the same words, but they disagreed about what the words meant.', why: 'The dispute was over the reciting itself. Umar had learned the surah in a different form.' },
      ],
      [
        { text: 'Both men were of Quraish, so they must have recited the surah in the same words after all.', why: 'The report says that they did not. Their shared dialect is the reason that dialect cannot explain the difference.' },
        { text: 'The two men came from different tribes, so the difference was one of dialect and not of wording.', why: 'Both were men of Quraish. That is what tells against the explanation from dialect.' },
        { text: 'Both men were of Quraish, so the difference must have changed the meaning of the whole surah.', why: 'That does not follow. A difference in wording may leave the meaning much the same.' },
      ],
      [
        { text: 'So the Quran was corrupted from the start, and nothing in it can be traced back to Muhammad himself.', why: 'Far too strong. Muhammad is the one who approved both ways, so both are traced back to him.' },
        { text: 'So the Quran had a single wording at first, and the differences came in only after Muhammad had died.', why: 'The dispute was brought to Muhammad himself, so the differences were there in his lifetime.' },
        { text: 'So the differences in wording were only trifles, and the popular claim can stand just as it is.', why: 'Even if every difference were small, there would still have been more than one wording, and that is what the claim denies.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-preservation',
    heading: 'What burning the other copies shows',
    steps: [
      'There is no need to burn the other copies of a book unless they differ from the one you keep.',
      'Uthman sent out one text and ordered all other copies and sheets of the Quran burned (Sahih al-Bukhari 4987).',
      'The readings of those burned copies survive mainly as later reports, so they can no longer be checked in full.',
      'So today’s text preserves Uthman’s edition, which is not proof that it matches Muhammad’s words in every detail.',
    ],
    traps: [
      [
        { text: 'There is no reason to burn the other copies of a book unless you have a false teaching to hide.', why: 'The report gives another reason: Hudhaifa feared that Muslims would come to differ about the Book. The step needs only a difference.' },
        { text: 'There is good reason to burn the other copies of a book when they are old, torn or badly written.', why: 'That would make the burning say nothing about the text. In the report the trouble was that people recited differently.' },
        { text: 'There is no way to compare the copies of a book once they have begun to differ from one another.', why: 'It is just the other way. Copies that differ can be compared, as long as they survive.' },
      ],
      [
        { text: 'Uthman wrote a Quran of his own and ordered that the one Muhammad had left behind be burned.', why: 'He had Hafsa’s manuscript copied and did not write a new Quran. What he had burned were the other sheets and copies in use.' },
        { text: 'Uthman had a committee led by Zaid bin Thabit copy the manuscript that was kept by Hafsa.', why: 'True, but the argument turns on what happened to the other copies, and this leaves them out.' },
        { text: 'Uthman sent out one text and asked that all other copies and sheets of the Quran be kept, so that they could be compared.', why: 'This is the opposite of the report. He ordered every other sheet or copy to be burned.' },
      ],
      [
        { text: 'The readings of those burned copies are completely unknown, since no report of any of them has survived.', why: 'Too strong. Later Muslim reports keep some of their readings, and so does one erased manuscript from Sanaa.' },
        { text: 'The readings of those burned copies are known to have agreed with Uthman’s text in every word and letter.', why: 'No one can know that now. And if they had all agreed, there would have been no reason to burn them.' },
        { text: 'The readings of those burned copies are known to have been closer to Muhammad’s words than the text we have.', why: 'This cannot be known either, for the same reason: the copies are gone. The lesson makes no such claim.' },
      ],
      [
        { text: 'So today’s text was made up by Uthman, and it cannot tell us anything of what Muhammad recited.', why: 'Far too strong. He had an existing manuscript copied. The steps leave open how closely it matches in every detail.' },
        { text: 'So today’s text matches Muhammad’s words in every detail, because Uthman’s edition has been copied with such care.', why: 'Careful copying shows what the edition said. It cannot show what was in the copies that were destroyed.' },
        { text: 'So today’s text has been changed again and again in the centuries since Uthman sent out his copies.', why: 'The steps point to one early act of standardizing. The lesson says that the text was guarded from then on.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-preservation',
    heading: 'One standard for both books',
    steps: [
      'The Bible’s variants can be seen, because thousands of manuscripts survive to be compared.',
      'The Quran has differences of its own to explain: rival copies burned, verses reported missing, and several accepted readings.',
      'Whatever standard is used for one of these books, it is only fair to use it for the other.',
      'So if burned copies and differing readings do not disqualify the Quran, visible variants do not disqualify the Bible.',
    ],
    traps: [
      [
        { text: 'The Bible has no variants, because the thousands of manuscripts that survive all agree with one another.', why: 'They do not all agree, and Christian Bibles say so in their footnotes. The point is that the variants are in the open.' },
        { text: 'The Bible’s variants are so many that scholars can no longer work back toward the original.', why: 'This turns it around. It is because so many manuscripts survive that scholars can compare them and work back.' },
        { text: 'The Bible’s variants were gathered up by the church long ago, so that one text would remain.', why: 'No one was able to gather in the copies. That is why the variants are still there to be seen.' },
      ],
      [
        { text: 'The Quran has more variants than the Bible does, and they change its message from beginning to end.', why: 'The lesson claims much less: only that letter-perfect preservation is not what Bukhari and Muslim describe.' },
        { text: 'The Quran has no variants, since readings such as Hafs and Warsh differ only in how the words are pronounced.', why: 'The lesson says that these readings differ in actual words and letters, not just in pronunciation.' },
        { text: 'The Quran is known by heart by millions of people, and even a child can correct an imam who makes a slip.', why: 'That shows how well the standard text is kept today. It tells us nothing about the variants there once were.' },
      ],
      [
        { text: 'The Bible should be judged by its variants, and the Quran by the care with which it is recited.', why: 'That is one standard for each book, which is the very thing the lesson asks a friend to give up.' },
        { text: 'Neither of these books should be held to any standard, since both of them are matters of faith.', why: 'The lesson asks for one standard, not for none. Both sides make claims about history that can be looked at.' },
        { text: 'Whichever book is the older of the two should set the standard by which the other is judged.', why: 'Age has nothing to do with it. The step is only that the same measure must be used for both.' },
      ],
      [
        { text: 'So if visible variants do not disqualify the Bible, the Quran must still be rejected for its burned copies and differing readings.', why: 'That uses two standards, which the third step does not allow.' },
        { text: 'So the Bible must be the word of God, because its variants are out in the open for all to see.', why: 'Too strong. The steps answer one charge against the Bible. They do not show that it is God’s word.' },
        { text: 'So both of these books have been disqualified, and neither can be trusted about anything.', why: 'The steps never say that variants disqualify a book. They ask only that the two be treated alike.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-manuscripts',
    heading: 'What the erased writing shows',
    steps: [
      'With one fixed text of the Quran from the first, early copies might hold slips, but not a wording of their own.',
      'The erased lower writing at Sana‘a is Quran from the seventh century, and it differs from the standard in words and phrases.',
      'Whether it was a codex or, as one scholar thinks, a scribe’s exercise, its wording is not the standard one.',
      'So the evidence points to more than one form of the Quran in its first decades, as the hadith also describe.',
    ],
    traps: [
      [
        { text: 'If the Quran had been one identical text from the first, every early copy of it would have survived to this day.', why: 'Whether copies survive is one matter, and whether they agree is another. The step is about agreement.' },
        { text: 'If the Quran had ever had more than one wording, no two early copies would agree with each other.', why: 'Too strong. Many copies could agree and one still differ. One copy with another wording is enough here.' },
        { text: 'If any early copy has a different wording, the standard text must have been made up much later.', why: 'That does not follow. The standard text can be early too, as the Birmingham leaves suggest.' },
      ],
      [
        { text: 'The erased lower writing at Sana‘a is Quran from the seventh century, and it agrees with the standard in every word and phrase.', why: 'That describes the upper writing, which is the standard Quran. The lower text differs, and the argument rests on it.' },
        { text: 'The erased lower writing at Sana‘a is the codex of Ibn Mas‘ud, one of the companions of Muhammad.', why: 'A minority of its variants match readings attributed to him, but the scholars who published it say that it is not his codex.' },
        { text: 'The erased lower writing at Sana‘a is a letter or a contract, over which someone later copied the Quran.', why: 'What lies underneath is also Quran. If it were only a letter, it would tell us nothing about the Quran’s wording.' },
      ],
      [
        { text: 'Every scholar who has studied it agrees that it was a codex, and so its wording has to be taken seriously.', why: 'Asma Hilali thinks otherwise. The argument is stronger because it does not depend on settling that.' },
        { text: 'If it was only a scribe’s exercise, as one scholar thinks, then its wording can tell us nothing at all about the Quran.', why: 'Someone was still writing Quran passages in a wording that is not the standard one. That is evidence on either view.' },
        { text: 'Whether it was a codex or a scribe’s exercise, it was erased because its wording was known to be wrong.', why: 'Why it was erased is not known. The parchment may simply have been worn or damaged.' },
      ],
      [
        { text: 'So the Quran that Muslims read today must be wildly different from the one that Muhammad recited to his companions.', why: 'The lesson warns against saying this. The differences are small beside the whole.' },
        { text: 'So the lower text is closer to what Muhammad recited than the standard text is.', why: 'The steps do not say which is closer. Sadeghi and Bergmann judge that the standard text reproduces the original most accurately.' },
        { text: 'So the hadith about different ways of reciting must have been invented in some later century.', why: 'It is the other way around. The manuscript shows in ink what those hadith describe.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-manuscripts',
    heading: 'What two early leaves can prove',
    steps: [
      'The popular claim is about every word of every surah: that none has changed since the time of Muhammad.',
      'The Birmingham find is two leaves, with parts of three surahs, in a text close to the standard one.',
      'The test on it dates the parchment, that is, when the animal died, and not when the ink was applied.',
      'So the leaves show that the standard text of those passages is early, not that the whole Quran was copied without change.',
    ],
    traps: [
      [
        { text: 'The popular claim is about Uthman’s edition: that it has been copied with great care ever since.', why: 'The lesson accepts that finding. What is being tested is larger: that nothing has changed since Muhammad.' },
        { text: 'The popular claim is about the Quran’s message: that its teaching has come down to us largely as it was.', why: 'Too weak. Differences of wording would not trouble that claim. The one being tested is about every word.' },
        { text: 'The popular claim is about the Quran’s age: that parts of it were written down very early.', why: 'Nobody here disputes that. The question is whether every word has stayed the same.' },
      ],
      [
        { text: 'The Birmingham find is a nearly complete Quran, copied out in a text that is close to the standard one.', why: 'It is two leaves out of a whole book. No complete Quran survives from the lifetime of Muhammad or of Uthman.' },
        { text: 'The Birmingham find is two leaves, with parts of three surahs, in a text far from the standard one.', why: 'Its text is close to the standard one, and it is only fair to say so.' },
        { text: 'The Birmingham find made headlines in 2015, when a test showed that its parchment was very old.', why: 'True, but the headlines are beside the point. This step has to say how much text there is and how it reads.' },
      ],
      [
        { text: 'The test on it dates the ink, and so it tells us when the words themselves were written on the page.', why: 'The university says that there is no reliable way to date the ink. The test was made on the parchment.' },
        { text: 'The test on it is of no use, and so the two leaves could come from any century at all.', why: 'Too strong. It gives a real range for the parchment, and the lesson accepts that the text on it is early.' },
        { text: 'The test on it proves that the leaves were written out while Muhammad himself was still alive.', why: 'The test tells when the animal died. There is no reliable way to date the ink, so it cannot tell when the words were written.' },
      ],
      [
        { text: 'So the leaves show that the whole Quran was written down in Muhammad’s time, and that it was word for word as it is now.', why: 'Two leaves cannot speak for a whole book, and the date belongs to the parchment and not to the writing.' },
        { text: 'So the leaves show nothing of any interest, and a Christian has no need to take notice of them.', why: 'They show that the standard text of these passages is very early, and the lesson says that this is worth acknowledging.' },
        { text: 'So the leaves show that the standard text was made up some time after Uthman’s death.', why: 'This is the opposite of what an early text close to the standard one would suggest.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-readings',
    heading: 'Is every revealed way still recited?',
    steps: [
      'The hadith say that the Quran was sent down in seven ways, and that Muhammad approved two different recitations of one surah.',
      'On the majority view, Uthman’s copies keep only as much of the seven ways as the bare consonantal script can carry.',
      'Muslim scholars say that it was permitted to leave the other wordings, and that nothing essential was lost.',
      'So, on the majority view, some of what the Prophet allowed is no longer recited, which is a different picture from one wording handed down unchanged.',
    ],
    traps: [
      [
        { text: 'The hadith say that the Quran was sent down in seven readings, and they name the seven readers who would pass them on.', why: 'The seven readers had not been born when the Prophet spoke. Muslim scholars say firmly that the seven ways are not the seven readings.' },
        { text: 'The hadith say that the Quran was sent down in seven ways, and Muslim scholars agree that these were seven Arab dialects.', why: 'Scholars have never agreed what the seven were. Dialects were the most common view, and Ibn al-Jazari set it aside.' },
        { text: 'The hadith say that the Quran was sent down in one way, and that Muhammad corrected Hisham for reciting a surah differently.', why: 'This turns the report around. Muhammad heard each man and said of both that the surah had been revealed that way.' },
      ],
      [
        { text: 'On the majority view, Uthman’s copies contain all seven ways, because the community could not have let any of them go.', why: 'That is the other view Ibn al-Jazari records, not the majority’s. If it stood, the conclusion would not follow.' },
        { text: 'On the majority view, Uthman’s copies were identical to the letter, and so they carry only one way of reciting.', why: 'One written skeleton could often be read in more than one way, and the cities’ copies differed in about forty places.' },
        { text: 'On the majority view, Uthman’s copies keep nothing of the seven ways that Muhammad spoke of.', why: 'Too strong. The majority say the copies keep what the script can carry, including everything in the final review with Gabriel.' },
      ],
      [
        { text: 'Muslim scholars say that the other wordings dropped out by mistake, and that something essential was lost with them.', why: 'This is the opposite of their account. They say it was permitted and that nothing essential was lost, and we should report them fairly.' },
        { text: 'Muslim scholars say that reciting in all seven ways was a duty, which the companions agreed to give up.', why: 'Al-Tabari held that it was a permission and never a duty. That is why the companions were free to leave the others.' },
        { text: 'Muslim scholars say that the other wordings are all still recited, in the ten readings accepted today.', why: 'On the majority view the ten readings are what remains within the limits of Uthman’s script. The other wordings are the ones left behind.' },
      ],
      [
        { text: 'So the Quran recited today is hopelessly corrupt, and Muslims cannot know what it says or what Muhammad taught them.', why: 'The lesson says plainly that we are not saying this. The steps show some wordings left behind, not a text that cannot be known.' },
        { text: 'So, on the majority view, everything the Prophet allowed is still recited, in ten readings now instead of seven ways, and no wording has fallen out of use.', why: 'This contradicts the second step. If the copies keep only what the script can carry, some permitted wordings have gone.' },
        { text: 'So the reports of seven ways cannot be trusted, and there was only ever one wording, which has been handed down unchanged.', why: 'The argument takes the reports as they stand. Nothing in the steps casts doubt on them, and they speak of more than one wording.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-consistency',
    heading: 'Lashes in one place, stoning in another',
    steps: [
      'The Quran’s penalty for sexual immorality is a hundred lashes, in words that cover the married and the single alike (Quran 24:2).',
      'In the most authentic hadith Muhammad stoned adulterers, and Umar said that a verse of stoning had been revealed.',
      'The explanation that the lashes are only for the unmarried comes from Islamic law, and the verse itself does not say it.',
      'So either the Quran and the most authentic hadith prescribe different punishments, or the Quran is missing a verse.',
    ],
    traps: [
      [
        { text: 'The Quran’s penalty for sexual immorality is a hundred lashes for the unmarried and stoning for the married (Quran 24:2).', why: 'That is the ruling of Islamic law. The verse has no stoning in it, and it does not have the word “unmarried.”' },
        { text: 'The Quran names sexual immorality as a sin but gives no penalty for it, and leaves the matter to the hadith and to the schools of law.', why: 'It does give a penalty: a hundred lashes. Without that, there would be nothing for the hadith to differ from.' },
        { text: 'The Quran gives both lashes and stoning as penalties for sexual immorality, in two different surahs.', why: 'Read by itself, the Quran knows one penalty. The other comes from outside it, which is the point of the argument.' },
      ],
      [
        { text: 'In the most authentic hadith Muhammad gave adulterers the hundred lashes that the Quran commands, and no other punishment.', why: 'Then the Quran and the hadith would agree, and there would be no difficulty. The hadith say that he stoned adulterers.' },
        { text: 'Only in reports that Muslims count as weak did Muhammad stone adulterers, and the most authentic hadith leave it out.', why: 'The reports are in Sahih al-Bukhari and Sahih Muslim. If they were weak, a Muslim could simply set them aside.' },
        { text: 'In the most authentic hadith Umar said that stoning was a custom, and that no verse about it had ever been revealed.', why: 'This turns Umar’s words around. He insisted that a verse of stoning had been sent down.' },
      ],
      [
        { text: 'The explanation that the lashes are only for the unmarried comes from the verse itself, as some translations show in brackets.', why: 'The brackets show the opposite. The word was added from the law, because it is not in the verse.' },
        { text: 'Muslim scholars have never tried to explain how the lashes and the stoning can both be Allah’s law.', why: 'They have an explanation: lashes for the unmarried and stoning for the married. We should state it fairly before we weigh it.' },
        { text: 'The explanation that the lashes are only for the unmarried is a modern idea, unknown to the schools of Islamic law.', why: 'It is the position of the law schools themselves. The question is whether the verse says it, and it does not.' },
      ],
      [
        { text: 'So the Quran must be missing a verse, and there is no other way to understand the reports of stoning.', why: 'Too strong. The steps leave two possibilities, and the other is that the Quran and the hadith prescribe different punishments.' },
        { text: 'So the lashes are for the unmarried and the stoning is for the married, and there is nothing here left to explain.', why: 'That is the law’s answer. The step before has just said that the verse itself does not say it.' },
        { text: 'So the reports that Muhammad stoned adulterers are false, and only the hundred lashes were ever carried out.', why: 'Nothing in the steps shows that the reports are false. They come from the hadith that are counted most authentic.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-consistency',
    heading: 'A test that cannot fail',
    steps: [
      'Quran 4:82 offers a test: a book from anyone but Allah would contain much contradiction.',
      'Where two commands in the Quran clash, some commentators answer that the later verse abrogated the earlier one.',
      'If any two verses that clash can be labeled earlier and later, the test can never fail.',
      'A test that cannot fail proves nothing about the book that passes it.',
      'So if abrogation can settle any clash, passing the test of Quran 4:82 does not prove that the Quran is from God.',
    ],
    traps: [
      [
        { text: 'Quran 4:82 offers a test: a book from Allah would contain some contradictions, which scholars could explain.', why: 'This turns the verse around. It treats contradiction as the mark of a book that is not from Allah.' },
        { text: 'Quran 4:82 admits that the Quran contains much contradiction, and asks believers to accept it.', why: 'The verse says the opposite. Muslims take it to mean that the Quran has none.' },
        { text: 'Quran 4:82 offers a test: a book from Allah would never need anyone to explain a verse of it.', why: 'The test is about contradiction, not about explaining. The lesson grants that harmonizing is legitimate.' },
      ],
      [
        { text: 'Where two commands in the Quran clash, the commentators have always agreed which verse abrogated the other.', why: 'They have never agreed. Al-Suyuti counted about twenty abrogated verses, and Shah Wali Allah reduced them to five.' },
        { text: 'Where two commands in the Quran clash, the commentators have no answer and leave the matter to Allah.', why: 'They do have an answer, and in fairness we should give it: the later verse replaced the earlier one.' },
        { text: 'Many scholars today deny that any verse of the Quran is abrogated, so both of the commands that clash are in force.', why: 'Some do say this, but it leaves the clash standing. The next step is about calling one verse earlier and the other later.' },
      ],
      [
        { text: 'If any two verses that clash can be labeled earlier and later, the Quran has plainly failed the test.', why: 'It is the other way round. The label takes away every clash, so the test can never be failed.' },
        { text: 'If a few verses can be shown to be earlier and later, the test can never fail.', why: 'A few such cases would still leave room for a real failure. The trouble comes when any clash can be labeled so.' },
        { text: 'If any two verses that clash can be labeled earlier and later, the test has been fairly passed.', why: 'It has been put out of reach, not passed. No clash could then count against the book.' },
      ],
      [
        { text: 'A test that cannot fail is the strongest proof that a book could have.', why: 'Passing means something only when failing was possible.' },
        { text: 'A test that has not been failed yet proves nothing about the book that passes it.', why: 'Passing an honest test does count for something. The trouble is with a test that could never be failed.' },
        { text: 'A test that cannot fail shows that the book that passes it is not from God.', why: 'An empty test tells us nothing either way. It cannot count against the book any more than for it.' },
      ],
      [
        { text: 'So if abrogation can settle any clash, the Quran is full of contradictions and it cannot be from God.', why: 'This claims far more than the steps show. They show that the test proves nothing, not that the book has failed it.' },
        { text: 'So God may not give different commands at different times, and any change in his law is a contradiction.', why: 'The lesson accepts that God may command differently at different times. The steps are about the test, not about change itself.' },
        { text: 'So if abrogation can settle any clash, the test of Quran 4:82 is one more proof that the Quran is from God.', why: 'This is the reverse of what follows. A test that cannot fail proves nothing, so it cannot be one more proof.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-history',
    heading: 'One coincidence, or a pattern?',
    steps: [
      'The Quran puts a Haman in Pharaoh’s court, while the Bible’s Haman serves a Persian king centuries after Moses.',
      'The Quran puts al-Samiri, a name with the form “the one from Samaria,” at Sinai, though Samaria was founded centuries after Moses.',
      'The Quran calls the mother of Jesus “sister of Aaron” (Quran 19:28) and “daughter of Imran” (Quran 66:12), names from Moses’ family.',
      'One coincidence is easy to grant, but a pattern asks for an explanation.',
      'So the simplest explanation is that biblical stories from different centuries were blended together.',
    ],
    traps: [
      [
        { text: 'The Quran puts a Haman in Pharaoh’s court, and an Egyptian inscription confirms that Pharaoh had a minister of that name.', why: 'No evidence shows that. The name on the Vienna doorpost is a different one, and its owner was an overseer of quarry workers.' },
        { text: 'The Quran says that the Haman of Pharaoh’s court is the same man as the Persian official in the book of Esther.', why: 'The Quran says no such thing. The argument is that the same name and office appear in the wrong court.' },
        { text: 'The Quran puts a Haman in Pharaoh’s court, and that one name is enough to settle the whole question.', why: 'Two men can share a name, and one case would not prove much. That is why the argument goes on to other cases.' },
      ],
      [
        { text: 'The Quran puts al-Samiri at Sinai, and the commentators agree about the village that he came from, long before Samaria was founded.', why: 'They differ. Ibn Kathir reports one origin from Ibn Abbas and another from Qatadah, and guesses that differ show that no one knew.' },
        { text: 'The Quran says that Aaron made the golden calf at Sinai, though Exodus blames a man whose name means “the one from Samaria.”', why: 'This turns the two books around. Exodus says that Aaron made the calf, and the Quran blames al-Samiri.' },
        { text: 'The Quran puts al-Samiri at Sinai, though nobody in the time of Moses can possibly have been called by such a name.', why: 'Too strong. The point is that the name has the form of a name of origin, and fits a people who came later.' },
      ],
      [
        { text: 'The Quran says outright that Mary and Miriam were the same woman, and no commentator has ever read the titles in another way.', why: 'Many commentators, and some Western scholars, read the titles as claims of descent. We should say so.' },
        { text: 'The Quran gives the mother of Jesus the same father and brother that earlier Christian tradition gives her.', why: 'Earlier Christian tradition calls her father Joachim. Imran and Aaron belong to the family of Moses.' },
        { text: 'The Quran calls the mother of Jesus “sister of Aaron” (Quran 19:28), a difficulty that no one noticed until modern times.', why: 'People in Najran raised it in Muhammad’s own day, and a hadith gives his answer (Sahih Muslim 2135).' },
      ],
      [
        { text: 'One coincidence is enough to settle the matter, and the other cases only confirm it.', why: 'One case would not prove much. The weight of the argument lies in the cases taken together.' },
        { text: 'A pattern is only one coincidence after another, so it asks for no explanation.', why: 'Coincidence can cover one case. When figures from one century keep turning up in another, something needs explaining.' },
        { text: 'One coincidence is hard to grant, but a pattern shows that nothing was out of place.', why: 'This has it backward. A single coincidence is easy to grant, and it is the pattern that raises the question.' },
      ],
      [
        { text: 'So it has been shown exactly how Muhammad heard these stories and who told them to him.', why: 'The lesson says plainly that we cannot trace the route. The steps reach the simplest explanation, not the way it happened.' },
        { text: 'So the simplest explanation is that three other people happened to have these names and these places in the story.', why: 'That is coincidence three times over. The step before says that a pattern asks for more than that.' },
        { text: 'So nothing that the Quran says about any person in the Bible can be trusted.', why: 'The steps are about three cases and what best explains them. They cannot carry a verdict on everything else.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-history',
    heading: 'What did the Jews say about Ezra?',
    steps: [
      'The Quran says, “The Jews say: Ezra is the son of Allah” (Quran 9:30), beside what Christians say of the Messiah.',
      'The saying about the Messiah is one that Christians everywhere confess, so a hearer takes both sayings as what each community holds.',
      'No Jewish source records any Jewish group holding this belief about Ezra, before or after Muhammad.',
      'A claim about a whole people cannot rest on a handful of names recorded by their opponents generations later.',
      'So, as far as the evidence shows, the Quran misreports what the Jews believed.',
    ],
    traps: [
      [
        { text: 'The Quran says that certain Jews of Medina called Ezra the son of Allah, and it names the men who said so (Quran 9:30).', why: 'The verse says “The Jews say” and names no one. It is later Muslim writers who name individuals, and they do not agree.' },
        { text: 'The Quran says that the Jews honored Ezra as a scribe and a priest, much as their own scriptures do (Quran 9:30).', why: 'That is how the Jewish scriptures present Ezra. The verse says that they called him the son of Allah.' },
        { text: 'The Quran says that the Jews once called Ezra the son of Allah but had since given it up (Quran 9:30).', why: 'The verse says nothing about giving it up. It sets the saying beside what Christians still confess.' },
      ],
      [
        { text: 'The saying about the Messiah is one that only a few Christians confess, so a hearer takes both sayings as the views of small groups.', why: 'Christians everywhere confess that the Messiah is the Son of God. That is why the saying beside it also sounds like a common creed.' },
        { text: 'In Arabic “the Jews say” can only mean every Jew without exception, so one Jew who disagreed would make the verse false.', why: 'Arabic often names a whole people when it means some of them, and the lesson grants it. The argument rests on the saying beside it.' },
        { text: 'The saying about the Messiah is not one that Christians confess, so a hearer learns nothing about either community.', why: 'Christians do confess that the Messiah is the Son of God. The comparison works because that half is right.' },
      ],
      [
        { text: 'One Jewish writing, 4 Ezra, does call Ezra the son of God, though it does not mean it literally.', why: 'In 4 Ezra he is taken up to heaven. No Jewish text, from Arabia or anywhere else, calls him the son of God.' },
        { text: 'The Jews of Medina left writings that deny this belief about Ezra, and some of them still survive.', why: 'We have no writings from the Jews of Medina at all. The point rests on the vast Jewish literature from elsewhere.' },
        { text: 'It can be proved that no Jew in Arabia ever said such a thing about Ezra, before or after Muhammad.', why: 'Too strong. No one can prove that. What can be said is that no Jewish source records the belief.' },
      ],
      [
        { text: 'A claim about a whole people can rest on a handful of names, so long as their opponents took the trouble to record them.', why: 'In any other inquiry, a claim found only in the mouth of an opponent would not be taken as fact.' },
        { text: 'Muslim writers agree about which men of Medina said it, and so their report ought to settle the matter.', why: 'They do not agree. Some said that it was one man, and others that it was a group of four or five.' },
        { text: 'Muslim writers have never named any of the Jews who said it, and so there is no report for us to weigh.', why: 'They do name individuals, and we should say so. The question is how much a few names can bear.' },
      ],
      [
        { text: 'So the Quran has been shown to be wrong in whatever it says about Jews and about Christians.', why: 'Too wide. The steps concern one saying about Ezra, and they granted that the saying about the Messiah is right.' },
        { text: 'So there must have been a small Jewish sect in Arabia that held the belief and left no trace.', why: 'That is a guess. If the sect left no trace, the only evidence for the charge is the charge itself.' },
        { text: 'So nothing can be said either way, because the Jews of Medina left us no writings of their own.', why: 'Their silence is not all we have. The literature of Judaism before and after Muhammad does not know this belief.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-sources',
    heading: 'Legends that came later',
    steps: [
      'The Quran’s stories of Mary, Jesus and Abraham contain scenes that are not in the Bible.',
      'Again and again those scenes match later legends: the clay birds, Mary in the temple, Abraham in the fire.',
      'The main examples were being told long before Muhammad, and such stories circulated among Jews and Christians around him.',
      'One parallel with a legend would prove little, but a pattern of them asks for an explanation.',
      'So the natural explanation is that the Quran’s author absorbed the stories that were told around him.',
    ],
    traps: [
      [
        { text: 'The Quran’s stories of Mary, Jesus and Abraham are the same as the Bible’s, only told more briefly.', why: 'Then there would be nothing to explain. The argument begins from what the Quran adds to the Bible’s account.' },
        { text: 'The Quran’s stories of Mary, Jesus and Abraham have nothing at all in common with the Bible.', why: 'Too strong. The argument is about what the Quran adds to the Bible’s account, not about a total difference.' },
        { text: 'The Quran’s stories of Mary, Jesus and Abraham contain scenes that the Bible mentions and rejects.', why: 'The Bible does not reject these scenes. It simply does not have them.' },
      ],
      [
        { text: 'Again and again those scenes match the earliest witnesses, against later legends about Mary, Jesus and Abraham.', why: 'This turns the pattern around. The lesson knows of no clear case where the Quran sides with the first-century witnesses against the legends.' },
        { text: 'In one place only, the story of the clay birds, a scene of this kind matches a later legend.', why: 'It is not only one place. If it were, the argument would fail, because one parallel proves little.' },
        { text: 'Again and again those scenes were copied word for word from the page of an older book, without any change of detail.', why: 'Nobody claims that. The details often differ, which is what retelling by word of mouth produces.' },
      ],
      [
        { text: 'Every one of these legends is known to be older than the Quran, and Muhammad had read them in Greek and in Syriac.', why: 'Some are hard to date and may be no older than the Quran. And he did not need to read what was being told.' },
        { text: 'The main examples were written down only after Muhammad, though Jews and Christians around him may have known them.', why: 'The main examples were in circulation about four centuries before him. Only some of the others are hard to date.' },
        { text: 'The main examples were being told long before Muhammad, but in languages that kept them from reaching Arabia.', why: 'Stories cross languages by being retold, not by being read. Jews and Christians lived in Arabia and along its trade routes.' },
      ],
      [
        { text: 'One parallel with a legend is proof enough, and the others are only further examples of it.', why: 'The lesson says that one parallel proves little. The Bible has single parallels with other writings too.' },
        { text: 'A pattern of parallels proves no more than a single one does, since any two books will agree somewhere.', why: 'Agreement in one place may mean little. The same kind of agreement again and again is what needs explaining.' },
        { text: 'One parallel with a legend would prove little, and so a pattern of them would prove little as well.', why: 'That does not follow. The lesson’s point is that a pattern tells us what one parallel cannot.' },
      ],
      [
        { text: 'So it is certain that one teacher in Mecca gave Muhammad these stories over many years.', why: 'The lesson does not claim one teacher. It needs only a setting where these stories were heard.' },
        { text: 'So the natural explanation is that these legends kept true memories of the events, which the Quran then confirmed.', why: 'The legends were written long after the events, with no link to eyewitnesses. The steps give no reason to call them memories.' },
        { text: 'So the Quran’s author took everything that he taught from the Jews and the Christians around him.', why: 'Far too wide. The steps are about added scenes in some stories, not about the whole of the Quran.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-sources',
    heading: 'A saying of the rabbis',
    steps: [
      'Quran 5:32 says that Allah decreed to the Children of Israel that wrongly killing one person is like killing all mankind.',
      'That sentence is not in the Torah, in the story of Cain and Abel or anywhere else.',
      'It comes from the Mishnah, compiled about AD 200, in a passage where the rabbis discuss Cain and Abel.',
      'So the Quran presents a teaching of the rabbis as a decree of God.',
    ],
    traps: [
      [
        { text: 'Quran 5:32 says that the rabbis taught the Children of Israel that wrongly killing one person is like killing all mankind.', why: 'The verse does not speak of the rabbis. It gives the words as Allah’s own decree, and that is why their source matters.' },
        { text: 'Quran 5:32 says that Allah sent a raven to show the Children of Israel how the dead should be buried.', why: 'The raven is in the verse before, and it is sent to Cain. The lesson says to be careful with that parallel.' },
        { text: 'Quran 5:32 says that Allah was now decreeing for the first time that wrongly killing one person is like killing all mankind.', why: 'The verse speaks of an earlier decree, made for the Children of Israel. That is why we can ask where it stands.' },
      ],
      [
        { text: 'That sentence is in the Torah, in the story of Cain and Abel, where the rabbis found it.', why: 'It is not in the Torah. If it were, the Quran could simply be recalling God’s earlier word.' },
        { text: 'That sentence goes against the Torah, in the story of Cain and Abel and everywhere else.', why: 'The lesson does not say so. The trouble is that the sentence is missing from the Torah, not that it contradicts it.' },
        { text: 'That sentence is missing from the Torah today, because the rabbis took it out.', why: 'Nothing suggests that. The rabbis kept the saying as their own teaching, and passed it on in the Mishnah.' },
      ],
      [
        { text: 'It comes from a Jewish book that was completed after Islam began, in a passage about Cain and a raven.', why: 'That is the raven story, which cannot be shown to be older than the Quran. This saying is the stronger example.' },
        { text: 'It comes from the Mishnah, which was compiled after the Quran, in a passage where the rabbis discuss Cain and Abel.', why: 'This reverses the order. The Mishnah was compiled about AD 200, four centuries before Muhammad.' },
        { text: 'It comes from the Mishnah, in a passage where the rabbis report a decree that God had given to Israel.', why: 'Then the Quran would only be agreeing with them. The saying is the rabbis’ own argument about Cain and Abel.' },
      ],
      [
        { text: 'So the saying itself is a bad one, and people of faith ought not to repeat it.', why: 'The steps are about where the saying comes from. They say nothing against what it teaches.' },
        { text: 'So Muhammad had a copy of the Mishnah and took the sentence from it.', why: 'Nothing in the steps shows that. Such teachings were passed on by word of mouth, and he did not need a book.' },
        { text: 'So the rabbis must have received a decree of God that the Torah left out.', why: 'The passage in the Mishnah is the rabbis’ own argument. Nothing in the steps makes it a lost decree.' },
      ],
    ],
  },
  {
    topicId: 'islam-hadith-reliability',
    heading: 'How close is each source?',
    steps: [
      'A historian asks how close a source stands to the events that it reports.',
      'Paul’s letters and, on the usual dating, the Gospels were written within the lifetime of eyewitnesses.',
      'The authoritative Sahih collections were compiled roughly 200 to 240 years after Muhammad’s death.',
      'A chain of narrators shows who claimed to pass a report on, not that the report is true.',
      'So, judged by one standard, the New Testament stands closer to its events than the Sahih collections do to theirs.',
    ],
    traps: [
      [
        { text: 'A historian asks how long a source has been honored by the people who believe it.', why: 'Long honor shows what people have believed. It does not bring a source any nearer to the events.' },
        { text: 'A historian trusts a source only if it names each person who passed the report on.', why: 'That makes the chain the only test. A chain of names can be invented as easily as a saying.' },
        { text: 'A historian sets aside any source that was written after the events it reports.', why: 'Then neither the New Testament nor the hadith would count. The question is how long after, not whether.' },
      ],
      [
        { text: 'Our oldest complete copies of the New Testament were made within the lifetime of eyewitnesses.', why: 'Those copies are from the fourth century. The step is about when the books were written, which is a separate question.' },
        { text: 'Paul’s letters and the Gospels were all written by eyewitnesses, soon after the events that they describe.', why: 'Too strong. The gap is decades, and Luke says that he drew on eyewitnesses, not that he was one.' },
        { text: 'Paul’s letters and, on the usual dating, the Gospels were written after the last of the eyewitnesses had died.', why: 'This is the opposite of the step. Paul could point to over 500 witnesses, most of them still living.' },
      ],
      [
        { text: 'No hadith of any kind was written down until roughly 200 to 240 years after Muhammad’s death.', why: 'Some companions kept notes, and earlier collections existed, such as Malik’s Muwatta. The step is about the authoritative ones.' },
        { text: 'The authoritative Sahih collections were compiled while people who had known Muhammad could still be questioned.', why: 'About two centuries had passed. It is Paul who could point to witnesses still living.' },
        { text: 'The authoritative Sahih collections report events that took place roughly 200 to 240 years after Muhammad’s death.', why: 'They report what Muhammad said and did in his lifetime. It is the compiling that came 200 to 240 years after his death.' },
      ],
      [
        { text: 'A chain of narrators shows that a report is true, so long as each name in it is a trusted one.', why: 'A careful forger supplies good names. The method cannot test whether the first link told the truth.' },
        { text: 'A chain of narrators is always an invention, so it tells us nothing about a report.', why: 'Too strong. Checking the chains is a serious effort, and scholars could often compare several for one report.' },
        { text: 'A chain of narrators shows that no one has ever tried to test whether the report is true.', why: 'The opposite is so. Muslim scholars built a whole discipline to sift out forgeries, and they deserve credit for it.' },
      ],
      [
        { text: 'So nothing in the hadith can be trusted, and we know nothing about Muhammad’s life or his teaching.', why: 'The steps do not reach so far. The lesson calls the hadith a mixed source, written late but holding early material.' },
        { text: 'So, judged by one standard, the New Testament and the Sahih collections stand equally close to the events they report.', why: 'The steps show a real difference: decades on one side and about two centuries on the other.' },
        { text: 'So the date of the New Testament is enough by itself to prove that everything in it took place.', why: 'Being close to the events makes a source better evidence. It does not by itself prove every report.' },
      ],
    ],
  },
  {
    topicId: 'islam-outside-writers',
    heading: 'The same rule for Muhammad and Jesus',
    steps: [
      'A Syriac chronicler who wrote about 640 names Muhammad, within about ten years of his death.',
      'The outside writers had no wish to do Islam a favor, and no reason to invent a prophet for the Arabs.',
      'Christians reason in this way from Tacitus and Josephus about Jesus, and honesty asks us to do the same here.',
      'So we should grant that Muhammad lived, and never argue that he is a legend.',
    ],
    traps: [
      [
        { text: 'A Syriac chronicler who wrote about 640 names Muhammad, and confirms that God had spoken to him.', why: 'He records a battle with “the Arabs of Muhammad.” No chronicle could settle whether God spoke to him.' },
        { text: 'No writer outside Islam names Muhammad until after the first full biography of him was written.', why: 'This turns the order around. Outside writers name him generations before the biographies were composed.' },
        { text: 'Every outside writer of the seventh century names Muhammad, and tells his story just as Muslims do.', why: 'The Teaching of Jacob does not give the prophet’s name, and the earliest witnesses do not simply repeat the Muslim account.' },
      ],
      [
        { text: 'The outside writers were mostly hostile to the conquerors, and so nothing they say about Muhammad can be used.', why: 'Bias counts against some of what they say. But when hostile writers agree that he lived and preached, that is strong evidence.' },
        { text: 'The outside writers admired Muhammad, and they wrote to make him better known among Christians.', why: 'Most of them were hostile to the conquerors. That is what gives weight to what they confirm.' },
        { text: 'The outside writers lived close to Muhammad, and they had good information about all that he taught.', why: 'They were far away, and some were badly informed. Their value lies in their date.' },
      ],
      [
        { text: 'Christians reason in this way from Tacitus and Josephus about Jesus, but Muhammad has to be judged by a stricter rule.', why: 'That is two sets of rules. We cannot use the argument for our side and refuse it to the other.' },
        { text: 'Christians use Tacitus and Josephus to prove that Jesus rose, so these writers would prove that God sent Muhammad.', why: 'Tacitus confirms the execution, not the resurrection. In the same way, these writers confirm a life and not a calling.' },
        { text: 'Christians have better evidence here, because outside writers name Jesus sooner after his death than they name Muhammad after his.', why: 'It is the other way round. Muhammad is named by an outside writer sooner than any writer outside the church names Jesus.' },
      ],
      [
        { text: 'So we should grant that Muhammad lived, and with it that God sent him as a prophet.', why: 'The outside writers confirm that he lived and preached. They cannot tell us whether God sent him.' },
        { text: 'So we should leave it open whether Muhammad lived or was invented by the Arabs later.', why: 'Too weak for these steps. Very few historians, of any faith or none, hold that he never lived.' },
        { text: 'So we should grant that Muhammad lived, and that the later biographies are right in every detail.', why: 'The steps support the outline of his life. The detail was written down generations later, and it has to be argued for.' },
      ],
    ],
  },
  {
    topicId: 'islam-archaeology',
    heading: 'Abraham and the sanctuary at Mecca',
    steps: [
      'The claim that Abraham built the sanctuary at Mecca is found in no writing older than the Quran.',
      'Genesis, older by a thousand years or more, follows Abraham’s journeys in detail and never brings him to Mecca.',
      'When a much later source contradicts a much earlier one, a historian goes with the earlier unless there is a reason not to.',
      'There is no trace of an older Genesis that said otherwise: the Greek translation and the Samaritans’ copy tell the same story.',
      'So Abraham’s link with Mecca is not a fact of history. It rests on the word of the Quran.',
    ],
    traps: [
      [
        { text: 'The claim that Abraham built the sanctuary at Mecca has been disproved by digging there.', why: 'Almost nothing has been excavated at Mecca. Archaeology can say nothing for or against the claim until someone digs.' },
        { text: 'The claim that the Arabs are Abraham’s children through Ishmael is found in no writing older than the Quran.', why: 'That idea is older. Josephus has it in the first century. The step is about Abraham building at Mecca.' },
        { text: 'The claim that Abraham built the sanctuary at Mecca was known to writers outside Arabia long before the Quran.', why: 'No Greek, Roman or Syriac writer before the conquests clearly mentions Mecca at all.' },
      ],
      [
        { text: 'Genesis, older by a thousand years or more, says in plain words that Abraham never went to Mecca or to Arabia.', why: 'Genesis does not deny it in words. It follows his journeys closely, and Mecca is not among them.' },
        { text: 'Genesis, older by a thousand years or more, tells us nothing about where Abraham went or where Ishmael lived.', why: 'It tells a great deal: Canaan, the Negev and Egypt for Abraham, and the wilderness of Paran for Ishmael.' },
        { text: 'Genesis, written at about the same time as the Quran, follows Abraham’s journeys and never brings him to Mecca.', why: 'Genesis is older by a thousand years or more. Without that, the next step would have nothing to work on.' },
      ],
      [
        { text: 'When a much later source contradicts a much earlier one, a historian goes with the later, since it can correct old mistakes.', why: 'Coming later is not a reason to be believed. The one who prefers the later source has to give a reason.' },
        { text: 'When a much later source contradicts a much earlier one, the earlier must be right, whatever reasons there are against it.', why: 'Too strong. The lesson leaves room for a historian who has a reason to depart from the earlier source.' },
        { text: 'When two old sources contradict each other, a historian has no way to choose between them.', why: 'Dates give a way to begin. The source that stands nearer is preferred unless there is a reason not to.' },
      ],
      [
        { text: 'There is no copy of Genesis that is older than the Quran, so no one can tell what the book used to say about Abraham.', why: 'The Greek translation was made more than two centuries before Christ, and it tells the story the same way.' },
        { text: 'There are traces of an older Genesis, from which the Jews had not yet cut Ishmael and Mecca out of the story.', why: 'That is the charge, but no trace of such a version exists. And before Muhammad there was no motive for the change.' },
        { text: 'The Greek translation and the Samaritans’ copy of Genesis disagree about whether Abraham ever went to Mecca.', why: 'They tell the story the same way. That agreement is why the charge of a changed text fails.' },
      ],
      [
        { text: 'So Mecca did not exist in the time of Muhammad, and Islam must have begun in some other place.', why: 'The steps are about Abraham. The Quran names Mecca, the Quran is early, and the lesson says not to argue this.' },
        { text: 'So the story of Abraham is a legend, both in the Quran and in the book of Genesis.', why: 'The steps rely on Genesis as the earlier record. They question only the link with Mecca.' },
        { text: 'So Abraham’s link with Mecca is as well attested as his journeys through Canaan and Egypt.', why: 'The steps show the reverse. The journeys are in the much earlier record, and the link with Mecca is not.' },
      ],
    ],
  },
  {
    topicId: 'islam-archaeology',
    heading: 'How Muhammad could know the stories',
    steps: [
      'A common argument says that an unlettered man in a pagan town could only have learned the prophets’ stories from God.',
      'Inscriptions show that Jews and Christians had been in Arabia for centuries before Muhammad.',
      'The Quran itself expects its hearers to know who Abraham, Moses, Mary and Jesus are without being told.',
      'So these stories were being told around Muhammad, and his knowing them needs no miracle to explain it.',
    ],
    traps: [
      [
        { text: 'A common argument says that an unlettered man in a pagan town would have heard the prophets’ stories from his neighbors.', why: 'That is close to the answer the lesson gives. The argument being answered says that there was no such way to learn them.' },
        { text: 'A common argument says that an unlettered man in a pagan town could not have known the prophets’ stories at all.', why: 'The argument grants that he knew them. Its question is where the knowledge came from.' },
        { text: 'A common argument says that Muhammad had read the prophets’ stories in Jewish and Christian books.', why: 'The argument depends on his not being able to read. That is why it says the stories must have come from God.' },
      ],
      [
        { text: 'Inscriptions show that all of Arabia had become Jewish or Christian before Muhammad.', why: 'Too strong. The inscriptions tell a mixed story, and the Quran’s opponents still had their lesser gods.' },
        { text: 'Inscriptions dug up at Mecca show that Jews and Christians were teaching there before Muhammad.', why: 'Almost nothing has been excavated at Mecca. The inscriptions come from Yemen, Syria and other parts of Arabia.' },
        { text: 'Inscriptions show that Arabia knew nothing but idols until the time of Muhammad.', why: 'That is the popular picture, and the inscriptions go against it. In Yemen those to the old gods stop about AD 380.' },
      ],
      [
        { text: 'The Quran itself has to explain to its hearers who Abraham, Moses, Mary and Jesus are, since the names are new to them.', why: 'It is the other way round. The Quran uses the names without introducing them.' },
        { text: 'The Quran itself tells the stories of Abraham, Moses, Mary and Jesus just as the Bible tells them.', why: 'Where it differs from the Bible, it very often agrees with later legend. The step is about what the hearers already knew.' },
        { text: 'The Quran itself says that its hearers had all read about Abraham, Moses, Mary and Jesus in the Bible.', why: 'It says nothing of the kind. Hearers could know the names from stories that they had been told.' },
      ],
      [
        { text: 'So these stories were being told around Muhammad, and that shows that none of them is true.', why: 'Where he heard a story does not decide whether it is true. The steps are only about how he could have known it.' },
        { text: 'So it has been shown which Jews and Christians told Muhammad each of the stories in the Quran.', why: 'The steps show that the stories were near at hand. They do not show who told them to him.' },
        { text: 'So these stories were being told around Muhammad, and only a miracle can explain how he knew them.', why: 'The second half contradicts the first. If the stories were being told around him, he could have heard them.' },
      ],
    ],
  },
  {
    topicId: 'islam-night-journey',
    heading: 'A sign that rests on trust',
    steps: [
      'No one went with Muhammad on the Night Journey, and no one saw him go.',
      'The report that he described Jerusalem correctly shows that he knew what it looked like, not how he knew.',
      'That leaves one reason to believe in the journey: Muhammad said that it happened.',
      'What we accept only on someone’s word cannot also be our reason for trusting that word.',
      'So the Night Journey cannot serve as evidence that Muhammad was a prophet.',
    ],
    traps: [
      [
        { text: 'No one in Mecca believed Muhammad when he told them about the Night Journey.', why: 'Abu Bakr believed at once. The step is about who saw the journey, not about who believed it.' },
        { text: 'No one can be taken up to heaven, whether for a single night or for good.', why: 'Christians believe that Elijah was taken up and that Jesus ascended. The question is evidence, not what God can do.' },
        { text: 'No one but Abu Bakr went with Muhammad on the Night Journey and saw what he saw.', why: 'Abu Bakr believed the report when he heard it. He was not there, and neither was anyone else.' },
      ],
      [
        { text: 'The report that he described Jerusalem correctly shows that he must have been carried there on that night.', why: 'A correct description shows what he knew, not how he came to know it. Some of his questioners had been there themselves.' },
        { text: 'The report says that he described Jerusalem wrongly, and that his questioners caught him out.', why: 'It says the opposite. One report has the questioners admit that he described the place correctly.' },
        { text: 'The report that he described Jerusalem correctly was written down that same week by the men who questioned him.', why: 'It comes to us through the Muslim tradition, written down generations later.' },
      ],
      [
        { text: 'That leaves one reason to believe in the journey: the Quran describes it from beginning to end.', why: 'The Quran gives it one verse, which does not name Jerusalem or mention an ascent.' },
        { text: 'That leaves one reason to believe in the journey: the people of Mecca agreed that it happened.', why: 'By the hadith’s own account the people of Mecca did not believe him.' },
        { text: 'That leaves only one possibility: Muhammad knew that the journey had not happened.', why: 'Nothing here shows that. The lesson does not doubt that he reported it sincerely.' },
      ],
      [
        { text: 'What we accept only on someone’s word is bound to be false, however honest that person may be.', why: 'Too strong. It may be true. The point is only that it cannot serve as proof of the one who said it.' },
        { text: 'What we accept only on someone’s word gives us a further reason for trusting that word.', why: 'That is reasoning in a circle. The trust came first, so it cannot be the result.' },
        { text: 'What we accept only on someone’s word cannot mean very much to the people who accept it.', why: 'The Night Journey is precious to Muslims. How much it means to them is a different question from what it can prove.' },
      ],
      [
        { text: 'So the Night Journey did not happen, and Muhammad cannot have been sincere about it.', why: 'The steps do not reach so far. They show what the journey cannot prove, not what took place.' },
        { text: 'So the Night Journey is good evidence that Muhammad was a prophet, for all who already trust him.', why: 'Those who already trust him accept the journey because they trust him. It gives them no new evidence.' },
        { text: 'So no miracle in any religion can serve as evidence, whoever may have seen it.', why: 'The trouble here is that no one saw it. The apostles watched as Jesus was taken up.' },
      ],
    ],
  },
  {
    topicId: 'islam-night-journey',
    heading: 'Testing the message about Jesus',
    steps: [
      'Scripture says to test a prophet by whether his message agrees with what God has already revealed, even if he brings signs.',
      'The Night Journey makes Jesus one prophet among several, whom Muhammad meets in the second heaven and then passes above.',
      'The New Testament, written in the first century, says that Jesus “sat down at the right hand of the Majesty on high” (Hebrews 1:3).',
      'So, by the Bible’s own test, a Christian cannot receive the message of the Night Journey.',
    ],
    traps: [
      [
        { text: 'Scripture says to accept a prophet whenever he brings a sign, and to weigh his message only when he has no sign to show for it.', why: 'Deuteronomy 13:1-3 teaches the opposite. Even with signs, the message must agree with what God has already revealed.' },
        { text: 'Scripture says to refuse any prophet who tells of a vision that no one else saw, whatever his message may be.', why: 'Isaiah, Ezekiel and John had such visions, and Christians accept them. The test is the message.' },
        { text: 'Scripture says to test a prophet by how many people believe him, and by how faithfully they keep his commands.', why: 'Numbers and devotion do not decide it. The test is whether the message agrees with what God has already revealed.' },
      ],
      [
        { text: 'The Night Journey speaks of Jesus with contempt, as a prophet whose work had failed and had to be replaced.', why: 'It honors him as a prophet who greets Muhammad. The difficulty is that it makes him one among several.' },
        { text: 'The Night Journey places Jesus above all of the other prophets whom Muhammad meets, in the highest heaven beside God’s throne.', why: 'It places him in the second heaven, below Joseph, Aaron, Moses and Abraham.' },
        { text: 'The Night Journey leaves Jesus out of the story, and speaks only of the prophets who had lived before him.', why: 'The hadith places him in the second heaven with John. If he were left out, there would be nothing to compare.' },
      ],
      [
        { text: 'The New Testament, written in the first century, gives no answer to the question of where Jesus is now.', why: 'It answers plainly. He sat down at God’s right hand (Hebrews 1:3), and Stephen saw him there (Acts 7:56).' },
        { text: 'The New Testament, written in the first century, says that Jesus went up through the heavens as one prophet among many others.', why: 'That is how the Night Journey pictures him. The New Testament puts him at God’s right hand.' },
        { text: 'The New Testament, written some six hundred years after Jesus, says that he “sat down at the right hand of the Majesty on high” (Hebrews 1:3).', why: 'That is the distance of the Night Journey. The New Testament comes from the first century, from the apostles and those who learned from them.' },
      ],
      [
        { text: 'So a Christian may accept the Night Journey as a true vision, since it only adds to what the Bible says.', why: 'It does not only add. It makes Jesus one prophet among several, and the New Testament puts him at God’s right hand.' },
        { text: 'So a Christian should say that God could never take a man up to heaven and then bring him back.', why: 'The question is never whether God could do such a thing. The steps test the message, not God’s power.' },
        { text: 'So a Christian can prove, even to those who do not accept the Bible, that Muhammad made the story up.', why: 'The test is the Bible’s own, and it weighs the message. It does not show how the story arose.' },
      ],
    ],
  },
  {
    topicId: 'islam-farthest-mosque',
    heading: 'Forty years between two sanctuaries',
    steps: [
      'A hadith in the two most trusted collections says that al-Aqsa was set up forty years after the Sacred Mosque at Mecca.',
      'The Quran says that Abraham and Ishmael raised the house at Mecca (Quran 2:127). Solomon built the temple in Jerusalem.',
      'Abraham and Solomon lived roughly a thousand years apart.',
      'Muslim scholars answer that earlier foundations are meant, but nothing in the Quran or the Bible says that Adam or Jacob laid them at Jerusalem.',
      'So the plain sense of the hadith does not fit the history, unless other reports are brought in to help it.',
    ],
    traps: [
      [
        { text: 'The Quran says that al-Aqsa was set up as a place of worship forty years after the Sacred Mosque at Mecca.', why: 'The figure of forty years is not in the Quran. It comes from a hadith, in al-Bukhari and in Muslim.' },
        { text: 'A hadith that the two most trusted collections leave out says that al-Aqsa was set up forty years after the Sacred Mosque.', why: 'It is in both of them, Sahih al-Bukhari and Sahih Muslim. That is why it cannot simply be set aside.' },
        { text: 'A hadith in the two most trusted collections says that al-Aqsa was the first mosque on earth, set up before the one at Mecca.', why: 'It gives the opposite order. The Sacred Mosque comes first, and al-Aqsa second.' },
      ],
      [
        { text: 'The Quran says that Adam raised the house at Mecca (Quran 2:127), and that Solomon only rebuilt the temple in Jerusalem.', why: 'The verse names Abraham and Ishmael. Adam comes in with a later explanation of the hadith.' },
        { text: 'The Quran says that Abraham and Ishmael raised both the house at Mecca and the temple in Jerusalem (Quran 2:127).', why: 'The verse is about the house at Mecca. The Bible and a hadith both say that Solomon built the temple.' },
        { text: 'The Quran says that Solomon built the temple in Jerusalem, but the Bible says that another king built it (1 Kings 6:1).', why: 'It is the Bible that names Solomon as the builder, and a hadith says the same. No one disputes that part here.' },
      ],
      [
        { text: 'Abraham and Solomon lived roughly forty years apart, as the hadith says.', why: 'The hadith does not name either man. Between them lie roughly a thousand years, and that is the difficulty.' },
        { text: 'Abraham and Jacob, his grandson, lived close enough together for forty years to fit.', why: 'That belongs to one of the answers. This step is about the two builders just named, Abraham and Solomon.' },
        { text: 'No one can say how far apart Abraham and Solomon lived, or which of them came first.', why: 'The lesson gives the distance: roughly a thousand years, with Abraham first. Without it there would be no difficulty.' },
      ],
      [
        { text: 'Muslim scholars answer that earlier foundations are meant, and the Bible agrees, because Jacob founded a house of God at Jerusalem.', why: 'Genesis has Jacob set up a stone pillar at Bethel, about ten miles to the north. Bethel is not Jerusalem.' },
        { text: 'Muslim scholars have never noticed the difficulty, and no one has offered a way for the forty years and the two builders to fit together.', why: 'They saw it long ago. Ibn al-Jawzi and Ibn Hajar both gave an answer, and we should state it fairly.' },
        { text: 'Muslim scholars answer that earlier foundations are meant, but that is impossible, because the Arabic verb in the hadith can only mean finished buildings.', why: 'The lesson grants that the answer is possible. The Arabic verb means “set up,” which leaves room for it.' },
      ],
      [
        { text: 'So nothing in the two most trusted collections can be believed, whatever other reports may say.', why: 'The steps are about one report. They raise a fair question about others, but they do not settle it.' },
        { text: 'So the plain sense of the hadith fits the history well, since both of the sanctuaries are very old.', why: 'Being old is not enough. Forty years and roughly a thousand years are not the same.' },
        { text: 'So the Quran is wrong about who raised the house at Mecca, and the hadith gives us the true history of both places.', why: 'The steps show no such thing. The difficulty lies in the hadith’s forty years, read beside the Quran and the Bible.' },
      ],
    ],
  },
  {
    topicId: 'islam-farthest-mosque',
    heading: 'Where God meets us',
    steps: [
      'The temple was the place where God met his people and where sacrifice was offered for sin.',
      'Jesus said, “Destroy this temple, and in three days I will raise it up again,” and he was speaking of his own body (John 2:19-21).',
      'So he claimed to be that meeting place and that sacrifice in his own person.',
      'For Christians the sacrifice has been offered once for all, and in his Son God has come to live among us.',
      'So Christians do not travel to a holy place to come near to God. He has come near to us in his Son.',
    ],
    traps: [
      [
        { text: 'The temple was a mistake from the beginning, since God never asked his people to worship him at one place.', why: 'God did command it for a time. Israel had to bring its sacrifices to one place.' },
        { text: 'The temple was only a place to gather and pray, and no sacrifice for sin was needed there.', why: 'It was the place of sacrifice. If that is left out, the later steps have nothing to fulfill.' },
        { text: 'The temple was the place where Christians came to offer sacrifice until the Romans destroyed it.', why: 'For Christians the temple had done its work. The step is about what it was for among God’s people Israel.' },
      ],
      [
        { text: 'Jesus said, “Destroy this temple, and in three days I will raise it up again,” and he meant that the building would stand again (John 2:19-21).', why: 'John explains the words. Jesus was speaking about the temple of his body, not the building.' },
        { text: 'Jesus said of the temple, “not one stone here will be left on another” (Matthew 24:2), and he showed no respect for it.', why: 'He foretold its ruin, which is not contempt. And this says nothing yet of his own body, which the next step needs.' },
        { text: 'Jesus said that the temple stood for his body, but only his followers thought that he would be raised (John 2:19-21).', why: 'The promise is in his own words: he would raise it up again in three days.' },
      ],
      [
        { text: 'So he claimed to be a prophet who would clear the temple and bring back its worship.', why: 'Too small. He spoke of himself as what the temple was for, not as someone who would repair it.' },
        { text: 'So he claimed that God would no longer meet his people, now that the temple was to fall.', why: 'The reverse is meant. God would meet his people in Jesus himself.' },
        { text: 'So he claimed that his followers should build a better temple in the same place.', why: 'He was speaking of his body. To rebuild the temple would have been to say that his work was not finished.' },
      ],
      [
        { text: 'For Christians the sacrifice has to be offered again in every generation, wherever God’s people come together.', why: 'The lesson says once for all. If it had to be repeated, a place for it would still be needed.' },
        { text: 'For Christians the sacrifice was a sign only, and God is still as far away as he was before.', why: 'This gives away the point. God has come near, to live among us in his Son.' },
        { text: 'For Christians the sacrifice was offered for Israel alone, and other peoples still need a holy place of their own.', why: 'Jesus told a Samaritan woman that neither her mountain nor Jerusalem would be the place of worship.' },
      ],
      [
        { text: 'So Christians still need to face Jerusalem when they pray, because that is where Jesus was raised from the dead.', why: 'The steps lead away from any one place. The meeting place is Jesus himself, not the city.' },
        { text: 'So Christians have no need to come near to God, now that the temple has been destroyed.', why: 'Coming near to God is the whole point. What has changed is where we meet him.' },
        { text: 'So Christians have nothing to say to people who honor a holy place, and ought to avoid the subject.', why: 'The lesson says to speak of it, gently. A friend who honors a place can hear about the person who called himself the temple.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-in-bible',
    heading: 'Who is the Advocate?',
    steps: [
      'Jesus says that the world cannot see the Advocate, and that he will live in the disciples (John 14:17).',
      'Jesus names the Advocate himself: he is the Holy Spirit, whom the Father will send (John 14:26).',
      'After he rose, Jesus told the same disciples to wait in Jerusalem, for the gift would come in a few days (Acts 1:4-5).',
      'Muhammad was seen by the world, and he was born about 500 years after those disciples died.',
      'So the Advocate is not Muhammad. He is the Holy Spirit, who came to the disciples at Pentecost.',
    ],
    traps: [
      [
        { text: 'Jesus says that the Advocate will speak only what he hears, and so he must be a human prophet (John 16:13).', why: 'The second half does not follow. The Holy Spirit speaks too, and this Advocate will be in the disciples, as no man could be.' },
        { text: 'Jesus says that the Advocate will come to people of a later age, and not to the disciples (John 14:17).', why: 'He says that the Advocate will be “in you,” and he is speaking to the men at the table.' },
        { text: 'Jesus says that the Advocate will be seen and known by the whole world (John 14:17).', why: 'This is the opposite of the verse. The world neither sees him nor knows him.' },
      ],
      [
        { text: 'Jesus calls the Advocate by a Greek word that means “praised one,” though our Bibles hide it (John 14:26).', why: 'No known Greek manuscript of John has that word. They read parakletos, helper or advocate.' },
        { text: 'Jesus never says who the Advocate is, and leaves it to later readers to work out.', why: 'He says it plainly: “the Advocate, the Holy Spirit” (John 14:26).' },
        { text: 'Jesus says that the Advocate is a title for himself, when he comes again to his disciples (John 14:26).', why: 'He speaks of “another Advocate” (John 14:16), whom the Father will send. That is not Jesus himself.' },
      ],
      [
        { text: 'After he rose, Jesus told the same disciples to wait for the gift, but he gave them no idea of when it would come (Acts 1:4-5).', why: 'He did give the time. The gift would come in a few days, and it came about ten days later.' },
        { text: 'After he rose, Jesus told the same disciples to leave Jerusalem and look for the gift in other lands (Acts 1:4-5).', why: 'He told them not to leave Jerusalem but to wait there. The promise has a place as well as a time.' },
        { text: 'After he rose, Jesus told the same disciples that the gift was meant for others and not for them (Acts 1:4-5).', why: 'He told these same men that they would be baptized with the Holy Spirit.' },
      ],
      [
        { text: 'Muhammad lived after Jesus, and no prophecy can be about someone who comes centuries later.', why: 'A prophecy can look far ahead. The trouble is that this one was due in a few days, to the same disciples.' },
        { text: 'Muhammad was seen by the world, and for that reason he cannot have been sincere.', why: 'Being seen has nothing to do with being sincere. It matters because the world cannot see the Advocate.' },
        { text: 'Muhammad was seen by the world, but some of the disciples were still alive when he was born.', why: 'They had died about 500 years before. That gap is a main part of the argument.' },
      ],
      [
        { text: 'So the Advocate is not Muhammad, and we have no way to tell whom Jesus meant.', why: 'Too weak. The second step has already said who he is: Jesus names him as the Holy Spirit.' },
        { text: 'So the Advocate is the Holy Spirit for the disciples, and Muhammad for a later age.', why: 'The steps leave no room for a second one. The world cannot see the Advocate, and he lives in the disciples.' },
        { text: 'So the Advocate is not Muhammad, and that is enough to show that nothing he taught was true.', why: 'The steps are about one passage in John. They do not weigh everything that Muhammad taught.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-in-bible',
    heading: 'Whose brothers?',
    steps: [
      'The prophet like Moses is to come from among Israel’s brothers, and the Hebrew also says “from your midst” (Deuteronomy 18:15).',
      'In the same book Israel’s king must come from among their brothers, and must not be a foreigner (Deuteronomy 17:15).',
      'Deuteronomy does call Edom a brother, but it says so when it means Edom, and it never calls the Ishmaelites Israel’s brothers.',
      'So the promise is of a prophet raised up within Israel, and not of one from the line of Ishmael.',
    ],
    traps: [
      [
        { text: 'The prophet like Moses is to be a man who marries, gives laws, leads an army and dies a natural death (Deuteronomy 18:15).', why: 'The passage does not define the likeness that way. Marriage and a natural death would fit countless people.' },
        { text: 'The prophet like Moses is to come from the cousins of Israel, and the Hebrew makes this plainer still (Deuteronomy 18:15).', why: 'The Hebrew has “from your midst, from your brothers.” That points inside Israel, not to its cousins.' },
        { text: 'The prophet like Moses is to be the last of all the prophets, wherever he may come from (Deuteronomy 18:15).', why: 'The promise does not say that he will be the last. It does say where he comes from.' },
      ],
      [
        { text: 'In the same book Israel’s king may come from any people that is descended from Abraham (Deuteronomy 17:15).', why: 'He must be one of their brothers and not a foreigner. Israel never took that to allow an Ishmaelite king.' },
        { text: 'In the same book the LORD forbids Israel to have a king, because kings belong to foreigners (Deuteronomy 17:15).', why: 'The verse allows a king and says where he must come from. That is what shows the meaning of “brothers.”' },
        { text: 'In the same book Israel’s king has to be a prophet like Moses, raised up from among their brothers (Deuteronomy 17:15).', why: 'The king and the prophet are two different promises. What they share is the word “brothers,” and that is the point.' },
      ],
      [
        { text: 'Deuteronomy never uses the word “brother” for anyone outside Israel, and Genesis never uses it of Ishmael and Isaac’s family.', why: 'Both halves are wrong. Deuteronomy calls Edom a brother, and Genesis speaks of Isaac’s family as Ishmael’s “brothers.” Grant both.' },
        { text: 'Deuteronomy calls Edom a brother, and so wherever it says “brothers” it must have the Ishmaelites in mind as well.', why: 'That does not follow. Where the book means Edom it says so, and it never uses the word for the Ishmaelites.' },
        { text: 'Deuteronomy calls both the Edomites and the Ishmaelites Israel’s brothers, but it does not promise a prophet from either of them.', why: 'It never calls the Ishmaelites Israel’s brothers. If it did, the argument would be much weaker.' },
      ],
      [
        { text: 'So the promise is of a prophet from Edom, the one other people that Deuteronomy calls a brother.', why: 'Where the book means Edom it says so. Here the word is used as it is of Israel’s king.' },
        { text: 'So the promise was given up when Moses died, because no prophet like him ever came.', why: 'That is not what the steps show. The verse about no prophet since Moses only tells how things stood when it was written.' },
        { text: 'So the promise by itself is enough to prove that Jesus is the Son of God.', why: 'The steps reach a prophet from within Israel. Who that prophet is, and what more he is, has to be shown from elsewhere.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-challenge',
    heading: 'A test that cannot fail',
    steps: [
      'The Quran’s challenge to produce a surah like it comes with no test of likeness that both sides accept.',
      'The judge of every attempt to match the Quran is a believing Muslim, who already holds that it cannot be matched.',
      'When no attempt could ever be judged a success, the test cannot fail, and a test that cannot fail is not a test.',
      'So the fact that no attempt has been accepted does not show that the Quran came from God.',
    ],
    traps: [
      [
        { text: 'The Quran’s challenge to produce a surah like it comes with a clear test: the attempt must match the rhyme and the length of a surah.', why: 'The lesson asks whether rhyme, length or rhetoric is meant, and finds no agreed answer. With a clear test the argument could not begin.' },
        { text: 'The Quran’s challenge to produce a surah like it has been ignored by Muslim scholars, who never tried to say what it means.', why: 'Scholars such as al-Jurjani did try to say what makes the style matchless. The trouble is that both sides do not accept one test.' },
        { text: 'The challenge can be judged only by people who know Arabic, so nobody else may ask about the Quran.', why: 'Knowing Arabic would not supply an agreed test. And what the Quran says about Jesus can be tested by anyone.' },
      ],
      [
        { text: 'The judge of every attempt to match the Quran is an expert in Arabic, who weighs each one with no fixed opinion beforehand.', why: 'A judge with an open mind would remove the problem. The lesson says the judge already holds that no attempt can succeed.' },
        { text: 'The judge of every attempt to match the Quran is a believing Muslim, who knows that some have succeeded and will not say so.', why: 'This accuses people of lying. The lesson says only that the judge already believes the Quran cannot be matched.' },
        { text: 'There has never been an attempt to match the Quran that needed a judge, because everyone agrees that it cannot be done.', why: 'The lesson speaks of attempts from Musaylima’s day to ours. The point is who judges them, and what the judge already believes.' },
      ],
      [
        { text: 'When no attempt has ever been judged a success, the test has been passed, and a test always passed is the best proof there is.', why: 'This mistakes an unbroken record for proof. If the judge would never accept any attempt, the record was certain from the start.' },
        { text: 'When a test is as hard as this one, it is unfair to those who take it, and an unfair test is not a test.', why: 'The trouble is not that the test is hard. It is that, with this judge, no attempt could ever count as passing.' },
        { text: 'When one reader judges that an attempt has succeeded, the test has been failed, and the Quran is shown to be a human book.', why: 'One reader’s verdict would settle nothing either, and for the same reason: there is no test that both sides accept.' },
      ],
      [
        { text: 'So the fact that no attempt has been accepted shows that the Quran did not come from God.', why: 'Too strong. A test that proves nothing for the Quran proves nothing against it either. Its claims have to be weighed another way.' },
        { text: 'So the Quran’s Arabic is no better than that of other books, whatever its hearers have felt.', why: 'The premises are about the test, not the beauty of the words. The lesson accepts that the Quran moved people and still does.' },
        { text: 'So the challenge will not show that the Quran came from God until more attempts have been made.', why: 'More attempts would not help, since the judge already believes that none of them can succeed.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-challenge',
    heading: 'The Romans’ victory foretold',
    steps: [
      'Quran 30:2-4 says that the defeated Romans (the Byzantines) will be victorious within a span usually explained as three to nine years.',
      'The Byzantines and Persians had been at war for generations, swinging back and forth, so a recovery was a reasonable guess.',
      'A prophecy that requires God is specific and unlikely, not a general forecast with a loose range of years.',
      'So the Byzantines’ later victory over Persia does not show that the Quran’s words came from God.',
    ],
    traps: [
      [
        { text: 'Quran 30:2-4 names the year in which the defeated Romans (the Byzantines) will be victorious, and the battle where it will happen.', why: 'The passage names neither. It gives a range of years, and that wide range is part of what the argument weighs.' },
        { text: 'Quran 30:2-4 says only that the Romans (the Byzantines) have been defeated, and gives no hint of what will happen to them next.', why: 'The passage does say that they will be victorious, and gives a span of years. That forecast is what has to be weighed.' },
        { text: 'Quran 30:2-4 came down after the Romans (the Byzantines) had already won, so there is no prediction in it to discuss.', why: 'One report points that way, but the lesson will not lean on it. It grants the usual dating and weighs the prediction.' },
      ],
      [
        { text: 'The Byzantines had been crushed and Persia had taken Jerusalem, so no one could have guessed that they would ever recover.', why: 'This is the reply that the lesson answers. In a war that had swung back and forth for generations, a recovery could be guessed.' },
        { text: 'The Byzantines had won every earlier war with Persia, so everyone who heard the verses knew for certain that they would recover.', why: 'Overstated. Each side had won and lost, so a recovery was a reasonable guess and not a certainty.' },
        { text: 'The Byzantines and Persians had been at peace for generations, so any prediction of a victory was bound to be a surprise.', why: 'The lesson says the opposite: two powers had been trading victories for centuries. That is why a recovery could be guessed.' },
      ],
      [
        { text: 'A prophecy that requires God is one that comes true, however general it is and however wide its range of years.', why: 'Then any likely guess that came true would count. The lesson asks for something specific and unlikely.' },
        { text: 'A prophecy that requires God gives the exact day and hour, and anything less exact than that is only a guess.', why: 'Too strict. The lesson asks for specific, unlikely details, such as the town where the Messiah would be born, not a day and hour.' },
        { text: 'A prophecy that requires God is one that leads many of those who hear it to believe.', why: 'Belief is not the test. The lesson grants a report that many became Muslims then, and still calls the prediction general.' },
      ],
      [
        { text: 'So the Byzantines’ later victory over Persia shows that Muhammad made up the words to deceive people.', why: 'The premises weigh a forecast, not a motive. The lesson says plainly that it does not accuse him of a calculated fraud.' },
        { text: 'So the Byzantines’ later victory over Persia fulfilled the words, and that alone shows that they came from God.', why: 'This passes over the third step. A general forecast can come true without coming from God.' },
        { text: 'So the Byzantines never won a victory over Persia that could be compared with the Quran’s words.', why: 'They did win, and in one report the seventh year fits the range. The argument is that so loose a forecast needs no miracle.' },
      ],
    ],
  },
  {
    topicId: 'islam-scientific-miracles',
    heading: 'Prediction or hindsight?',
    steps: [
      'The claim is that the Quran contains scientific facts unknown in the seventh century, such as the Big Bang and an expanding universe.',
      'The classical commentators did not find modern science in these verses. It was seen there only after the discoveries were made.',
      'A prediction that is recognized only after the discovery is not a prediction.',
      'So these verses do not show that the Quran carried scientific knowledge ahead of its time.',
    ],
    traps: [
      [
        { text: 'The claim is that the Quran invites people to look at the heavens and see God’s glory there, as the Bible does (Psalm 19:1).', why: 'That is a different and much smaller claim. The argument being answered says the Quran holds facts no one could then have known.' },
        { text: 'All Muslims claim that the Quran contains scientific facts unknown in the seventh century, such as the Big Bang and an expanding universe.', why: 'Not all do. Mahmud Shaltut and Sayyid Qutb rejected the method outright, so the step may not speak for all Muslims.' },
        { text: 'The claim is that the Quran speaks about nature in the everyday language of the seventh century, as people still say that the sun rises.', why: 'That is what the lesson itself would gladly accept. The claim under test is that the words hold advanced science.' },
      ],
      [
        { text: 'The classical commentators did find modern science in these verses, but scientists have not given them the credit for it.', why: 'This is the opposite of the step. If they had found it there, the verses could be called predictions.' },
        { text: 'The classical commentators did not write about these verses at all, so we cannot know how they were read before modern science.', why: 'They did write about them. The Jalalayn commentary and Ibn Kathir both explain Quran 51:47, and neither sees a growing universe.' },
        { text: 'The classical commentators did not know Arabic as well as modern scholars do, so their reading of the verses can be set aside.', why: 'The lesson says nothing of the kind, and it relies on them. The question is whether anyone saw these facts before the discovery.' },
      ],
      [
        { text: 'A prediction that is recognized only after the discovery is still a prediction, since the words were there all along.', why: 'Then almost any old text could be read to match a new finding. The lesson asks whether the meaning was seen beforehand.' },
        { text: 'A prediction that turns out to be true is no proof of anything, whenever it was made and recognized.', why: 'Too strong. A meaning seen clearly before the discovery would count for something. The trouble is that this one was not.' },
        { text: 'A prediction is not a prediction unless the one who spoke it understood all the science behind it.', why: 'The step is not about what the speaker understood. It is about whether readers saw the meaning before the discovery.' },
      ],
      [
        { text: 'So these verses show that nothing in the Quran can be true.', why: 'Far too much. The premises take away one proof for the Quran. They do not test everything that it says.' },
        { text: 'So these verses did foretell modern science, though no one noticed it at the time.', why: 'The third step rules this out: a meaning recognized only after the discovery is not a prediction.' },
        { text: 'So it is the Bible, and not the Quran, that carried scientific knowledge ahead of its time.', why: 'The premises say nothing about the Bible, and Christians do not claim that the Bible proves itself by hidden science.' },
      ],
    ],
  },
  {
    topicId: 'islam-scientific-miracles',
    heading: 'Embryology before the Quran',
    steps: [
      'Quran 23:14 has the unborn child become a drop, a clot, a lump and bones, and then has the bones clothed with flesh.',
      'The Greek physician Galen had described a sequence close to this one more than four centuries before the Quran.',
      'The Quran and Galen make the same mistake. Bones are not formed first and clothed with flesh afterward, for muscle and skeleton develop together.',
      'So the verse reflects ideas common in ancient medicine, not a knowledge of embryology ahead of its time.',
    ],
    traps: [
      [
        { text: 'Quran 23:14 has the unborn child become a drop, a clot and a lump, and then has bone and flesh form at the same time.', why: 'That is closer to what happens, but it is not what the verse says. There the bones come first and are then clothed with flesh.' },
        { text: 'Quran 23:14 gives the stages of the unborn child just as a modern textbook of embryology gives them, only in fewer words.', why: 'This assumes the match that the argument is testing. The verse puts bones before flesh, and embryology does not.' },
        { text: 'Quran 23:14 is too poetic for anyone to say what order of stages it has in mind for the unborn child.', why: 'The verse gives a plain order, each stage made from the one before. That order is what can be compared and tested.' },
      ],
      [
        { text: 'Muhammad must have read the Greek physician Galen, whose book On Semen was written more than four centuries before.', why: 'The lesson says he did not need to read it. The point is that such ideas were known, not how they reached him.' },
        { text: 'The Greek physician Galen had described the growth of the unborn child just as modern embryologists describe it.', why: 'Galen too was wrong about the bones. What matters is that his account is earlier and is close to the Quran’s.' },
        { text: 'No one before the Quran had tried to describe the growth of the unborn child, not even the Greek physicians.', why: 'Galen did, in his book On Semen. That is why the verse cannot be called knowledge no one had.' },
      ],
      [
        { text: 'The Quran and Galen are both right about the bones. They are formed first and then clothed with flesh, as embryology has since confirmed.', why: 'Modern embryology says otherwise. Muscle and skeletal tissue develop together, so the order is mistaken in both.' },
        { text: 'Galen makes a mistake that the Quran avoids. He puts the bones before the flesh, and the Quran has muscle and skeleton develop together.', why: 'The Quran has the same order as Galen. In both, flesh is put on bones that are already there.' },
        { text: 'The Quran and Galen differ from modern embryology only in the words they use, as any ancient book will when it speaks of the body.', why: 'The difference is not only one of words. The order itself is mistaken, since bones do not come before flesh.' },
      ],
      [
        { text: 'So the verse was copied from a Greek medical book by someone who wanted to pass it off as a message from God.', why: 'The premises show that the ideas were already common. They do not show copying, or a wish to deceive.' },
        { text: 'So the verse contains a knowledge of embryology that no one in the seventh century could have had.', why: 'This is the claim being answered. A close account was centuries old, and it shares the verse’s mistake.' },
        { text: 'So the verse would be sound embryology if only its word for a clot were translated as a leech.', why: 'A new word would not mend the order of bones and flesh. And the classical commentators took the word as a clot of blood.' },
      ],
    ],
  },
  {
    topicId: 'islam-jesus-more-than-prophet',
    heading: 'The man who forgave sins',
    steps: [
      'Jesus forgave a man’s sins by his own word, as one who holds the authority himself.',
      'Only God can forgive sins. The scribes say so (Mark 2:7), and the Quran agrees with them (Quran 3:135).',
      'Jesus did not correct the scribes. He healed the man to prove that the Son of Man has this authority.',
      'So the man who forgave sins in this way was either blaspheming or more than a man.',
    ],
    traps: [
      [
        { text: 'Jesus prayed over a man, and God forgave the man’s sins, as he had done for the prophets.', why: 'Prophets pray and God acts. In this story Jesus speaks as one who holds the authority himself.' },
        { text: 'Jesus forgave a man who had wronged him, as any of us may forgive a friend who has hurt us.', why: 'Anyone may forgive a personal wrong. Jesus forgave sins committed against others, and that is what the scribes questioned.' },
        { text: 'Jesus told a man that his sins would be forgiven if he gave up everything he owned.', why: 'That mixes in the story of the rich man. Here Jesus forgives at once, by his own word, and the argument depends on that.' },
      ],
      [
        { text: 'Only the scribes held that God alone can forgive sins. The Quran says that a prophet can do it too (Quran 3:135).', why: 'Quran 3:135 asks, “who forgives sins except Allah?” It agrees with the scribes, so a Muslim can grant this step.' },
        { text: 'God can give the authority to forgive sins to any man he chooses, as the crowd supposed (Matthew 9:8).', why: 'The crowd drew that conclusion. But the scribes, who knew the law, said that God alone forgives, and Jesus did not correct them.' },
        { text: 'Only God can work miracles of healing. The scribes say so (Mark 2:7), and the Quran agrees with them.', why: 'The scribes’ question was about forgiving sins, not healing. Prophets worked miracles too, so this would not set Jesus apart.' },
      ],
      [
        { text: 'Jesus told the scribes that they had misheard him, and that he was only announcing God’s forgiveness.', why: 'He did not correct them. If he had said this, nothing more could be drawn from the story.' },
        { text: 'Jesus healed the man, and a miracle is enough by itself to prove that whoever works it must be God.', why: 'The lesson says that miracles alone do not prove deity. Here the healing backs up his claim to forgive sins.' },
        { text: 'Jesus did not answer the scribes, so we cannot tell whether he agreed with them about who can forgive.', why: 'He did answer. He healed the man, and said that he did it to show his authority to forgive sins.' },
      ],
      [
        { text: 'So the man who forgave sins in this way was a prophet with greater authority than Moses.', why: 'Too weak. If only God forgives sins, being a greater prophet than Moses does not explain it.' },
        { text: 'So anyone who announces God’s forgiveness is either blaspheming or more than a man.', why: 'Announcing is different. The disciples announce forgiveness “in His name,” and nobody is forgiven in Peter’s name.' },
        { text: 'So the scribes understood Jesus well, and that shows that he was blaspheming.', why: 'They understood the claim. But the premises leave two possibilities open, and this picks one without a reason.' },
      ],
    ],
  },
  {
    topicId: 'islam-jesus-more-than-prophet',
    heading: 'What “Son of Man” claims',
    steps: [
      'The phrase “son of man” can simply mean a human being, as it does when Ezekiel is addressed that way.',
      'Jesus said that he was the Son of Man who would sit at God’s right hand and come with the clouds, the figure of Daniel 7.',
      'In the Old Testament it is the LORD who rides the clouds, and Jesus was condemned for blasphemy for what he said.',
      'So when Jesus called himself the Son of Man, he was not saying that he was only a human being.',
    ],
    traps: [
      [
        { text: 'The phrase “son of man” can only mean a human being, in Ezekiel and wherever else the Bible uses it.', why: '“Can simply mean” has become “can only mean.” That would rule out Daniel’s heavenly figure before anyone had looked.' },
        { text: 'The phrase “son of man” always means a divine person, so it must mean that when Ezekiel is addressed that way.', why: 'Ezekiel is addressed so because he is a human being. The phrase alone settles nothing, and the argument grants that.' },
        { text: 'The phrase “son of man” was given to Jesus by his followers, and he did not use it of himself.', why: 'He used it of himself, and before the high priest too. The whole argument rests on what he meant by it.' },
      ],
      [
        { text: 'Jesus said that he was a son of man as Ezekiel was, a human being whom God had sent with a message for his people.', why: 'He spoke of God’s right hand and the clouds of heaven. That is the figure of Daniel 7, not Ezekiel.' },
        { text: 'Jesus said that the Son of Man in Daniel 7 stood for the people of Israel, who would one day receive the kingdom from God.', why: 'That is the reply the lesson answers. Whatever others made of the vision, Jesus applied it to himself as a person.' },
        { text: 'Jesus said that the Son of Man would have nowhere to lay his head and would suffer, which shows how human he was.', why: 'True, and the lesson accepts these sayings too. But this step needs the saying that led to the charge of blasphemy.' },
      ],
      [
        { text: 'Jesus spoke of God’s right hand and the clouds as any prophet might, and he was condemned for claiming to be a prophet.', why: 'The lesson says that it is the LORD who rides the clouds. A claim to be a prophet would not explain the charge.' },
        { text: 'In those days any claim to be the Messiah was blasphemy, and Jesus was condemned for making that claim and no other.', why: 'Claiming to be the Messiah was not blasphemy. The high priest tore his clothes over God’s right hand and God’s clouds.' },
        { text: 'In the Old Testament it is the LORD who rides the clouds, but no one at the trial took Jesus’ words in that way.', why: 'The high priest tore his clothes, and Jesus was condemned for blasphemy. That shows how his words were taken.' },
      ],
      [
        { text: 'So when Jesus called himself the Son of Man, he was saying that he was not a human being at all.', why: 'Too far. The lesson accepts that the Son of Man also suffered and died. God the Son took a real human life.' },
        { text: 'So when the Bible calls anyone a son of man, it is saying that he is more than a human being.', why: 'Ezekiel was only a human being. The claim comes from the right hand of God and the clouds, not from the phrase.' },
        { text: 'So we cannot know what Jesus meant when he called himself the Son of Man, since the phrase has two senses.', why: 'The phrase alone would leave us unsure. But Jesus showed which sense he meant, and his judges understood him.' },
      ],
    ],
  },
  {
    topicId: 'islam-cross-resurrection',
    heading: 'Who is the servant?',
    steps: [
      'Isaiah does call the nation God’s servant in places, but he also knows a Servant who is sent to restore Israel (Isaiah 49:5-6).',
      'In Isaiah 53 the servant suffers “for the transgression of My people” (Isaiah 53:8), so he is distinct from the people.',
      'The servant of Isaiah 53 “had done no violence” (Isaiah 53:9), but Isaiah describes the nation as sinful (Isaiah 1:4).',
      'So the servant of Isaiah 53 is one person who suffers for others, not the nation of Israel.',
    ],
    traps: [
      [
        { text: 'Isaiah never calls the nation God’s servant, so there has never been a reason to read chapter 53 as being about Israel.', why: 'He does: “You are My Servant, Israel” (Isaiah 49:3). The lesson grants this, and argues from what the Servant does.' },
        { text: 'Isaiah always means the nation when he speaks of God’s servant, and so the Servant sent to restore Israel is the nation too (Isaiah 49:5-6).', why: 'The nation cannot be sent to restore itself. So Isaiah also knows a Servant who is distinct from the people.' },
        { text: 'Isaiah calls so many people God’s servant that no one can say whom he has in mind when he speaks of one who restores Israel.', why: 'The lesson names two uses, the nation and one who acts for it. What the Servant does shows which is meant.' },
      ],
      [
        { text: 'In Isaiah 53 the servant suffers for his own transgression, as the nation did when it was sent into exile (Isaiah 42:24-25).', why: 'Isaiah says the exile came for the nation’s own sins. The servant of chapter 53 suffers for the sins of others.' },
        { text: 'In Isaiah 53 the people suffer for the transgression of the servant, so he is distinct from the people.', why: 'This is turned around. The servant is stricken for the people’s transgression, not the people for his.' },
        { text: 'In Isaiah 53 the servant is given the name Messiah, so no reader has ever taken him to be the people of Israel.', why: 'It is the Targum that has “my servant the Messiah,” at Isaiah 52:13. And many have read the servant as the nation.' },
      ],
      [
        { text: 'The servant of Isaiah 53 “had done no violence” (Isaiah 53:9), and Isaiah describes the nation as innocent in the same way (Isaiah 1:4).', why: 'In Isaiah 1:4 the nation is “a people laden with iniquity.” The difference between the two is what the argument needs.' },
        { text: 'The nation has suffered innocently at the hands of others, and the servant too “had done no violence” (Isaiah 53:9).', why: 'That suffering has been real and terrible, as the lesson says. But Isaiah himself does not describe the nation as innocent.' },
        { text: 'The servant of Isaiah 53 was the most sinful of all the people, and Isaiah describes the nation as sinful too (Isaiah 1:4).', why: 'The servant had done no violence, and there was no deceit in his mouth. He bears the sins of others, not his own.' },
      ],
      [
        { text: 'So the servant of Isaiah 53 is the nation of Israel, suffering for the sins of the other nations.', why: 'The two steps before rule this out. He suffers for God’s own people, and he is innocent where they are not.' },
        { text: 'So anyone who reads the servant of Isaiah 53 as the nation of Israel is being dishonest with the text.', why: 'Nothing here shows that. The reading is an old one, and Isaiah does call the nation God’s servant in places.' },
        { text: 'So the servant of Isaiah 53 must be Jesus, since no one else who ever lived has suffered for others.', why: 'The premises reach one innocent person who suffers for others. That he is Jesus needs more, such as the witness of the Gospels.' },
      ],
    ],
  },
  {
    topicId: 'islam-cross-resurrection',
    heading: 'Did the story grow?',
    steps: [
      'Paul wrote 1 Corinthians about twenty-five years after the crucifixion, before any of the Gospels was written.',
      'In 1 Corinthians Paul passes on a summary he had been taught earlier: Christ died, was buried and was raised on the third day.',
      'Paul also names people who saw the risen Jesus, and says that most of more than five hundred are still living.',
      'So the message of the resurrection was not a later addition to a growing story. It was there at the start.',
    ],
    traps: [
      [
        { text: 'Paul wrote 1 Corinthians after the four Gospels were finished, and he took the story of the resurrection from them.', why: 'The lesson says the letter was written before any Gospel. If it came after them, it could not show how early the story was.' },
        { text: 'Paul wrote 1 Corinthians as someone who had stood at the cross and seen Jesus die with his own eyes.', why: 'Paul does not claim that. He passes on what others had taught him, and that is why it takes us back before his letter.' },
        { text: 'Paul wrote 1 Corinthians so long after the crucifixion that no one who had known Jesus was left to ask.', why: 'The gap was about twenty-five years, and Paul says that most of the five hundred were still living.' },
      ],
      [
        { text: 'In 1 Corinthians Paul sets out a teaching of his own, that Christ died and was raised, which none of the apostles had taught before him.', why: 'He passes on what he had received. If the message began with him, it could not take us back to an earlier time.' },
        { text: 'In 1 Corinthians Paul passes on a summary he had been taught earlier: Christ died for our sins, and nothing is said of his being raised.', why: 'The summary has all of it: he died, he was buried, he was raised on the third day, and he appeared.' },
        { text: 'In 1 Corinthians Paul passes on a summary he had been taught earlier: Christ was raised in spirit, while his body stayed in the grave.', why: 'It says that he was buried and that he was raised. For a first-century Jew, what is raised is what was buried.' },
      ],
      [
        { text: 'Paul also names people who saw the risen Jesus, and says that all of them had died by the time he wrote.', why: 'He says the opposite: most of the five hundred are still living. That is what invites his readers to check.' },
        { text: 'Paul also says that he alone had seen the risen Jesus, and asks his readers to take his word for it.', why: 'He puts Peter, the Twelve, more than five hundred others and James in the list, and himself with them.' },
        { text: 'Paul also tells how the women found the tomb empty on the first day of the week, and gives their names.', why: 'That is in the Gospels. Paul’s list is of people who saw Jesus alive, and it is Paul’s early list that this argument uses.' },
      ],
      [
        { text: 'So the resurrection is proved beyond any question, and nothing more needs to be asked about it.', why: 'Too strong. The premises show how early the message is, which answers the charge that the story grew.' },
        { text: 'So the message of the resurrection took shape slowly, as one generation passed the story on to the next.', why: 'The premises point the other way. The message was already fixed and being passed on when Paul was taught it.' },
        { text: 'So the message of the resurrection began with Paul, and the Gospel writers learned of it from his letters.', why: 'Paul was passing on what he had received, so the message did not begin with him.' },
      ],
    ],
  },
  {
    topicId: 'islam-gospel-of-grace',
    heading: 'Mercy without ignoring justice',
    steps: [
      'God is perfectly holy, and even a single sin breaks his law (James 2:10).',
      'Good deeds cannot erase guilt, any more than a criminal’s later kindness erases his crime before a just judge.',
      'A judge who let the guilty go because he felt merciful would be unjust, so God’s mercy cannot simply ignore justice.',
      'At the cross God himself provides the payment, so that he is just and also justifies those who have faith in Jesus (Romans 3:26).',
      'So salvation is a gift received through faith, not something earned by good deeds.',
    ],
    traps: [
      [
        { text: 'God is perfectly holy, and his law is broken only when sins outnumber good deeds.', why: 'This brings the scales back in. The step says that one sin is enough, however many good deeds there are.' },
        { text: 'God is perfectly holy, and so he can never accept anyone who has sinned.', why: 'That ends the argument before the gospel is heard. The step says that every sin matters, not that mercy is impossible.' },
        { text: 'God is perfectly holy, and he judges people by how sorry they are for their sins.', why: 'Sorrow for sin matters, but this step is about how serious sin is: one sin breaks God’s law.' },
      ],
      [
        { text: 'Good deeds can erase guilt, just as a criminal’s years of later kindness may lead a judge to forget his crime.', why: 'A just judge does not forget the crime. The lesson uses this picture to show that later kindness does not undo it.' },
        { text: 'Good deeds are worth nothing to God, just as a criminal’s later kindness is worth nothing at all to the victim.', why: 'Too strong. Christians are “created in Christ Jesus to do good works.” The step says only that deeds do not erase guilt.' },
        { text: 'Good deeds cannot be known by anyone but God, so no one can tell whether their own have been enough.', why: 'Not knowing is a different problem. Here the point is that no amount of good deeds could be enough.' },
      ],
      [
        { text: 'A king can pardon whoever he wants, so God’s mercy has no need to take any account of justice.', why: 'This is the reply that the lesson answers. A king who simply pardons a murderer leaves the victim without justice.' },
        { text: 'A just judge must punish every guilty person and pardon no one, so God’s justice leaves no room for mercy.', why: 'This drops mercy altogether. The question is how God can show mercy and still be just.' },
        { text: 'The God of the Bible is merciful and Allah is not, so only Christians need to ask how mercy and justice can go together.', why: 'Both faiths say that God is merciful. The question about mercy and justice is one for both.' },
      ],
      [
        { text: 'At the cross God shows how much he loves us, but nothing is paid there, for love does not ask for any payment (Romans 3:26).', why: 'The love is real, but the last step was about justice. If nothing is paid, that question is left without an answer.' },
        { text: 'At the cross God adds what our good deeds still lack, so that his payment and our deeds together tip the scales (Romans 3:26).', why: 'This mixes the cross with the scales. The payment is all from God, and it is received by faith.' },
        { text: 'At the cross God sets justice aside for those who have faith in Jesus, because mercy matters more to him (Romans 3:26).', why: 'Romans says that God acted so as to be just. At the cross mercy and justice are both satisfied.' },
      ],
      [
        { text: 'So salvation is a gift received through faith, and it makes no difference how a believer lives.', why: 'The lesson answers this one directly: grace does not only forgive, it transforms. Good works follow as its fruit.' },
        { text: 'So salvation is a gift that everyone has already, whether or not they trust in Jesus.', why: 'The step before speaks of those who have faith in Jesus. A gift still has to be received.' },
        { text: 'So salvation is a gift for those whose good deeds have shown that they deserve it.', why: 'A gift that must be deserved is not a gift. The second step says that good deeds cannot erase guilt.' },
      ],
    ],
  },
  {
    topicId: 'islam-gospel-of-grace',
    heading: 'Is it arrogant to be sure?',
    steps: [
      'It would be arrogant to be sure of salvation if salvation depended on how good I am.',
      'A Christian’s assurance rests on what Jesus has done, not on the Christian’s own goodness.',
      'God wants believers to know. John writes “so that you may know that you have eternal life” (1 John 5:13).',
      'So a Christian who is sure of salvation is trusting in Christ, not boasting.',
    ],
    traps: [
      [
        { text: 'It is arrogant to be sure of salvation, whatever it depends on, because only God knows.', why: 'This is the objection itself. The step grants it in one case only: if salvation depended on how good I am.' },
        { text: 'It would be arrogant to be sure of salvation if salvation depended on what Jesus has done.', why: 'This turns the step around. Relying on what someone else has done is the opposite of boasting.' },
        { text: 'It is never arrogant to be sure of salvation, as long as a person is sincere about it.', why: 'Sincerity is not the test. The step grants that one kind of certainty would be arrogant, and asks what ours rests on.' },
      ],
      [
        { text: 'A Christian’s assurance rests on having lived a better life since coming to believe in Jesus.', why: 'Then it would depend on how good the Christian is, and the first step says that would be arrogant.' },
        { text: 'A Christian’s assurance rests on a feeling of peace that comes to those who pray for it sincerely.', why: 'Feelings come and go. The lesson rests assurance on what Jesus has done, not on what we feel.' },
        { text: 'A Christian’s assurance rests on Jesus for the past, and on the Christian’s own goodness for the future.', why: 'Half of this is still our own goodness. Paul trusted Christ to guard what he had entrusted to him “for that day.”' },
      ],
      [
        { text: 'God wants believers to hope, but not to think that they know. John writes only of a hope of eternal life (1 John 5:13).', why: 'John’s word is “know.” The lesson says that hope is not the same as knowing, and that the gospel gives a promise.' },
        { text: 'God wants believers to stay afraid. Paul says to “work out your salvation with fear and trembling” (Philippians 2:12).', why: 'The next sentence says that God is at work in them. The lesson explains this fear as reverence, not doubt about the outcome.' },
        { text: 'God wants believers to know that their good deeds have been heavy enough to win eternal life (1 John 5:13).', why: 'John writes to those who believe in the name of the Son of God. He says nothing of deeds being weighed.' },
      ],
      [
        { text: 'So a Christian who is sure of salvation has no more need to take sin seriously.', why: 'Nothing here leads to that. The lesson says that assurance did not make Paul careless.' },
        { text: 'So a Christian who is sure of salvation has more faith in God than any Muslim has.', why: 'The premises compare what assurance rests on, not how devoted people are. The lesson respects a Muslim who takes sin seriously.' },
        { text: 'So a Christian may hope for salvation, but to be sure of it would still be boasting.', why: 'The premises lead further than hope. If it rests on Christ, and God wants us to know, then being sure is not a boast.' },
      ],
    ],
  },
  {
    topicId: 'islam-trinity',
    heading: 'One and three, no contradiction',
    steps: [
      'To say that three gods are one god, or that three persons are one person, would be a contradiction.',
      'Christians say that God is one being in three persons: the Father, the Son and the Holy Spirit.',
      'In the Trinity, “one” and “three” refer to different things: “one” to what God is, and “three” to who he is.',
      'So the Trinity is not a contradiction, and those who believe in it do not believe in three gods.',
    ],
    traps: [
      [
        { text: 'To say anything about God that we cannot fully understand is a contradiction, and so nobody ought to say it.', why: 'A truth that goes beyond us is not the same as a contradiction. Islam also confesses truths about God beyond our grasp.' },
        { text: 'To use the words “one” and “three” of the same God is a contradiction, whatever each word refers to.', why: 'It would be one only if both words referred to the same thing. What they refer to is the whole question.' },
        { text: 'To say that three gods are one god is no contradiction, because God can do all things.', why: 'The lesson calls that a contradiction, and Christians do not say it. They say one being, three persons.' },
      ],
      [
        { text: 'Christians say that God is one person who has shown himself in three ways: as Father, as Son and as Holy Spirit.', why: 'That is one person wearing three masks. The lesson calls it modalism and says that the Trinity is not that.' },
        { text: 'Christians say that God has three parts, the Father, the Son and the Holy Spirit, which together make one God.', why: 'The lesson says that each is fully God, and that they are not three parts of God.' },
        { text: 'Christians say that God is one of three, and that Jesus and his mother Mary are the other two.', why: 'No church has ever put Mary in the Trinity, and Christians do not say that God is one of three.' },
      ],
      [
        { text: 'In the Trinity, “one” and “three” refer to the same thing, and faith has to accept what reason cannot.', why: 'If they referred to the same thing, this would be the contradiction of the first step. The lesson denies that they do.' },
        { text: 'In the Trinity, “one” and “three” refer to different times: first the Father, then the Son, and now the Holy Spirit.', why: 'The three are distinct at one time. When Jesus is baptized, the Spirit descends and the Father speaks from heaven.' },
        { text: 'In the Trinity, “one” and “three” are only figures of speech, since God is too great to be counted in any way.', why: 'Christians mean both words. There is one God, and the Father, the Son and the Spirit are really distinct.' },
      ],
      [
        { text: 'So the Trinity must be true, since a teaching that has no contradiction in it cannot be false.', why: 'Many things without contradiction are still untrue. To show that it is true, the lesson turns to what Scripture teaches.' },
        { text: 'So the Trinity is easy to understand, and those who find it hard have not thought about it enough.', why: 'The premises show only that it is not a contradiction. The lesson says that a God we could fully understand would be no greater than our minds.' },
        { text: 'So the Trinity is the same teaching that Muslims have about the oneness of God, in different words.', why: 'Both confess one God, but the Quran plainly denies the Trinity. The premises answer a charge; they do not remove the difference.' },
      ],
    ],
  },
  {
    topicId: 'islam-trinity',
    heading: 'Older than Nicaea',
    steps: [
      'In 325 the Council of Nicaea defended the belief that Christ is truly God against Arius, who taught that he was created.',
      'Long before the council, the New Testament calls Jesus God, and Christians were baptizing in the name of the Father, the Son and the Spirit.',
      'About AD 110 Ignatius of Antioch calls Jesus “our God,” and soon after 200 Tertullian writes of three persons of one substance.',
      'So the council put into precise words a belief that Christians already held. It did not invent it.',
    ],
    traps: [
      [
        { text: 'In 325 the Council of Nicaea chose which books belonged in the Bible, and had the others destroyed.', why: 'None of the council’s rulings deals with the books of the Bible. The lesson calls that story a much later legend.' },
        { text: 'In 325 the Council of Nicaea defended the belief that Christ is truly God against Arius, who taught that he was only a human prophet.', why: 'Nobody at Nicaea argued that. Arius taught that the Son was a divine being made before the world.' },
        { text: 'In 325 the Council of Nicaea met because the emperor Constantine wanted the bishops to agree.', why: 'He did press for agreement. But the step has to say what belief was at stake, or nothing older can be compared with it.' },
      ],
      [
        { text: 'Long before the council, the New Testament uses the word “Trinity” and explains in one plain sentence that God is three persons in one being.', why: 'The word is not in the Bible, and the lesson grants that no single sentence says it. The teaching comes from many passages.' },
        { text: 'Long before the council, the New Testament calls Jesus a prophet and a teacher, and nothing in it goes further than that.', why: 'It goes much further. It calls him God (John 1:1; 20:28; Titus 2:13).' },
        { text: 'Long before the council, other religions had their own groups of three gods, and it was from them that Christians took the number.', why: 'The lesson says a shared number proves no borrowing. This step is about what Christians themselves believed before 325.' },
      ],
      [
        { text: 'About AD 110 Ignatius of Antioch already uses the exact words of the creed of Nicaea, and every Christian writer after him does the same.', why: 'Overstated. The lesson says that their wording was not yet that of the later creeds. The belief came before the precise words.' },
        { text: 'About AD 112 the governor Pliny reports that Christians sing to Christ as to a god, so the idea must have come from him.', why: 'Pliny was reporting what Christians did, not teaching them. His report is evidence that they already worshiped Christ.' },
        { text: 'After the council, writers such as Ignatius of Antioch and Tertullian begin to call Jesus God and to write of three persons.', why: 'They wrote generations before the council. That is the very thing that makes them useful as witnesses here.' },
      ],
      [
        { text: 'So the council added nothing, and Christians never again argued about how the Son and the Father are one.', why: 'It gave the belief precise words, and the lesson says that the question was debated for decades more.' },
        { text: 'So the council must have been right, because a belief that is old and widely held cannot be mistaken.', why: 'The premises answer the charge that the belief was invented in 325. Whether it is true has to be shown from Scripture.' },
        { text: 'So the council invented the doctrine, though it used words that Christians had been using for a long time.', why: 'The two steps before show the belief itself, and not only its words, long before 325.' },
      ],
    ],
  },
  {
    topicId: 'islam-deity-objections',
    heading: 'Fully human, fully God',
    steps: [
      'Christianity teaches that the eternal Son became fully human while remaining fully God.',
      'If the Son became truly human, we should expect the Gospels to show him praying, growing tired and dying.',
      'The Gospels also show Jesus accepting worship, forgiving sins and saying that he will judge the world.',
      'So passages that show Jesus’ humanity do not disprove his deity. They are what the incarnation would lead us to expect.',
    ],
    traps: [
      [
        { text: 'Christianity teaches that the eternal Son stopped being God for as long as he was a man on earth.', why: 'The lesson says that he remained fully God. He took a human nature and lost nothing of his deity.' },
        { text: 'Christianity teaches that Jesus was a man whom God raised to be divine because he obeyed him.', why: 'This runs the wrong way. The eternal Son became man; a man did not become God.' },
        { text: 'Christianity teaches that the eternal Son looked human but did not really share our life.', why: 'The lesson insists that his humanity was real. A Savior who only pretended to be human could not stand in our place.' },
      ],
      [
        { text: 'If the Son is truly God, we should expect the Gospels never to show him praying, growing tired or dying.', why: 'This forgets that he became fully human. A real man prays, grows tired and dies.' },
        { text: 'If the Son became truly human, we should expect the Gospels to say that his prayers were only an example to us.', why: 'The lesson says that his prayers were not a show, because his humanity was not a show. He did set an example, but he truly prayed.' },
        { text: 'If the Son became truly human, we should expect the Gospels to show him sinning now and then, as we do.', why: 'Being human does not require sin. Jesus challenged anyone to convict him of it (John 8:46).' },
      ],
      [
        { text: 'The Gospels also show Jesus doing miracles, as Elijah and other prophets had done before him.', why: 'True, but prophets did miracles too. The step needs what no prophet claimed: worship, forgiving sins, judging the world.' },
        { text: 'The letters of Paul show Jesus as divine, but the four Gospels show him only as a man sent to teach the people of Israel.', why: 'The lesson finds both in the Gospels themselves. There he accepts worship, forgives sins and says that he will judge.' },
        { text: 'The Gospels show the deity of Jesus so plainly that the passages about his praying and dying can be set aside.', why: 'An explanation that keeps only one half is not explaining the Jesus of the Gospels. Both kinds of passage have to be kept.' },
      ],
      [
        { text: 'So passages that show Jesus’ humanity are enough by themselves to prove that he is God, and no others are needed.', why: 'Praying and dying show a real man. His deity is seen in the other passages, those of the third step.' },
        { text: 'So passages that show Jesus’ humanity must have been added to the Gospels later, by people who did not believe that he was God.', why: 'The lesson does not call them additions. It says that a church inventing a divine Jesus would hardly have made up such lines.' },
        { text: 'So passages that show Jesus’ humanity are about one person, and passages that show his deity are about another.', why: 'The lesson says one person, two natures. The same Jesus prays to the Father and is worshiped.' },
      ],
    ],
  },
  {
    topicId: 'islam-deity-objections',
    heading: 'Must he say it in one sentence?',
    steps: [
      'The Quran nowhere says “pray five times a day,” yet Muslims rightly hold it from their sources as a whole.',
      'So the test of what someone taught is the meaning of what was said, not one exact formula.',
      'Jesus’ Jewish hearers understood him to be claiming deity. They tried to stone him, and he was condemned for blasphemy.',
      'So the lack of the sentence “I am God, worship me” does not show that Jesus never claimed to be God.',
    ],
    traps: [
      [
        { text: 'The Quran nowhere says “pray five times a day,” and so Muslims have no good reason to pray as often as they do.', why: 'The lesson says that they rightly hold it from their sources as a whole. The argument grants this and builds on it.' },
        { text: 'The Quran says “pray five times a day” in one plain verse, just as it says that God is one.', why: 'It nowhere says this in one verse. That is what makes the comparison with Jesus’ claims work.' },
        { text: 'The Quran nowhere has God say “I am God, worship me,” so Muslims should not ask for that sentence from Jesus.', why: 'The lesson warns against saying this. In Quran 20:14 Allah says something very close to it.' },
      ],
      [
        { text: 'So the test of what someone taught is what later followers decided that he must have meant.', why: 'The argument looks at Jesus’ own words and at those who heard them, not at what was decided afterward.' },
        { text: 'So no one can tell what a teacher taught unless he put it into one plain sentence.', why: 'This is the demand being answered. The first step has just shown a teaching held without one such sentence.' },
        { text: 'So a teacher’s words can be given whatever meaning a reader finds in them.', why: 'Too far. Meaning can be tested: by the words themselves, and by how those who heard them understood them.' },
      ],
      [
        { text: 'Jesus’ Jewish hearers understood him to be claiming to be a prophet. They tried to stone him, and he was condemned for that.', why: 'They gave their reason: “because You, who are a man, declare Yourself to be God” (John 10:33).' },
        { text: 'Jesus’ Jewish hearers misunderstood him. When they tried to stone him, he explained that he had never meant to claim deity.', why: 'He did not step back. If he had withdrawn the claim, they would have put the stones down.' },
        { text: 'Jesus’ Jewish hearers understood him to be claiming deity, and nearly all of them believed him and worshiped him.', why: 'Those who picked up stones did not believe him. The step is that they understood the claim, not that they accepted it.' },
      ],
      [
        { text: 'So Jesus must have said the sentence “I am God, worship me,” and his followers left it out of the Gospels.', why: 'Nothing here suggests that. The argument is that he made the claim in other words, which are in the Gospels.' },
        { text: 'So the lack of the sentence “I am God, worship me” leaves us unable to tell what Jesus claimed.', why: 'The third step tells us: his hearers understood him, and they acted on what they understood.' },
        { text: 'So anyone whose hearers accuse him of blasphemy has shown by that alone that he is God.', why: 'The premises show what Jesus claimed. Whether the claim is true is a further question, and an accusation does not settle it.' },
      ],
    ],
  },
  {
    topicId: 'islam-atonement',
    heading: 'Is the cross unjust?',
    steps: [
      'It would be unjust to force punishment on an unwilling third party.',
      'Jesus was not unwilling. He laid down his life of his own accord (John 10:18).',
      'Jesus was not a third party either. He is God the Son, the judge himself, and all sin was committed against him.',
      'So the cross is not the forced punishment of an innocent stranger. God himself bears the cost of our sin.',
    ],
    traps: [
      [
        { text: 'It would be unjust for one person to bear a cost for another, even if he offered to.', why: 'This is the objection at its strongest, and it would forbid paying a friend’s fine. The step is about someone who is forced.' },
        { text: 'It would be just to force punishment on an innocent person, if God commanded it.', why: 'The lesson grants the opposite: forcing punishment on the unwilling would be unjust. Its answer is that Jesus was not forced.' },
        { text: 'It would be unjust to punish anyone at all, since God is merciful.', why: 'God is just as well as merciful. A judge who waived every penalty would not be good.' },
      ],
      [
        { text: 'Jesus was unwilling, but the Father had decided it and he was given no choice (John 10:18).', why: 'The verse says the opposite: no one takes his life from him, and he lays it down of his own accord.' },
        { text: 'Jesus was willing, and that alone would make it just to punish anyone for another’s sins.', why: 'Being willing is only half of the answer. The next step is needed as well: he was not a third party.' },
        { text: 'Jesus was killed because he did not have the power to stop it (John 10:18).', why: 'He said that he had authority to lay down his life and to take it up again. He was not overpowered.' },
      ],
      [
        { text: 'Jesus was a third party, a good man whom God chose to stand between the judge and the guilty.', why: 'That would leave the objection standing. The answer is that the judge himself takes the penalty.' },
        { text: 'Jesus was not a third party either. He is a second god, whom the first God sent to be punished in our place.', why: 'There are not two gods in this. The lesson quotes, “God was reconciling the world to Himself in Christ” (2 Corinthians 5:19).' },
        { text: 'Jesus was not a third party either. He was a man like any other, and so he had sins of his own to answer for.', why: 'The lesson calls him the sinless Son. Someone with sins of his own would be answering for himself, not for us.' },
      ],
      [
        { text: 'So the cross is the forced punishment of an innocent stranger, but God has the right to do whatever he pleases.', why: 'The two steps before deny this. He was not forced, and he was no stranger: he is the judge himself.' },
        { text: 'So the cross shows that justice does not matter to God as much as mercy does.', why: 'The argument answers a charge of injustice. The lesson says that the cross is both justice and love.' },
        { text: 'So the cross means that all people are forgiven already, and no one needs to repent.', why: 'The premises are about whether the cross is just, not about who is forgiven. The lesson says that repentance is necessary.' },
      ],
    ],
  },
  {
    topicId: 'islam-atonement',
    heading: 'Repentance and the sacrifice',
    steps: [
      'Ezekiel says that if a wicked man turns from his sins and does what is right, “he will surely live” (Ezekiel 18:21).',
      'The book of Ezekiel also speaks of sin offerings “to make atonement for the house of Israel” (Ezekiel 45:17).',
      'The passages that seem to reject sacrifice condemn sacrifice without repentance. They do not abolish atonement.',
      'So repentance is how a sinner comes to the atonement that God provides. It does not replace it.',
    ],
    traps: [
      [
        { text: 'Ezekiel says that if a wicked man turns from his sins, God will want no more sacrifices from anyone (Ezekiel 18:21).', why: 'That is the conclusion the objection draws, not what the verse says. The same book goes on to speak of sin offerings.' },
        { text: 'Ezekiel says that if a father turns from his sins, his son will live because of what he has done (Ezekiel 18:21).', why: 'The chapter says that each answers for himself. This verse is about a man who turns from his own sins.' },
        { text: 'Ezekiel says that a wicked man cannot live, even if he turns from his sins and does what is right (Ezekiel 18:21).', why: 'The verse says the opposite. The argument takes this promise seriously and asks how it fits with atonement.' },
      ],
      [
        { text: 'The book of Ezekiel also says that the exiles, far from the temple, no longer needed any sin offerings (Ezekiel 45:17).', why: 'Ezekiel was among exiles far from the temple, but he was not replacing the sacrifices. The verse speaks of sin offerings.' },
        { text: 'The book of Ezekiel also says that sin offerings make atonement whether or not anyone repents (Ezekiel 45:17).', why: 'The verse does not say that. In the Scriptures repentance and atonement belong together.' },
        { text: 'Other books of the Bible speak of sin offerings, but the book of Ezekiel does not mention them.', why: 'It does, and that is the point. The book that promises life to those who repent also speaks of atonement.' },
      ],
      [
        { text: 'The passages that seem to reject sacrifice show that David and Hosea did not believe in atonement at all.', why: 'David’s psalm ends, “Then You will delight in righteous sacrifices” (Psalm 51:19). He was not rejecting sacrifice itself.' },
        { text: 'The passages that seem to reject sacrifice show that God wants only mercy, and never gave Israel the sacrifices at all.', why: 'He did give them: “it is the blood that makes atonement for the soul” (Leviticus 17:11). What he condemns is sacrifice without repentance.' },
        { text: 'The passages that seem to reject sacrifice condemn repentance without sacrifice. They do not ask for a changed heart.', why: 'This is turned around. What they condemn is sacrifice brought without repentance.' },
      ],
      [
        { text: 'So atonement takes the place of repentance. A sinner who trusts in it does not need to turn from sin.', why: 'The lesson says that repentance is necessary and that Christians preach it. Neither one takes the other’s place.' },
        { text: 'So repentance and sacrifice are two separate ways to be forgiven, and either is enough without the other.', why: 'The third step rules out sacrifice without repentance, and the second shows that repentance did not end atonement.' },
        { text: 'So repentance earns forgiveness, and the atonement is only a reminder of what repentance has earned.', why: 'The atonement is something God provides. Repentance is how a sinner comes to it, not the price that is paid.' },
      ],
    ],
  },
  {
    topicId: 'islam-bible-corruption',
    heading: 'When could it have happened?',
    steps: [
      'If the Bible’s text was corrupted, it must have happened either before Muhammad’s time or after it.',
      'A Muslim cannot easily say that it happened before Muhammad, because the Quran affirms the scriptures Christians had in his day (Quran 5:47, 5:68).',
      'No one can easily say that it happened after Muhammad, because we have manuscripts from centuries before him that say the same thing.',
      'So a Muslim who says that the Bible’s text was corrupted has no clear time to point to when it could have happened.',
    ],
    traps: [
      [
        { text: 'If the Bible’s text was corrupted, it must have happened in the time of Paul, who changed the message of Jesus.', why: 'That is a different charge, and it names only one time. This step has to cover every time at which the text could have been changed.' },
        { text: 'If the Bible’s text was corrupted, it makes no difference when it happened or who did it.', why: 'When, by whom, and how we know are the very questions the lesson asks. Without them the charge cannot be tested.' },
        { text: 'If the Bible’s text was corrupted, then the Quran’s text must have been corrupted in the same way.', why: 'One does not follow from the other. The argument is about when the Bible’s text could have been changed.' },
      ],
      [
        { text: 'A Muslim cannot easily say that it happened before Muhammad, because the Quran never speaks of anyone changing or twisting the words of scripture.', why: 'It does speak of people who “change words from their context” (Quran 4:46; 5:13). The step rests on what the Quran affirms.' },
        { text: 'A Muslim can easily say that it happened before Muhammad, because the Quran affirms only the first Gospel, not the books Christians had in his day.', why: 'The Quran tells Christians of Muhammad’s day to judge by the Gospel. That makes sense only if they had it.' },
        { text: 'A Muslim cannot easily say that it happened before Muhammad, because Christians were too honest to change their own books.', why: 'Their honesty is not what the argument rests on. It rests on what the Quran itself says about the books they had.' },
      ],
      [
        { text: 'No one can easily say that it happened after Muhammad, because the manuscripts copied since his time agree with one another in every word.', why: 'They do not agree in every word. And what settles the question is copies older than Muhammad, not later ones.' },
        { text: 'No one can easily say that it happened after Muhammad, because by then there were too few copies left for anyone to change.', why: 'The lesson points the other way, to thousands of copies. The proof is that copies older than Muhammad say the same thing.' },
        { text: 'Many can say that it happened after Muhammad, because the King James Version rested on a few medieval manuscripts.', why: 'That is true of one translation. Far older manuscripts have come to light since, and modern Bibles are checked against them.' },
      ],
      [
        { text: 'So a Muslim who says that the Bible’s text was corrupted has to admit that everything in the Bible is the word of God.', why: 'Too far. The premises show a problem with one charge. They do not yet show that the Bible is from God.' },
        { text: 'So a Muslim who says that the Bible’s text was corrupted is not being honest about what the Quran says.', why: 'The premises test a claim, not anyone’s honesty. The lesson begins with a gentle question.' },
        { text: 'So a Muslim who says that the Bible’s text was corrupted must mean that it happened a little at a time, before Muhammad and after him.', why: 'If neither time fits, the two together do not fit either.' },
      ],
    ],
  },
  {
    topicId: 'islam-bible-corruption',
    heading: 'What the footnotes show',
    steps: [
      'We know that Mark 16:9-20 and the story of the woman caught in adultery are later because we have so many early manuscripts to compare.',
      'Any other passage added to the New Testament later would show up against those manuscripts in the same way.',
      'No Christian doctrine depends on the few passages that our Bibles mark as later additions.',
      'So the footnotes about added passages are a strength of the evidence, not a sign that the rest of the New Testament was changed.',
    ],
    traps: [
      [
        { text: 'We know that Mark 16:9-20 and the story of the woman caught in adultery are later because they teach things that the rest of the Bible denies.', why: 'The lesson does not say that. They are known to be later because they are not in the earliest manuscripts.' },
        { text: 'We only suspect that Mark 16:9-20 and the story of the woman caught in adultery are later, because no early manuscripts have survived.', why: 'Many early manuscripts survive. They are how we know, and why most modern Bibles add a footnote.' },
        { text: 'We know that Mark 16:9-20 and the story of the woman caught in adultery are later because the Quran says that the text of the Gospel was changed.', why: 'The Quran never plainly says that the text was rewritten. What shows that these passages are later is the manuscripts.' },
      ],
      [
        { text: 'Any other passage added to the New Testament later would be impossible to find, since every copy would have been changed at once.', why: 'No one controlled all the copies. When a text is copied in thousands of places, a change in some shows up against the others.' },
        { text: 'No other difference of any kind has been found among those manuscripts of the New Testament.', why: 'There are a great many differences, most of them immaterial, and a few other short verses are flagged in the same way.' },
        { text: 'Any other passage added to the New Testament later would have been found and taken out by a council of the church.', why: 'No council created the New Testament, and none is needed here. It is the comparing of copies that shows an addition.' },
      ],
      [
        { text: 'No Christian should read or learn from the few passages that our Bibles mark as later additions.', why: 'The step is about what doctrine rests on. The lesson does not tell anyone to stop reading them.' },
        { text: 'The Christian belief that Jesus rose depends on the few passages that our Bibles mark as later additions.', why: 'It does not. The death and resurrection of Jesus is found in the Gospels, in Paul’s letters and in Peter’s preaching.' },
        { text: 'Christian doctrine had to be changed when a few passages in our Bibles were found to be later additions.', why: 'The lesson says that no doctrine depends on them, so nothing had to be changed.' },
      ],
      [
        { text: 'So the footnotes about added passages are a sign that the rest of the New Testament may have been changed without anyone knowing it.', why: 'The second step rules this out: another addition would show up against the manuscripts, as these two did.' },
        { text: 'So the footnotes about added passages show that every other word is certain, and that no verse is still open to question.', why: 'Too strong. Some variants change the sense of a particular verse, and Bibles note those in the margin.' },
        { text: 'So the footnotes about added passages ought to be left out of our Bibles, because they give people a reason to doubt.', why: 'The premises lead the other way. The notes show that the evidence is public and that nothing is hidden.' },
      ],
    ],
  },
  {
    topicId: 'islam-sharing-the-gospel',
    heading: 'Why winning the debate is not enough',
    steps: [
      'Showing that Islam’s claims fail can remove obstacles for someone who is listening.',
      'Showing that Islam’s claims fail does not make anyone a Christian. A person can leave Islam and believe nothing at all.',
      'The aim is that your friend comes to know Jesus, who said that no one comes to the Father except through him (John 14:6).',
      'So in every conversation, look for the moment to move on to who Jesus is and what he has done.',
    ],
    traps: [
      [
        { text: 'Showing that Islam’s claims fail is a waste of time, and a Christian should never do it.', why: 'Too strong. The lesson says that arguments clear the ground. It asks what you build on it.' },
        { text: 'Showing that Islam’s claims fail is the one thing a Christian friend needs to do.', why: 'That is the mistake the lesson warns of. Removing obstacles is not the same as telling someone about Jesus.' },
        { text: 'Showing that Islam’s claims fail puts an obstacle in the way, because people stop listening.', why: 'The lesson counts these answers as removing obstacles. The point is that removing them is not the goal.' },
      ],
      [
        { text: 'Showing that Islam’s claims fail leads a person to Christ in the end, because there is nothing else left to believe.', why: 'There is something else: believing nothing at all. That is why the lesson says that arguments are not the goal.' },
        { text: 'Showing that Islam’s claims fail does not change anyone’s mind. A person who was born a Muslim will always die a Muslim.', why: 'The lesson speaks of Muslims who have come to Christ. The step is that leaving Islam is not yet faith in him.' },
        { text: 'Showing that Islam’s claims fail makes someone a Christian only if every one of those claims has been answered.', why: 'No number of answers makes someone a Christian. A person can see every one of them and still not know Jesus.' },
      ],
      [
        { text: 'The aim is that your friend admits you were right, since no one can come to know Jesus before that (John 14:6).', why: 'The aim is a person’s knowing Jesus, not a point won. The lesson says to be a friend.' },
        { text: 'The aim is that your friend is free to follow whatever faith seems best, since there are many ways to the Father (John 14:6).', why: 'Jesus did not say that he was one way among many. He said that no one comes to the Father except through him.' },
        { text: 'The aim is that your friend leaves the mosque and joins a church, and the rest can be learned later (John 14:6).', why: 'Joining God’s people matters, but it follows from trusting Jesus. The aim is that your friend comes to know him.' },
      ],
      [
        { text: 'So in every conversation, stay with the question of Islam until your friend has no answers left to give.', why: 'That stops at the ground-clearing. The premises lead on from there to Jesus himself.' },
        { text: 'So in every conversation, avoid any question about Islam, and answer nothing that your friend asks about it.', why: 'Too far. Answering clears the ground. The lesson asks you to move on from there, not to refuse the questions.' },
        { text: 'So in every conversation, press your friend to decide about Jesus before the two of you part.', why: 'The premises tell you what to talk about, not to press. The lesson says to be patient, for the result is God’s.' },
      ],
    ],
  },
  {
    topicId: 'islam-sharing-the-gospel',
    heading: 'Why not each keep our own religion?',
    steps: [
      'Islam and Christianity say opposite things about who Jesus is and about whether he died and rose.',
      'Two claims that say opposite things cannot both be right, and Islam itself does not say that every way is right (Quran 3:85).',
      'Jesus said that no one comes to the Father except through him (John 14:6).',
      'So if what Jesus said is true, the kindest thing a Christian can do is to tell a Muslim friend about him.',
    ],
    traps: [
      [
        { text: 'Islam and Christianity say the same things about Jesus, and differ only in how they worship God.', why: 'Muslims do honor Jesus. But on who he is and whether he died and rose, the two say opposite things.' },
        { text: 'Islam and Christianity say opposite things about everything, and have no belief at all in common.', why: 'Overstated. Both believe in one God who is holy, and to whom we will answer. The step names where they part.' },
        { text: 'Islam and Christianity say opposite things about food, fasting and prayer, and that is what divides them.', why: 'Those are not the heart of it. The lesson says that the most important question is who Jesus is.' },
      ],
      [
        { text: 'Two claims that say opposite things can both be right for those who hold them, and the Quran teaches this too (Quran 3:85).', why: 'Quran 3:85 says that a religion other than Islam will not be accepted. Both faiths say that not every way can be right.' },
        { text: 'Two claims that say opposite things must both be wrong, so neither Islam nor Christianity can be right (Quran 3:85).', why: 'It does not follow. If two claims are opposite, both cannot be right, but one of them may be.' },
        { text: 'Two claims that say opposite things cannot both be right, so the older of the two must be the true one.', why: 'The first half is right, but age settles nothing by itself. Which claim is true has to be examined.' },
      ],
      [
        { text: 'Jesus said that he was one way to the Father among many (John 14:6).', why: 'He said the opposite in this verse: no one comes to the Father except through him.' },
        { text: 'The apostles said that Jesus is the only way to the Father, but he did not say so himself.', why: 'He did say so himself, in John 14:6. The apostles said the same after him (Acts 4:12).' },
        { text: 'Jesus said that anyone who honors him as a prophet will come to the Father (John 14:6).', why: 'He asked for more than honor. He said that no one comes to the Father except through him.' },
      ],
      [
        { text: 'So what Jesus said must be true, since telling a Muslim friend about him is the kindest thing a Christian can do.', why: 'This turns the reasoning around. Kindness does not make a claim true. If the claim is true, then telling it is kind.' },
        { text: 'So if what Jesus said is true, a Christian should keep on about it, even when a Muslim friend asks to leave it there.', why: 'The lesson says that if a friend wants to leave it there, you will, and nothing changes between you.' },
        { text: 'So if what Jesus said is true, it is kinder to say nothing, because a Muslim friend might be hurt by it.', why: 'If it is true, silence is not kind. You would want a friend to warn you if you were in danger.' },
      ],
    ],
  },
  {
    topicId: 'sunni-overview',
    heading: 'Can agreement settle the truth?',
    steps: [
      'Sunni scholars hold that when the qualified scholars of a generation agree on a matter, their agreement is binding and protected from error.',
      'In practice this is the agreement of Sunni scholars with one another, because the Shia and others are left out.',
      'Sunni scholars agree that Jesus was not crucified (Quran 4:157), against every first-century source that speaks of his death.',
      'So a community can agree and still be wrong, and what it agrees on has to be tested by evidence from outside it.',
    ],
    traps: [
      [
        { text: 'Sunni scholars hold that whatever most ordinary Muslims believe at any time is binding, whether or not the scholars have agreed on it.', why: 'The rule is about the agreement of the qualified scholars of a generation, not a count of what ordinary Muslims believe.' },
        { text: 'Sunni scholars hold that their agreement is good advice, but that it binds no one and may well turn out to be mistaken.', why: 'Too weak. Consensus is one of the four Sunni authorities. If it claimed so little, there would be nothing to test.' },
        { text: 'Sunni scholars hold that their agreement stands above the Quran and can overrule what the Quran says.', why: 'Consensus is named third, after the Quran and Muhammad’s example. Sunnis would not recognize this as their view.' },
      ],
      [
        { text: 'In practice this is the agreement of all Muslims, because Sunni and Shia scholars are counted together.', why: 'This is the step turned around. The lesson says that the Shia and others are left out.' },
        { text: 'In practice this agreement does not exist, because Sunni scholars do not agree with one another on anything that matters.', why: 'Overstated. The lesson grants real agreement, on the Quran, the five prayers and the pillars.' },
        { text: 'In practice this agreement means little, because Sunni scholars took no great care over what they handed down.', why: 'The lesson says that their scholars took great care. The question here is whose agreement is counted.' },
      ],
      [
        { text: 'Sunni scholars are divided over whether Jesus was crucified, though every first-century source that speaks of his death says that he was.', why: 'They agree that he was not (Quran 4:157). If they were divided, this could not test what their agreement is worth.' },
        { text: 'Sunni scholars agree that Jesus was not crucified (Quran 4:157), and the first-century sources that speak of his death are divided.', why: 'The lesson says that every one of those sources is against them. If the sources were divided, no error would be shown.' },
        { text: 'Christians agree among themselves that Jesus was crucified, and their agreement outweighs that of Sunni scholars.', why: 'The lesson says Christians do not test truth by counting heads. The weight here is in the first-century sources, not in a rival consensus.' },
      ],
      [
        { text: 'So whatever Sunni scholars agree on is false, and a Christian can set it aside without needing to look at the evidence.', why: 'One error does not make everything else false. The lesson asks for a test, not for a dismissal.' },
        { text: 'So a community’s agreement is proof enough, provided that its scholars were careful and the agreement has lasted for centuries.', why: 'This is the claim being tested. The step before it shows a long agreement that the evidence is against.' },
        { text: 'So no one can know what happened to Jesus, because each community trusts its own scholars and leaves the others out.', why: 'It does not follow. The premises point to evidence that anyone can check, the first-century sources.' },
      ],
    ],
  },
  {
    topicId: 'sunni-companions',
    heading: 'Two founding generations compared',
    steps: [
      'The apostles failed and quarreled, and the New Testament records it and hides none of it.',
      'Their disputes were settled with words, and no apostle raised a hand against another.',
      'They held no state and commanded no army, and the deaths of James, Peter and Paul are well attested.',
      'The companions, by contrast, won an empire, and leading companions went to war with one another over who should rule it.',
      'So the comparison does not settle every question, but it bears on whose testimony can be trusted.',
    ],
    traps: [
      [
        { text: 'The apostles were upright in all that they did, and the New Testament has no failure of theirs to record.', why: 'The lesson says the opposite. They fled, Peter denied Jesus, and they quarreled. Christians do not claim that they were upright in themselves.' },
        { text: 'The apostles failed, but the New Testament passes over it and leaves others to tell us.', why: 'This is the step turned around. We know of their failures because the New Testament itself tells them.' },
        { text: 'The apostles quarreled so deeply over the gospel that they preached two different messages.', why: 'They did quarrel, but the lesson says that on the message itself they spoke with one voice.' },
      ],
      [
        { text: 'Their disputes were never settled, and Peter and Paul remained enemies to the end.', why: 'The lesson shows the reverse. They gave the right hand of fellowship, and Peter calls Paul “our beloved brother” (2 Peter 3:15-16).' },
        { text: 'Their disputes were settled with words, as disputes among Christians have been ever since.', why: 'Christians have killed one another, and the lesson calls it sin. The step is about the apostles alone.' },
        { text: 'They had no disputes of any weight, so nothing among them ever needed to be settled.', why: 'The quarrel over Gentile converts needed a meeting and a letter. The point is how such disputes ended.' },
      ],
      [
        { text: 'They held no state and commanded no army, and the deaths of all of the apostles are equally well attested.', why: 'Overstated. The lesson says that the traditions about most of the others are later and less sure.' },
        { text: 'They suffered for their message, and that by itself is enough to prove that the message was true.', why: 'Too strong. The lesson says only that what they suffered bears on whose testimony can be trusted.' },
        { text: 'They held no state and commanded no army, but only because they tried to win a state and failed.', why: 'Nothing in the lesson says so. Jesus had told them, “It shall not be this way among you” (Matthew 20:25-28).' },
      ],
      [
        { text: 'The companions, by contrast, were at peace with one another, and only unbelievers from outside ever shed their blood.', why: 'Companions killed companions at the Camel and at Siffin, and the caliph Uthman was killed by Muslims.' },
        { text: 'The companions, by contrast, did not believe what they handed on about Muhammad, and Sunni books admit it.', why: 'The lesson never says this. What the Sunni books record is that companions fought one another.' },
        { text: 'The companions, in the same way, quarreled over who should lead but were reconciled before any blood was shed.', why: 'Peace came after two battles and the murder of Ali. This would remove the difference that the comparison rests on.' },
      ],
      [
        { text: 'So the comparison settles the matter, and nothing that the companions handed on needs a hearing.', why: 'Overstated. The lesson says that it does not settle every question, and that a sinner can tell the truth.' },
        { text: 'So the comparison shows nothing, because the apostles and the companions alike were sinners who quarreled.', why: 'Both were sinners. But the premises show a real difference in how their disputes ended and in what they gained.' },
        { text: 'So a Christian’s trust rests on the apostles, who were the better of the two founding generations.', why: 'The lesson says that Christian trust does not rest on a best generation. It rests on Christ, whom the apostles pointed to.' },
      ],
    ],
  },
  {
    topicId: 'sunni-salafi-sufi',
    heading: 'Who decides what is an innovation?',
    steps: [
      'Salafis hold that every innovation in religion is error, and want each practice proved from the Quran and the sound hadith.',
      'Yet Sahih al-Bukhari records that Umar organized night prayers and himself called this an excellent innovation.',
      'Salafis answer that this was no innovation in religion, and Sufis make the same move for practices of their own.',
      'So the rule does not apply itself: someone has to judge where the line falls, and each stream draws it in a different place.',
    ],
    traps: [
      [
        { text: 'Salafis hold that a new practice is welcome in religion, provided that the scholars of one of the four schools of law have approved it.', why: 'This is the step turned around. Salafis are wary of following a school without evidence, and want proof from the texts.' },
        { text: 'Salafis hold that everything new is error, including new things that have nothing to do with religion.', why: 'Overstated. The watchword is about religion: a practice of faith has to be proved from the texts.' },
        { text: 'Salafis hold that most innovations in religion are error, but that the good ones among them should be kept.', why: 'Speaking of good innovation is the Sufi reply. The Salafi watchword leaves no exceptions, and that is why the next step tests it.' },
      ],
      [
        { text: 'Yet Sahih al-Bukhari records that Umar organized night prayers and that Muhammad called this an excellent innovation.', why: 'The words are Umar’s own. If Muhammad had said them, a Salafi would have proof from the Sunna.' },
        { text: 'Yet Sahih al-Bukhari records that Umar refused to organize night prayers, because that would be an innovation.', why: 'Turned around. Umar gathered the people himself and praised it, which is what makes the report hard for the rule.' },
        { text: 'Yet Sahih al-Bukhari records that the people rejected Umar’s night prayers as an innovation.', why: 'The lesson says nothing like this. The difficulty is that Umar himself called it an innovation and approved of it.' },
      ],
      [
        { text: 'Salafis answer that Umar was simply wrong, and Sufis agree with them that the night prayers should be given up.', why: 'The Salafi reply in the lesson is that the caliphs are to be followed, and that Muhammad himself had led those prayers.' },
        { text: 'Salafis have no answer about Umar at all, and Sufis are left with nothing to say for practices of their own.', why: 'Salafis do have an answer, and the lesson states it fairly. The point is that Sufis can make the same move.' },
        { text: 'Salafis answer that this was no innovation in religion, and Sufis accept the Salafi judgment on practices of their own.', why: 'Sufis defend their practices and draw the line elsewhere. If they accepted the Salafi judgment, there would be no dispute.' },
      ],
      [
        { text: 'So the rule is worthless, and a Christian should tell a Salafi that going back to the earliest sources is a mistake.', why: 'The lesson commends that principle and asks for it to be applied both ways. The trouble is only in how the rule is applied.' },
        { text: 'So the Sufis are right about devotion at the tombs of saints, and the Salafis are wrong to call it an innovation.', why: 'The premises do not take a side. They show that the line is disputed, not where it ought to be.' },
        { text: 'So the rule settles every case by itself, once a person goes straight to the Quran and the sound hadith.', why: 'The premises show the opposite. Umar’s words are in the sound hadith, and Muslims still disagree about what follows.' },
      ],
    ],
  },
  {
    topicId: 'sunni-salafi-sufi',
    heading: 'Where can assurance rest?',
    steps: [
      'In the Quran, Allah’s love is promised to those who follow: “If ye love Allah, follow me; Allah will love you” (Quran 3:31).',
      'The Sufi path is a long climb through stages, and no one can be sure of having arrived.',
      'The gospel says that God loved us first, and it points to something done: Christ died for us while we were still sinners (Romans 5:8).',
      'So Christian assurance rests on something finished and outside us, and not on how far any of us has climbed.',
    ],
    traps: [
      [
        { text: 'The Quran never speaks of Allah’s love, so a Sufi who speaks of it must have learned of it somewhere else.', why: 'It does speak of it, and calls him “the Loving” (Quran 85:14). The step is about whom that love is promised to.' },
        { text: 'In the Quran, Allah’s love is promised to everyone alike, both to those who follow him and to those who have turned away from him.', why: 'The next verse says, “Allah loveth not the disbelievers” (Quran 3:32). The promise is to those who follow.' },
        { text: 'In the Quran, Allah’s love is promised only to those who have climbed through every stage of the Sufi path under a master.', why: 'The verse speaks of those who follow, not of Sufi stages. Those belong to the next step.' },
      ],
      [
        { text: 'The Sufi path is an easy one, because Sufis are relaxed about doctrine and law.', why: 'The lesson warns against assuming this. Many Sufis are strict, and the path is a long climb.' },
        { text: 'The Sufi path is a long climb through stages, and whoever finishes it can be sure of never falling.', why: 'The lesson says that no one can be sure of having arrived. In the hadith, the Merciful turns hearts as he wills.' },
        { text: 'The Sufi path is about feelings, and what a Sufi has felt should be treated as unreal.', why: 'The lesson says not to scorn a Sufi’s experiences. The question here is whether the path can make anyone sure.' },
      ],
      [
        { text: 'The gospel says that God loved us first, and that he goes on loving us for as long as we keep drawing near to him.', why: 'This makes God’s love depend on us again, which is the very thing the step is meant to answer.' },
        { text: 'The gospel says that God loves those who have first loved him, and that Christ died for those who had begun to follow him.', why: 'Turned around. John writes, “not that we loved God, but that He loved us” (1 John 4:8-10).' },
        { text: 'The gospel says that God is loving, but it points to nothing done, and leaves each of us to find out by experience whether that love is for us.', why: 'Too weak. The gospel points to something God has done, so that the answer does not wait on what we feel.' },
      ],
      [
        { text: 'So Christian assurance rests on how strongly we feel God’s love, and it is as firm as that feeling is.', why: 'The lesson says that feelings rise and fall. The premises point away from them, to something done.' },
        { text: 'So Christians have no reason to care how they live, since nothing that any of them does can make them more sure.', why: 'It does not follow. Paul was asked this and answered no (Romans 6:1-2), and people who are forgiven much love much.' },
        { text: 'So a Sufi’s longing for God is not real, and a Christian should say this before speaking of the gospel.', why: 'The lesson says to honor that longing. The premises are about where assurance rests, not about whether the longing is real.' },
      ],
    ],
  },
  {
    topicId: 'shia-overview',
    heading: 'Can the reports prove the Imams?',
    steps: [
      'Twelvers trust a report from an Imam because they hold that the Imams were sinless and protected from error.',
      'Al-Kafi, one of the chief collections of such reports, was compiled about three hundred years after Muhammad, and Shia scholars grade the chains of much of it weak.',
      'A report in al-Kafi cannot prove the authority of the Imams, because the report itself depends on that authority.',
      'So the claim for twelve sinless Imams needs support from outside those reports, and it is fair to ask where the Quran teaches it.',
    ],
    traps: [
      [
        { text: 'Twelvers trust a report from an Imam because they hold that the Imams were prophets who brought new scripture.', why: 'Twelvers do not say this. For them prophethood ended with Muhammad, and an Imam guards and explains what was revealed.' },
        { text: 'Twelvers trust a report from an Imam only when a Sunni book such as Sahih al-Bukhari contains it as well.', why: 'A Shia does not accept Bukhari as an authority. The trust rests on who the Imams are held to be.' },
        { text: 'Twelvers trust every report in their Four Books, because they hold those books to be sound from beginning to end.', why: 'Most Twelver scholars today do not call any of these books wholly sound. Each report is weighed on its own.' },
      ],
      [
        { text: 'Al-Kafi, one of the chief collections of such reports, was written by the Imams themselves, so there is no need for anyone to ask how the reports in it were handed down.', why: 'It was compiled by al-Kulayni, who died about 941. How the reports reached him is just what has to be asked.' },
        { text: 'Al-Kafi, one of the chief collections of such reports, was compiled about three hundred years after Muhammad, and so there can be nothing true in it at all.', why: 'A late date raises a question, but it does not make every report false. The lesson respects the work of sifting them.' },
        { text: 'Al-Kafi, one of the chief collections of such reports, was compiled while people who had known Muhammad were still alive to correct it.', why: 'It came about three centuries later. It is of the Gospels that the lesson says this, and of people who had known Jesus.' },
      ],
      [
        { text: 'A report in al-Kafi does prove the authority of the Imams, provided that every narrator in its chain is trustworthy.', why: 'Good narrators could show what an Imam said. They could not show that he was infallible, which is what is in question.' },
        { text: 'A report in al-Kafi cannot prove the authority of the Imams, because Sunni Muslims do not accept the book.', why: 'Who accepts the book is beside the point. The trouble is that the argument runs in a circle.' },
        { text: 'A report in al-Kafi disproves the authority of the Imams, because Shia scholars grade so many of them weak.', why: 'Weak reports do not show that the Imams had no authority. The step says only that the reports cannot prove it.' },
      ],
      [
        { text: 'So the claim for twelve sinless Imams has been shown to be false, and there is no need to ask what the Quran says about it.', why: 'Too strong. A circle leaves a claim unproved, not disproved. That is why the next question is about the Quran.' },
        { text: 'So the claim for twelve sinless Imams can rest on the reports after all, as long as each believer follows a living jurist.', why: 'The jurist can err, and he weighs the same old reports. Following him does not break the circle.' },
        { text: 'So Muhammad’s family did not know his teaching, and nothing that they are said to have taught is worth hearing.', why: 'The lesson says that this is not the question. It asks how we know what the family taught.' },
      ],
    ],
  },
  {
    topicId: 'shia-overview',
    heading: 'Why weigh it for yourself?',
    steps: [
      'Shia teachers say that a believer follows a senior jurist in the practice of the law, but not in the roots of religion.',
      'Whether God has spoken, through whom, and how a person can stand before him belong to the roots and not to the law.',
      'Certainty that we inherit is not yet insight, since people born into other faiths are certain of theirs as well.',
      'So the rule of a Shia friend’s own teachers gives good reason to weigh the claims of Jesus personally, and the same rule binds a Christian.',
    ],
    traps: [
      [
        { text: 'Shia teachers say that a believer follows a senior jurist in the roots of religion, but is free in the practice of the law.', why: 'This is the step turned around. Emulation covers law. Belief in the roots has to rest on a person’s own insight.' },
        { text: 'Shia teachers say that a believer should follow no jurist at all, either in the practice of the law or in the roots of religion.', why: 'Ordinary Twelvers do follow a living jurist in the practice of the law. Only the roots are left to their own insight.' },
        { text: 'Shia teachers say that a believer who has chosen a senior jurist must follow him in everything.', why: 'Ayatollah Sistani’s own manual says that a Muslim may not follow anyone in the fundamentals of religion.' },
      ],
      [
        { text: 'Whether God has spoken, through whom, and how a person can stand before him are matters of law, which a jurist can settle.', why: 'If they were matters of law, a believer could leave them to a jurist. The lesson says that no one else can answer them for you.' },
        { text: 'Whether God has spoken, and through whom, are questions that no one can hope to answer, so they are best left alone.', why: 'The lesson says that no one can answer them for you. That is a reason to weigh them, not to leave them alone.' },
        { text: 'How to keep the practices of the faith, and how much to pay through a jurist each year, are the questions that belong to the roots of religion.', why: 'Those are matters of practice. The argument needs the questions in which a believer may not simply follow someone else.' },
      ],
      [
        { text: 'Certainty that we inherit is as good as insight, since only those who were born into the truth can be so certain.', why: 'The lesson answers this. A Sunni born in Cairo is certain, and so is a Hindu born in Varanasi.' },
        { text: 'Certainty that we inherit is a kind of pretending, so a friend who claims to be certain is not being sincere.', why: 'The lesson does not doubt the friend’s sincerity. A person can be sincerely certain and still not have looked into it.' },
        { text: 'Certainty that we inherit shows that a faith is false, since no one would have chosen it freely.', why: 'Being born into a faith does not show that it is true, and it does not show that it is false either.' },
      ],
      [
        { text: 'So the rule of a Shia friend’s own teachers gives good reason to leave the claims of Jesus to a senior jurist, who has studied for many years.', why: 'Turned around. The rule says that in the roots of religion a believer may not follow anyone.' },
        { text: 'So the rule of a Shia friend’s own teachers shows that the claims of Jesus are true, and that nothing is left to weigh.', why: 'The premises give a reason to look into the claims. They do not say what will be found.' },
        { text: 'So the rule of a Shia friend’s own teachers binds the friend, but a Christian’s faith does not need to be examined.', why: 'The lesson says that the same rule binds a Christian. A faith is not true because our parents held it.' },
      ],
    ],
  },
  {
    topicId: 'shia-imamate',
    heading: 'A root the Quran does not state',
    steps: [
      'Twelvers count the Imamate among the roots of religion, and hold that God himself appointed Ali.',
      'The Quran calls itself “an exposition of all things” (Quran 16:89), and it names people when it has a reason to.',
      'Yet it never names Ali or mentions twelve Imams, and each verse that the Shia quote needs a report from outside to show whom it means.',
      'So the case for the Imamate rests in the end on hadith, and the hadith are the very thing that Sunni and Shia dispute.',
    ],
    traps: [
      [
        { text: 'Twelvers count the Imamate as a detail of early politics, on which a believer may hold any opinion.', why: 'If it were only that, the Quran’s silence would hardly matter. Twelvers call it a root of religion.' },
        { text: 'Twelvers count the Imamate among the roots of religion, and hold that Ali was a prophet after Muhammad.', why: 'Twelvers do not say this. The Shia hold that Ali had every rank that Aaron had except prophethood.' },
        { text: 'Twelvers count the Imamate among the roots of religion, and hold that the community chose Ali.', why: 'This gives their claim away. They believe that God did not leave the community to choose its own leader.' },
      ],
      [
        { text: 'The Quran calls itself “an exposition of all things” (Quran 16:89), and it never mentions anyone of Muhammad’s time by name.', why: 'It does name some. It names Zayd to settle a question about marriage, and Abu Lahab to condemn him.' },
        { text: 'The Quran says that it leaves the roots of religion to be made known later, through the Prophet’s family.', why: 'The lesson reports nothing like this. The Quran calls itself “fully explained” (Quran 6:114), and so its silence raises a question.' },
        { text: 'The Quran does not give the number of units in prayer, so we may expect it to leave out a root of religion too.', why: 'This is the Shia reply. The lesson answers that the Quran commands prayer again and again, but never states the Imamate.' },
      ],
      [
        { text: 'Yet it names Ali only once, in a verse that does not say plainly whether he was to lead the believers after Muhammad.', why: 'It does not name him at all. The Twelver authority al-Khoei concludes that Ali’s name was never in the Quran.' },
        { text: 'Yet it never names Ali or mentions twelve Imams, because the companions who gathered the Quran are known to have cut those verses out.', why: 'The lesson does not claim this, and most leading Shia scholars reject it. Al-Khoei concludes that the name was never there.' },
        { text: 'Yet it never names Ali or mentions twelve Imams, and the Shia have no verse at all to quote in support of the Imamate.', why: 'They do quote verses, such as Quran 5:55 and 33:33. The trouble is that each needs a report to show whom it means.' },
      ],
      [
        { text: 'So the case for the Imamate rests in the end on hadith, and that is enough to show that it is false.', why: 'Too strong. A hadith may be true. The premises say only that these are in dispute, and that the Quran does not settle it.' },
        { text: 'So the case for the Imamate rests in the end on the Quran, and the hadith only repeat what its verses say plainly.', why: 'This is the conclusion turned around. The verses do not say plainly whom they mean, and need the reports to do it.' },
        { text: 'So the case for Abu Bakr is the stronger one, and a Christian should tell a Shia friend that the Sunnis were right about him.', why: 'The premises say nothing in favor of Abu Bakr. The lesson warns a Christian not to argue the Sunni case.' },
      ],
    ],
  },
  {
    topicId: 'shia-imamate',
    heading: 'Must there always be an Imam?',
    steps: [
      'The case for the Imamate argues from need: people go astray and a book can be misread, so God must always provide a sinless guide.',
      'Since 941 no one has been able to bring a question to the Imam or to receive a ruling from him.',
      'In his absence Twelvers depend on jurists who say openly that they can err and who disagree with one another.',
      'So if the community can live this long with no Imam it can consult, the argument that it cannot live without one has lost its force.',
    ],
    traps: [
      [
        { text: 'The case for the Imamate argues from need: people go astray and a book can be misread, so each generation must choose a guide for itself.', why: 'Twelvers hold the opposite. God does not leave the choice to the community, and the guide he provides is sinless.' },
        { text: 'The case for the Imamate argues from age: only a man whom God protects could stay alive for so many centuries.', why: 'The lesson sets the Imam’s age aside. The argument it tests is that people need a sinless guide.' },
        { text: 'The case for the Imamate argues from need: people go astray, and so a book from God is of no use to them at all.', why: 'Too strong. The argument is that a book alone can be misread, not that the book is useless.' },
      ],
      [
        { text: 'Since 941 the Imam has given his rulings only through four deputies, who bring him the questions of believers.', why: 'The four deputies belong to the earlier years. Since 941 there has been no way to ask him anything.' },
        { text: 'Since 941 more time has passed than any man could live, so there is no Imam to bring a question to.', why: 'The lesson says not to argue from the Imam’s age. The point is that he cannot be consulted.' },
        { text: 'Since 941 no Twelver has cared to bring a question to the Imam or to receive a ruling from him.', why: 'This is unfair to Twelvers. They have not stopped caring about him. They have had no way to reach him.' },
      ],
      [
        { text: 'In his absence Twelvers depend on jurists who are held to be sinless and who never disagree with one another.', why: 'If that were so, the need would be met. The jurists themselves say openly that they can err.' },
        { text: 'In his absence Twelvers depend on jurists who care little for the truth and mislead those who trust them.', why: 'The lesson never says this. It says that the jurists are open about being able to err.' },
        { text: 'In his absence Twelvers depend on Sunni jurists, because they have no scholars of their own to turn to.', why: 'They have their own jurists. The lesson says only that a Shia is now where a Sunni is, relying on fallible scholars.' },
      ],
      [
        { text: 'So the community has lived this long with no Imam it can consult, and that is proof that there never was a twelfth Imam at all.', why: 'Too strong. The premises are about whether an Imam is needed. Whether this one was ever born is a different question.' },
        { text: 'So if the community can live this long with no Imam it can consult, the longing for a guide who cannot fail is a foolish one.', why: 'The lesson calls that longing sound, and says that God has given such a guide in Jesus.' },
        { text: 'So the community needs an Imam more than ever, and the length of his absence is the strongest proof that God must provide one.', why: 'This assumes what is being tested. If a guide must always be there, his long absence counts against the argument.' },
      ],
    ],
  },
  {
    topicId: 'shia-sources',
    heading: 'Can perfect preservation bear the weight?',
    steps: [
      'Sunni books and early Shia books alike contain reports that the Quran once held more than it does now.',
      'Each tradition calls the other’s reports a scandal, and explains its own away.',
      'Someone who stands outside both can see that each side has a point, and has no reason to press the one side’s reports and pass over the other’s.',
      'So the claim that the Quran has been perfectly preserved cannot bear the weight that Muslims put on it.',
    ],
    traps: [
      [
        { text: 'Sunni books alone contain reports that the Quran once held more than it does now, and the Shia have none.', why: 'Al-Kafi, the chief Shia collection, has such reports too, and a Shia scholar gathered more than a thousand of them.' },
        { text: 'Sunni and Shia Muslims read two different Qurans today, and each says that the other’s is not complete.', why: 'They read the same Arabic text. The step is about old reports, not about the Quran that Muslims read now.' },
        { text: 'Sunni books and early Shia books alike prove that the first caliphs cut verses out of the Quran.', why: 'Too strong. What these books contain is reports, and the scholars of both traditions dispute them.' },
      ],
      [
        { text: 'Each tradition accepts the other’s reports as true, and is troubled only by its own.', why: 'This is the step turned around. Each side presses the other’s reports and finds a way to explain its own.' },
        { text: 'Each tradition keeps its own reports secret, so that outsiders learn of them only from the other side.', why: 'They are not secret. They stand in well-known books, and al-Khoei went through the Shia ones openly, group by group.' },
        { text: 'Neither tradition has ever tried to answer the questions that these reports raise.', why: 'Both have tried. Al-Khoei gave a long chapter to it. The step says that each answers for its own and presses the other’s.' },
      ],
      [
        { text: 'Someone who stands outside both can see that only the Sunni side has a point, and should press the Shia reports and leave the Sunni ones alone.', why: 'That would be two standards. The lesson says that the question is for both, and for the same reason.' },
        { text: 'Someone who stands outside both has no right to raise these reports, since the Bible has disputed passages too.', why: 'The lesson answers this. Our Bibles mark those passages openly, and the many manuscripts let the text be checked.' },
        { text: 'Someone who stands outside both can see at once that all of these reports are true.', why: 'Too strong. Al-Khoei judges most of the Shia chains weak, and the lesson does not say that every report is true.' },
      ],
      [
        { text: 'So the Quran that Muslims read today has been shown to be a different book from the one Muhammad recited.', why: 'Too strong. The lesson says, “I am not saying the Quran was changed.” What is weakened is the claim to certainty.' },
        { text: 'So the Shia are to blame for doubts about the Quran, and the Sunni claim of perfect preservation still stands.', why: 'The first step names Sunni books as well. The difficulty belongs to both traditions.' },
        { text: 'So no ancient book can be trusted, because all of them were copied by people who made mistakes.', why: 'The premises are about these reports. The lesson says that a text with thousands of manuscripts can be checked.' },
      ],
    ],
  },
  {
    topicId: 'shia-karbala-gospel',
    heading: 'Would God permit the cross?',
    steps: [
      'Shia Muslims hold that Husayn, a sinless Imam, was surrounded and killed, and that God had not abandoned him.',
      'The Quran says more than once that prophets were killed, so it has no rule that God always rescues his messengers.',
      'So suffering at the hands of the wicked is no sign that God is displeased with the one who suffers.',
      'So God’s honor for Jesus does not rule out the cross. If he could permit Karbala for a purpose, he could permit the cross for a greater one.',
    ],
    traps: [
      [
        { text: 'Shia Muslims hold that Husayn, a sinless Imam, was surrounded and killed because God had turned away from him.', why: 'They believe the opposite. For them his death shows his greatness, and that is why it helps in thinking about the cross.' },
        { text: 'Shia Muslims hold that Husayn, a sinless Imam, was rescued by God before his enemies could kill him.', why: 'Husayn was killed, and neither Sunnis nor Shia deny it. The argument begins from that shared ground.' },
        { text: 'Shia Muslims hold that Husayn was wrongly killed, and Sunni Muslims hold that Yazid was right to have it done.', why: 'Sunnis also regard it as a crime. And the argument needs what the Shia believe about God and Husayn.' },
      ],
      [
        { text: 'The Quran says that God has always rescued his messengers from death, so it leaves no room for the killing of a prophet.', why: 'Turned around. The Quran charges the Israelites with killing some of their messengers (Quran 2:87).' },
        { text: 'The Quran says more than once that prophets were killed, and it says plainly that Jesus was one of them.', why: 'It does not say that of Jesus (Quran 4:157). The step is only that God has allowed his messengers to be killed.' },
        { text: 'The Quran does not say whether any prophet was ever killed, so a Muslim has to leave the question open.', why: 'It does say so, more than once. That is why the objection has no rule in the Quran to stand on.' },
      ],
      [
        { text: 'So suffering at the hands of the wicked is a sure sign that God is pleased with the one who suffers.', why: 'Too strong. The premises show that such suffering does not prove God’s displeasure. They do not make it a proof of his favor.' },
        { text: 'So suffering at the hands of the wicked is a small thing, and there is no need to grieve over Karbala.', why: 'The lesson never says this. It calls the grief real and asks Christians to weep with those who weep.' },
        { text: 'So suffering at the hands of the wicked falls only on prophets and Imams, whom God has chosen for it.', why: 'The premises say that it did fall on them, not that it falls on no one else.' },
      ],
      [
        { text: 'So God’s honor for Jesus does not rule out the cross, and that by itself is enough to prove that Jesus was crucified, whatever the Quran says.', why: 'Too strong. This clears away an objection. That Jesus was crucified rests on the witnesses who reported it.' },
        { text: 'So the death of Husayn did the same work as the death of Jesus, and each of them died to take away the sins of others.', why: 'The premises compare what God permitted, not what the two deaths achieved. The lesson keeps those apart.' },
        { text: 'So God’s honor for Jesus rules out the cross after all, since he was a greater messenger than those who were killed.', why: 'This is the objection again. The Quran has no rule that God always rescues his messengers.' },
      ],
    ],
  },
  {
    topicId: 'shia-karbala-gospel',
    heading: 'What can an intercessor plead?',
    steps: [
      'God is a just judge, as Shia teaching insists, so he cannot overlook sin because someone he loves asks him to.',
      'An intercessor therefore needs something to plead that deals with the sin itself, and holiness alone does not do that.',
      'Christ pleads his own death, for he “gave Himself as a ransom for all” (1 Timothy 2:6).',
      'So Christ can do for sinners what a holy person’s request could not, and we may go straight to God through him.',
    ],
    traps: [
      [
        { text: 'God is a merciful judge, so he will overlook any sin as long as someone he loves asks him to.', why: 'This is the hope that the argument tests. A just judge cannot pass over guilt because a friend asks.' },
        { text: 'God is a just judge, as Shia teaching insists, so he does not listen at all when one person prays for another.', why: 'Too strong. The lesson says that a living friend may pray with me. The question is what can deal with guilt.' },
        { text: 'God is a just judge, which Shia teaching denies, since it expects the Imams to plead for those who love them.', why: 'Unfair and untrue. Shia teaching insists on the justice of God, and the argument builds on that shared belief.' },
      ],
      [
        { text: 'An intercessor therefore needs only to be holy and beloved of God, for God would not refuse such a person’s request.', why: 'This is the reply that the lesson answers. A holy person’s request does not deal with anyone’s guilt.' },
        { text: 'An intercessor is therefore of no help to anyone, and each of us has to stand before God alone.', why: 'The lesson says that we cannot stand before God alone, and that the instinct to look for an intercessor is a right one.' },
        { text: 'An intercessor therefore needs to have left a noble example, which will stir those who follow it to do better.', why: 'An example can stir me, the lesson says, but it cannot remove my guilt.' },
      ],
      [
        { text: 'Christ pleads his own holiness, for no one who ever lived has been nearer to God than he was.', why: 'That is still only holiness. The step has to name what deals with sin, and that is his death as a ransom.' },
        { text: 'Christ pleads his own death, and it has to be offered again whenever a person falls into sin.', why: 'The sacrifice was made once. The lesson says that it needs no renewal.' },
        { text: 'Christ pleads his own courage, for he would not bow to the powerful even when it cost him his life.', why: 'That would make him a martyr like others. What he pleads is that he gave himself as a ransom.' },
      ],
      [
        { text: 'So Christ is the best of several intercessors, and we may go to God through him or through one of the others.', why: 'Too weak. Scripture names one mediator, and he is the one with a ransom to plead.' },
        { text: 'So Christ will plead for all people alike, and it makes no difference whether or not anyone turns to him in trust.', why: 'The premises do not say this. The lesson speaks of whoever turns from sin and trusts in him.' },
        { text: 'So the Imams were not good men, and the first thing to tell a Shia friend is to stop honoring them.', why: 'It does not follow. The lesson says that your friend may honor whoever is honorable. What cannot be divided is trust.' },
      ],
    ],
  },
  {
    topicId: 'quranist-overview',
    heading: 'What the word “hadith” means',
    steps: [
      '“Hadith” is the ordinary Arabic word for a statement, a story or a piece of news, and that is how the Quran uses it.',
      'The Quran uses that word for the story of Moses (Quran 20:9) and even for itself (Quran 39:23).',
      'When Quran 45:6 was recited there were no hadith collections to condemn, and it rebukes people who would not believe the Quran.',
      'So the word in that verse is not a judgment on later reports of what Muhammad said and did.',
    ],
    traps: [
      [
        { text: '“Hadith” is the Arabic word for a report of what Muhammad said or did, and that is how the Quran uses it throughout.', why: 'That narrow sense is the one the objection needs. The Quran uses the word for any statement, story or piece of news.' },
        { text: '“Hadith” is not in Quran 45:6 at all; translators have put “fact” or “message” there.', why: 'The word is there, and the lesson grants it. “Fact” and “message” are how two translators put it into English.' },
        { text: '“Hadith” is an Arabic word for a false report, so the Quran uses it only of things that people should reject.', why: 'The word itself carries no blame. It is the ordinary word for a statement or a story.' },
      ],
      [
        { text: 'The Quran uses that word only when it warns people against reports handed down by men.', why: 'It is the other way round. The story of Moses and the Quran’s own account of itself are not warnings.' },
        { text: 'The Quran uses one word for the story of Moses and for itself, and keeps “hadith” for what it condemns.', why: 'It is the same word in all these places. That is why the word alone cannot be a condemnation.' },
        { text: 'The Quran tells the story of Moses, and it says of itself that it is “fully explained” (Quran 6:114).', why: 'True, but beside the point. The step is about where else the word “hadith” is used.' },
      ],
      [
        { text: 'When Quran 45:6 was recited people already trusted hadith collections, and it rebukes them for reading these beside the Quran.', why: 'The great collections were compiled about two hundred years after Muhammad. The verse had none to rebuke.' },
        { text: 'Quran 45:6 was a warning for later generations, so that they would know the books of hadith when they appeared.', why: 'That is the reply the lesson answers. The Quran does not use the word consistently for a class of religious reports.' },
        { text: 'When Quran 45:6 was recited every report about Muhammad was still accurate, so the verse had nothing to rebuke.', why: 'The lesson never says so. The point is that there were no collections yet, not that every report was true.' },
      ],
      [
        { text: 'So the hadith must be accepted as a second source of religion, and Quran-only Muslims are wrong to doubt them.', why: 'Far too much. The lesson still calls the hadith historically weak. Only this one proof from a word has failed.' },
        { text: 'So Quran-only Muslims have nothing in the Quran to support their view.', why: 'The argument deals with one word. The lesson points to a stronger form of their case, in Quran 6:114.' },
        { text: 'So the verse condemns every kind of statement and story, the reports about Muhammad among them.', why: 'The Quran uses the same word of itself, so the verse cannot be condemning everything called hadith.' },
      ],
    ],
  },
  {
    topicId: 'quranist-overview',
    heading: 'The number code that undoes itself',
    steps: [
      'Rashad Khalifa said that his number 19 code proved the Quran divine and guarded it against the smallest change.',
      'To make his counts come out he removed two verses (Quran 9:128-129), and called them false insertions.',
      'If those verses were false, every Muslim who recited surah 9 for thirteen centuries recited words of men as the word of God.',
      'So the code that was meant to prove the book perfect ends by saying that it was corrupted.',
    ],
    traps: [
      [
        { text: 'Quran-only Muslims agree that the number 19 code proves the Quran divine and guards it against the smallest change.', why: 'Many of them reject the code. The argument is about Khalifa’s claim, not about all who follow the Quran alone.' },
        { text: 'Rashad Khalifa said that his number 19 code was a curious pattern, though not a proof of anything.', why: 'Too weak. He claimed a proof that the book was divine and guarded, and that claim is what the argument tests.' },
        { text: 'The Quran says that the number 19, in its letters, words and verses, guards it against the smallest change.', why: 'In its setting “Over it are nineteen” (Quran 74:30) is about the keepers of Hell. The code was Khalifa’s claim.' },
      ],
      [
        { text: 'When his counts did not come out he gave up the code, and kept the two verses he had doubted (Quran 9:128-129).', why: 'He did the reverse. He kept the code and gave up the verses.' },
        { text: 'When his counts did not come out he translated two verses (Quran 9:128-129) in a new way.', why: 'He went further than translation. He took the verses out of the Quran and called them false insertions.' },
        { text: 'His counts came out without any change to the text, though he had doubts about two verses in surah 9.', why: 'With those two verses in place the counts did not come out. That is why he removed them.' },
      ],
      [
        { text: 'If those verses were false, God had guarded the Quran all along, because the code would one day show them up.', why: 'That is a follower’s reply. For thirteen centuries false words would still have been recited as God’s word.' },
        { text: 'If those verses were false, then most of the other verses that Muslims recite must be the words of men as well.', why: 'Two false verses would not show that. The step needs only what was recited in surah 9.' },
        { text: 'If those verses were genuine, every Muslim who recited surah 9 for thirteen centuries was reciting it correctly.', why: 'This takes up the other possibility. The argument asks what follows from Khalifa’s claim that they were false.' },
      ],
      [
        { text: 'So the Quran was corrupted, and a Christian can use Khalifa’s counts as evidence of it.', why: 'The lesson does not trust his counts. The argument shows where his claim leads, not that the verses are false.' },
        { text: 'So the code shows that the Quran is guarded, since it exposed the false verses as it was meant to do.', why: 'This runs in a circle. The code is trusted because the Quran fits it, and the Quran is changed to fit the code.' },
        { text: 'So no Quran-only Muslim can say that God has guarded the Quran.', why: 'Many of them reject Khalifa’s code and his deleted verses. The argument reaches only those who accept his code.' },
      ],
    ],
  },
  {
    topicId: 'quranist-answering',
    heading: 'Obeying a messenger without a record',
    steps: [
      'The Quran tells believers to obey the Messenger, accept his rulings and follow his “good example” (Quran 33:21).',
      'A judge gives rulings and an example is a life, and neither is the same thing as reciting a text.',
      'On the Quran alone, a reader has no record of his rulings and almost nothing of his example.',
      'So without a reliable record of him, these verses command something that can no longer be done.',
    ],
    traps: [
      [
        { text: 'The Quran tells believers to obey Allah alone, and it never sets a second name beside his.', why: 'The reverse is true. “Obey Allah and the messenger” (Quran 3:32) sets a second name beside his, and it is said again and again.' },
        { text: 'The Quran tells believers to obey the hadith, the later reports of the Messenger’s rulings and his “good example.”', why: 'The Quran names the Messenger, not the later reports. That a record is needed has to be argued, not assumed.' },
        { text: 'The Quran tells believers that the Messenger’s only duty was to deliver the message (Quran 5:99).', why: 'The Quran does say this, but it is the reply being answered. It leaves out his rulings and his example.' },
      ],
      [
        { text: 'A judge gives rulings and an example is a life, and a reader has both of them whole when the text is recited.', why: 'This turns the step round. If reciting were enough, the commands would ask for nothing beyond the Book.' },
        { text: 'To obey a messenger is the same thing as to obey the message that he was sent to deliver.', why: 'That is the Quran-only reply. But then the command to obey the messenger would add nothing to the command to obey Allah (Quran 4:59).' },
        { text: 'A judge and an example serve one generation, so these commands ended when Muhammad died.', why: 'The lesson weighs this reply. The example is “for anyone who seeks Allah and the Last Day” (Quran 33:21).' },
      ],
      [
        { text: 'On the Quran alone, a reader has a full record of his rulings, though very little of his early life.', why: 'The lesson says the rulings are missing too. If they were all there, the commands could still be obeyed.' },
        { text: 'On the Quran alone, a reader finds nothing whatever about anything that Muhammad did.', why: 'Too strong. The Quran does mention some of his conduct, and often corrects him, as with the blind man (Quran 80:1-2).' },
        { text: 'On the Quran alone, a reader can see that all the reports of his rulings were invented.', why: 'The Quran says nothing of the kind. The step is about what the Book leaves out, not about who made up reports.' },
      ],
      [
        { text: 'So the hadith must be a reliable record of him, since God would not command what cannot be done.', why: 'The steps show that a record is needed, not that the hadith supply it. The lesson agrees that they are weak.' },
        { text: 'So the Quran contains no command that a Quran-only Muslim is able to obey today.', why: 'Too wide. The argument is only about the commands to obey the Messenger and to imitate him.' },
        { text: 'So the first Muslims knew no more of his rulings and example than a reader of the Quran knows now.', why: 'They had a living guide. It is the later generations who have less than they had.' },
      ],
    ],
  },
  {
    topicId: 'ahmadiyya-overview',
    heading: 'Testing a prophet by his predictions',
    steps: [
      'Scripture says that when a prophet’s message does not come true, the LORD has not spoken it (Deuteronomy 18:21-22).',
      'Ahmad published many predictions as proofs of his mission, so this is a test that he invited.',
      'He announced that any other man who married Muhammadi Begum would die within two and a half years, and that God would bring her to him “in any event.”',
      'The man who married her was still living years after Ahmad’s own death, and Ahmad never married her.',
      'So by the Bible’s test, this was a message that the LORD had not spoken.',
    ],
    traps: [
      [
        { text: 'Scripture says that a true prophet is known by the great signs and wonders that he is able to show (Matthew 24:24).', why: 'That verse warns that false prophets will show great signs. This test asks whether the message comes true.' },
        { text: 'Scripture says that a prophet is to be believed when some of the things he foretold have come about.', why: 'Too weak. The test asks whether the message failed, not whether some part of it happened.' },
        { text: 'Scripture says that God never withdraws a judgment once a prophet has announced it.', why: 'The lesson grants the opposite. God relents when people repent (Jeremiah 18:7-8).' },
      ],
      [
        { text: 'Ahmad’s critics chose his predictions as the test, though he himself never rested his mission on them.', why: 'It was the other way round. He staked his mission on his predictions and published them as proofs.' },
        { text: 'Ahmad taught that Islam must be spread by argument alone, so this is a test that he invited.', why: 'He did teach that, but it does not lead to this test. He invited it by offering predictions as proofs.' },
        { text: 'Ahmad published his predictions as private guesses, and did not say that they came from God.', why: 'He said that God spoke to him and gave him knowledge of future events. That is why the test applies.' },
      ],
      [
        { text: 'He announced that Muhammadi Begum’s father would die within three years if she were married to anyone else but him.', why: 'True, and the father did die. The test turns on what did not happen: the husband’s death and the marriage.' },
        { text: 'He warned that Muhammadi Begum’s husband might come to harm one day, but he named no time and promised nothing about the marriage.', why: 'He said far more than this. He named two and a half years, and wrote that God would bring her to him.' },
        { text: 'He hoped to marry Muhammadi Begum, but he did not claim that God had told him anything about it.', why: 'He said that God had told him to ask for her hand. A private hope would not be a prophet’s message.' },
      ],
      [
        { text: 'The man who married her died within the time that Ahmad had named, but the marriage to Ahmad still did not take place.', why: 'He did not die. He was still living, and still married to her, years after Ahmad’s death in 1908.' },
        { text: 'The man who married her took the pledge and joined the movement, so the warning no longer applied to him.', why: 'Nothing in the community’s own account says that he ever took the pledge, and he kept his wife all his life.' },
        { text: 'The man who married her later spoke of Ahmad with respect, and members of the family joined his community.', why: 'True, but the prediction was about his death and the marriage. Respect does not make either of them happen.' },
      ],
      [
        { text: 'So Ahmad set out to deceive people, and nothing that he wrote can be true.', why: 'The test asks whether God had spoken, not why a man said so. The lesson speaks of him without contempt.' },
        { text: 'So part of the message came true, and that is enough to show that the LORD had spoken it.', why: 'The father’s death did come about. But Scripture does not ask whether some of the words came true.' },
        { text: 'So this was a warning that God withdrew, as he spared Nineveh when it turned from its violence.', why: 'The husband never gave up what the warning was against. And the promise of the marriage was no warning at all.' },
      ],
    ],
  },
  {
    topicId: 'ahmadiyya-overview',
    heading: 'Who was promised to return',
    steps: [
      'When Jesus was taken up, the angels said that “this same Jesus” would come back in the same way he had gone (Acts 1:11).',
      'Jesus said that his coming would need no announcement, since it will be like lightning that lights the sky from east to west.',
      'Ahmad did not say that he was Jesus in person, but a man who came with his spirit and character.',
      'So Ahmad’s coming was not the return that Jesus and the angels described.',
    ],
    traps: [
      [
        { text: 'When Jesus was taken up, the angels said that another would come in his spirit and character, as John came for Elijah.', why: 'That is the Ahmadi view, not the angels’ words. They promised “this same Jesus,” returning as he went.' },
        { text: 'Malachi promised that Elijah would be sent, and Jesus said that John the Baptist fulfilled the promise.', why: 'True, but it is about Elijah. Malachi did not say how he would come. The step needs what was said of Jesus.' },
        { text: 'When Jesus was taken up, the angels told the disciples in which land they should look for him again.', why: 'They named no land. They said who would return, and how: “this same Jesus,” in the way he had gone.' },
      ],
      [
        { text: 'Jesus said that his message would spread across the world like lightning, and that this would be his return.', why: 'That is the Ahmadi reading. Then his warning would protect no one from a claimant whose following is growing.' },
        { text: 'Jesus said that he would come quietly at first, and that those who had found him would then announce it to the rest of the world.', why: 'This is the reverse. He told his people not to believe those who announce that the Christ is here or there.' },
        { text: 'Jesus said that great signs would show his people which of the claimants they should believe.', why: 'He said that false christs and false prophets would show great signs. Signs alone cannot settle it.' },
      ],
      [
        { text: 'Ahmad said that he was Jesus in person, born a second time in a village of the Punjab.', why: 'He did not mean that. Answer what he taught: Jesus was dead, and he had come with his spirit and character.' },
        { text: 'Ahmad said that he was a prophet with a new law and a new scripture, and greater than Muhammad himself.', why: 'He said that he was a prophet under Muhammad, with no new law or scripture. And this step is about his claim to be the Messiah.' },
        { text: 'Ahmad said that he was a reformer of Islam, and never that he was the Promised Messiah.', why: 'He announced both. Even the Lahore branch calls him the promised Messiah, and that is the claim in question.' },
      ],
      [
        { text: 'So no promise in the Bible is ever fulfilled by someone who comes in the spirit of another person.', why: 'Too wide. John the Baptist did fulfill the promise of Elijah. These steps are about the return of Jesus.' },
        { text: 'So Ahmad may still be the one who was promised, if his followers show good fruit.', why: 'The steps are about who returns, and how. Good fruit does not turn another man into “this same Jesus.”' },
        { text: 'So Jesus is alive today, and the grave in Kashmir cannot be his.', why: 'That needs the evidence that he died and rose, which the next lesson takes up. These steps are about a promise.' },
      ],
    ],
  },
  {
    topicId: 'ahmadiyya-jesus-in-india',
    heading: 'The trouble with a survivor',
    steps: [
      'A man who had survived flogging, nails and a spear would have been barely alive, and needed weeks of nursing.',
      'Such a figure could never have given the disciples the impression that he was the conqueror of death.',
      'Yet that is the impression they had, and within weeks they were preaching in Jerusalem that God had raised him.',
      'So the idea that Jesus only fainted does not explain what his disciples believed and preached.',
    ],
    traps: [
      [
        { text: 'A man who had survived flogging, nails and a spear could have recovered in the tomb between Friday and Sunday.', why: 'He would have been without water or care all that time. A survivor of crucifixion needs weeks of nursing.' },
        { text: 'No one has ever lived through a crucifixion, so there is no need to ask what a survivor would look like.', why: 'Josephus tells of a man who did. The argument supposes a survivor, and asks what the disciples would have seen.' },
        { text: 'A man who had died on a cross was wrapped in linen with spices and laid in a tomb.', why: 'True of Jesus’ burial, but this step supposes that he had not died, and asks what state he would be in.' },
      ],
      [
        { text: 'Such a figure could have persuaded the disciples, as long as he stayed in hiding and saw only a few of them.', why: 'No one who sees a man in that state concludes that death is defeated. And he was seen by more than five hundred at once.' },
        { text: 'Such a figure could never have traveled as far from Jerusalem as Kashmir.', why: 'That may be a fair doubt, but the step is about what the disciples would have believed when they saw him.' },
        { text: 'Such a figure would have moved the disciples to pity, and their pity would have grown into faith in a risen Lord.', why: 'Pity for a wounded man is not the belief that death has been beaten. That is the belief to be explained.' },
      ],
      [
        { text: 'Yet the disciples kept quiet about him out of fear of the authorities, as people do when they are protecting a fugitive.', why: 'They did the opposite. They told the very rulers who had condemned him that God had raised him.' },
        { text: 'Yet that is what later Christians believed, though the first disciples had never said so.', why: 'The first disciples said so themselves, in Jerusalem, within weeks. The creed that Paul received is early as well.' },
        { text: 'Yet the disciples were terrified at first, and thought that they were seeing a spirit.', why: 'True of the first moment, but the step needs what they came to believe and went on to preach.' },
      ],
      [
        { text: 'So Jesus rose from the dead, and there is no other explanation that anyone could ever put forward.', why: 'This goes further than the steps. They remove one explanation, the faint. They do not weigh every other.' },
        { text: 'So the disciples made up the story of the resurrection to protect Jesus.', why: 'The steps say what they were convinced of, not that they made it up. And their preaching would have put a fugitive in danger.' },
        { text: 'So Jesus may have fainted, but the Gospels do not tell us either way.', why: 'Too weak. The steps say that a fainting survivor could not have led to what the disciples preached.' },
      ],
    ],
  },
  {
    topicId: 'ahmadiyya-jesus-in-india',
    heading: 'Whose story is Yuz Asaf’s?',
    steps: [
      'David Marshall Lang found that the passages quoted about Yuz Asaf come almost word for word from an Arabic book.',
      'That book is the life of the Buddha retold for Muslim readers, and its hero’s name is the Buddhist title Bodhisattva.',
      'The older writings that Ahmad cited speak of a prince or prophet called Yuz Asaf, and do not call him Jesus.',
      'So the story of Yuz Asaf is the Buddha’s story, and it is no evidence that Jesus died in Kashmir.',
    ],
    traps: [
      [
        { text: 'David Marshall Lang found that the passages quoted about Yuz Asaf come almost word for word from the four Gospels.', why: 'The story has no Galilee, no Mary, no twelve disciples and no cross. It came from an Arabic book, not the Gospels.' },
        { text: 'David Marshall Lang found that the passages quoted about Yuz Asaf were first written by Ahmad himself.', why: 'They are far older. Ibn Babawayh has them in the tenth century. What Ahmad added was the name of Jesus.' },
        { text: 'David Marshall Lang found that Notovitch’s tale and the story of Yuz Asaf are one and the same.', why: 'Notovitch’s tale is a separate one, and it contradicts Ahmad’s. This step is about where the Yuz Asaf passages come from.' },
      ],
      [
        { text: 'That book is the life of Jesus retold for Buddhist readers, who gave him the title Bodhisattva because they honored him.', why: 'A defender may say so, but look at the story: a palace, a hermit, a prince who gives up his throne. That is the Buddha.' },
        { text: 'That book was read in Christian Europe as well, as the tale of Barlaam and Josaphat.', why: 'True, but it shows only how far the tale traveled. The step has to say whose life it tells.' },
        { text: 'That book is an old history of Kashmir, which tells how a foreign prophet came to be buried in Srinagar.', why: 'It is an Arabic retelling of the life of the Buddha. The Kashmiri history that Ahmad cited is a different work.' },
      ],
      [
        { text: 'The older writings that Ahmad cited call the man in the tomb Jesus, and give Yuz Asaf as another name for him.', why: 'They do not call him Jesus at all. It was Ahmad who reasoned that the man must be Jesus.' },
        { text: 'The older writings that Ahmad cited do not mention any prince or prophet called Yuz Asaf.', why: 'They do speak of him. What they never say is that he was Jesus, and that is the point.' },
        { text: 'Some local people were said to call it the grave of Isa, so the older writings must have meant Jesus too.', why: 'What some people were said to call the tomb in Ahmad’s day cannot tell us what older writings meant.' },
      ],
      [
        { text: 'So the story of Yuz Asaf shows that Jesus never left his own land in the years after the crucifixion.', why: 'A story about someone else shows nothing about where Jesus went. The steps only remove this piece of evidence.' },
        { text: 'So the story of Yuz Asaf shows that it is the Buddha who lies buried in Srinagar.', why: 'The steps trace a story, not a body. Lang even suggested that Kashmir was a confusion with another place.' },
        { text: 'So the story of Yuz Asaf may be about the Buddha in part, and about Jesus in part.', why: 'Nothing in the steps points to Jesus. The name and the story attached to it are both the Buddha’s.' },
      ],
    ],
  },
  {
    topicId: 'noi-overview',
    heading: 'What good fruit can show',
    steps: [
      'The Nation has helped men become sober, disciplined and self-respecting, and a Christian should honor that.',
      'Malcolm X kept every bit of that discipline after he had stopped believing the Nation’s doctrine.',
      'Jesus said that many who did mighty works in his name would hear, “I never knew you” (Matthew 7:21-23).',
      'So clean living shows that discipline works, but it cannot show that Fard was God.',
    ],
    traps: [
      [
        { text: 'The Nation has helped men become sober and disciplined, and that settles what to think of its doctrine.', why: 'The first half is right. The second assumes the very thing in question, whether good fruit settles the doctrine.' },
        { text: 'The Nation went into prisons only to win members, and a Christian has no reason to honor what it did there.', why: 'That is unfair. The lesson begins by honoring the good that was done, and admits that many churches ignored the prisons.' },
        { text: 'The Nation never truly changed anyone’s life, whatever its members may say.', why: 'The lesson says that it did. Grant the good gladly, and then ask what it can show.' },
      ],
      [
        { text: 'Malcolm X gave up most of that discipline after he had stopped believing the Nation’s doctrine.', why: 'He kept every bit of it. That is what shows that the discipline and the doctrine can be separated.' },
        { text: 'Malcolm X kept every bit of that discipline because he never stopped believing the Nation’s doctrine.', why: 'He did stop. He left the Nation in 1964 and embraced Sunni Islam, and the discipline stayed with him.' },
        { text: 'Malcolm X said that Elijah Muhammad’s teaching had rescued him in prison.', why: 'True, and he never denied the debt. But the step has to show the discipline standing without the doctrine.' },
      ],
      [
        { text: 'Jesus said that you know a tree by its fruit, so a changed life proves the teaching that is behind it.', why: 'He said it as a warning about prophets (Matthew 7:15-16), and went on to say that mighty works are not enough.' },
        { text: 'Jesus said that mighty works are always a sign of a false prophet, however good they seem to those who see them.', why: 'Too strong. He said that such works do not show that a man belongs to him, not that they are always false.' },
        { text: 'Jesus said that some leaders lay heavy loads on others and will not “lift a finger to move them” (Matthew 23:4).', why: 'True, but that is about leaders who do not live by their own rules. This step is about what mighty works can show.' },
      ],
      [
        { text: 'So clean living shows nothing at all, and the good that the Nation did is best not mentioned.', why: 'The argument grants that discipline works, and honors it. It says only that this does not prove the claim about Fard.' },
        { text: 'So Fard was a deceiver, who used good works to win people over.', why: 'These steps do not judge his motives. They show only that changed lives cannot settle who he was.' },
        { text: 'So the men whom the Nation helped would have been better off without it.', why: 'The help was real, and nothing here denies it. The question is whether the doctrine is true.' },
      ],
    ],
  },
  {
    topicId: 'noi-overview',
    heading: 'Where the conversation should begin',
    steps: [
      'The Nation teaches that Allah appeared in the person of Wallace D. Fard, and that Elijah Muhammad is his Messenger.',
      'So a member’s authority is the teaching of Elijah Muhammad and Louis Farrakhan, and not the hadith that Sunnis trust.',
      'What he does know, often very well, is the Bible, because the Nation’s ministers preach from it constantly.',
      'So the place to meet a member of the Nation is the Bible, and not arguments built on Bukhari.',
    ],
    traps: [
      [
        { text: 'The Nation teaches the same things about Allah and Muhammad that Sunnis do, but teaches them to black Americans.', why: 'Sunni Muslims do not hold that Allah appeared as a man. That difference is what changes the conversation.' },
        { text: 'The Nation teaches that Fard was a prophet like Muhammad of Arabia, sent by Allah to the black people of America.', why: 'It says more than that: Fard was Allah himself, in person. Elijah Muhammad is the one it calls the Messenger.' },
        { text: 'Everyone who sells The Final Call is certain that Allah appeared in Detroit.', why: 'Some value the discipline and have hardly thought about the doctrine. This step is about what the Nation teaches.' },
      ],
      [
        { text: 'So a member’s authority is the hadith of Bukhari and Muslim, as it is for Sunni Muslims.', why: 'Quoting Bukhari to him is like quoting it to a man who has never heard of it.' },
        { text: 'So a member’s authority is the teaching of Warith Deen Mohammed, who led the movement after his father Elijah Muhammad died.', why: 'He rejected the teaching that Fard was God. Farrakhan re-founded the Nation on Elijah Muhammad’s teachings.' },
        { text: 'So a member has no authority but his own feelings, and there is no teaching of the Nation to ask him about.', why: 'The teaching is in print, in the Muslim Program and Message to the Blackman in America. You can ask him about it.' },
      ],
      [
        { text: 'What he does know is that the Bible is a false book, which the Nation’s ministers will not use.', why: 'They use it constantly. The Nation says that it has been tampered with and must be reinterpreted, not thrown away.' },
        { text: 'What he does know, often very well, is the Quran, which the Nation reads in the same way as other Muslims do.', why: 'The Nation reads the Quran as prophecy about black people in America. Other Muslims do not read it so.' },
        { text: 'What he does know of the Bible is of no use, because he learned it from the Nation’s ministers.', why: 'The lesson draws the opposite conclusion. He often knows the Bible very well, and that is where to meet him.' },
      ],
      [
        { text: 'So the first thing to ask a member of the Nation is how anyone could believe the story of Yakub.', why: 'The lesson says not to begin there. Nothing in these steps leads to it, and it will sound like mockery.' },
        { text: 'So what Christians have learned about Sunni Islam is mistaken, since it does not fit a member of the Nation.', why: 'It is aimed at what Sunni Muslims hold. It misses him because he holds something else, not because it is wrong.' },
        { text: 'So a member of the Nation already reads the Bible as Christians do, and needs only to hear it quoted.', why: 'Too strong. The Nation reads the Bible on its own terms, with Elijah Muhammad as the interpreter.' },
      ],
    ],
  },
  {
    topicId: 'noi-answering',
    heading: 'Who holds the slave trader responsible?',
    steps: [
      'The story of Yakub says that white people were bred as a race of devils and are wicked by nature.',
      'If people are bred to be wicked, they cannot help what they do, as no one blames a snake for biting.',
      'On the Bible’s view the slave trader was made in the image of God, knew better, and will answer to God for what he did.',
      'So the story of Yakub excuses the people it accuses, and the Bible holds them fully responsible.',
    ],
    traps: [
      [
        { text: 'The story of Yakub says that white people chose to do evil once they had gained power over others.', why: 'The story says that they were bred that way, so that the evil is in their nature and not in a choice.' },
        { text: 'The story of Yakub says that people of every race are sinners, and that none is better than another.', why: 'That is much nearer to the Bible’s teaching. The story places wickedness by nature in one race.' },
        { text: 'The story of Yakub has no force, because the wrongs that it tries to explain never took place.', why: 'The slave trade and lynching happened. Do not dispute the facts. This step only reports the explanation.' },
      ],
      [
        { text: 'If people are bred to be wicked, they deserve the most blame of all, because the evil is in their nature.', why: 'It works the other way. What people cannot help is not their fault, as no one blames a snake for biting.' },
        { text: 'If people are bred to be wicked, others should keep away from them and live apart.', why: 'That is about where to live. The argument needs to know whether such people can be blamed.' },
        { text: 'If people have suffered great wickedness, they will want an explanation that is equal to the facts.', why: 'True, and it shows why the story has such force. But it does not tell us who can be blamed.' },
      ],
      [
        { text: 'On the Bible’s view the slave trader was a sinner like everyone else, and so no more to blame than anyone else.', why: 'That is how the guilty change the subject. All have sinned, but the Bible holds the trader fully responsible for what he did.' },
        { text: 'On the Bible’s view the slave trader had inherited a sinful heart, and so could not have done otherwise than he did.', why: 'Then he would be excused, as in the story of Yakub. The lesson says that he knew better and could have done otherwise.' },
        { text: 'The Bible says that God has seen the affliction of his people, and heard them cry out (Exodus 3:7-8).', why: 'True and important, but it speaks of those who suffered. The step has to show why the trader is to blame.' },
      ],
      [
        { text: 'So the two accounts condemn the slave trader equally, though they describe his guilt in different words.', why: 'They do not. In one he cannot help what he does. In the other he knew better, and will answer for it.' },
        { text: 'So the Bible lets white people off, because it says that all have sinned.', why: 'That is the objection. The steps show the reverse: only a man who could have done otherwise is fully guilty.' },
        { text: 'So the story of Yakub must be false, because it would be unjust if nobody could be blamed.', why: 'The steps show what follows from the story. That a result is unwelcome does not make the story false.' },
      ],
    ],
  },
  {
    topicId: 'noi-answering',
    heading: 'Judge Christ by Christ',
    steps: [
      'Men who called themselves Christians bought, whipped and sold Africans, and preachers told the slaves that God willed it.',
      'The Bible makes it a capital crime to kidnap and sell a man (Exodus 21:16), and lists “slave traders” among the lawless.',
      'Jesus said that many who call him Lord will hear him answer, “I never knew you” (Matthew 7:21-23).',
      'So Christ is not judged by the slave-holder. The slave-holder is judged by Christ.',
    ],
    traps: [
      [
        { text: 'Men who called themselves Christians bought, whipped and sold Africans, but Arab and other Muslim traders did the same.', why: 'The lesson says not to follow this admission with “but.” What others did is no answer to this charge.' },
        { text: 'The men who bought, whipped and sold Africans had never been baptized and had nothing to do with any church.', why: 'The lesson says that they were baptized, sat in church and owned Bibles. Admit it in full before you answer.' },
        { text: 'Men who called themselves Christians owned Africans, but for the most part they treated them as brothers.', why: 'That softens what was done. They whipped them, raped them and sold their children, and it should be said.' },
      ],
      [
        { text: 'The Bible never allowed anyone to hold a slave, in Israel or outside it, and says so in both the Old Testament and the New.', why: 'The law of Moses allowed foreign slaves to be bought and kept (Leviticus 25:44-46). Do not claim too much.' },
        { text: 'The Bible tells slaves to serve well (Ephesians 6:5-9), and so it approves of the trade in Africans.', why: 'The same passage tells masters to give up threatening. And that trade rested on kidnapping, which the law punished with death.' },
        { text: 'The Bible does not mention kidnapping or slave traders, so Christians had to find out for themselves that the trade was wrong.', why: 'It mentions both. Kidnapping a man to sell him was a capital crime, and “slave traders” are listed among the lawless.' },
      ],
      [
        { text: 'Jesus said that whoever calls him Lord and does religious works in his name belongs to him.', why: 'He said the opposite (Matthew 7:21-23). Calling him Lord is not enough, and neither are religious works.' },
        { text: 'Jesus said that no one knows the day or hour of his coming (Matthew 24:36), so his followers must wait.', why: 'True, but it is about when he will come. The step is about people who call him Lord and do evil.' },
        { text: 'Jesus never said what he thought of people who use his name and do evil.', why: 'He did, and plainly. Many will point to their religious works, and he will send them away.' },
      ],
      [
        { text: 'So Christ is to be judged by the way that his followers have behaved in every age.', why: 'That is the objection itself. The steps show Christ rejecting people who use his name and do evil.' },
        { text: 'So Christians today need not speak of slavery, since those men were not true followers of Christ.', why: 'The first step is an admission, and the lesson says to let it stand. The distinction does not cancel it.' },
        { text: 'So slavery in the Muslim world was worse than slavery among Christians.', why: 'Nothing here compares the two. The steps are about Christ and those who misused his name.' },
      ],
    ],
  },
  {
    topicId: 'druze-overview',
    heading: 'Do all faiths teach one truth?',
    steps: [
      'The religions do not only give moral teaching. They also make claims about what is real, and those claims conflict.',
      'Either Jesus rose from the dead or he did not, and either we die once and face judgment or we live many lives.',
      'The Christian faith stands on the resurrection: “if Christ has not been raised, your faith is futile” (1 Corinthians 15:17).',
      'So a wisdom that leaves the resurrection out is not the same wisdom, and the faiths do not all teach one inner truth.',
    ],
    traps: [
      [
        { text: 'The religions give the same moral teaching, and what they say about what is real comes to the same thing in the end.', why: 'This is the view being answered. The claims do conflict, about one life or many, and about whether Jesus rose.' },
        { text: 'The religions have nothing at all in common, either in their moral teaching or in what they say about God.', why: 'Too strong. The lesson agrees with a Druze friend that God is one and that he requires truth and love.' },
        { text: 'The religions make claims about what is real, but there is no way to tell whether those claims conflict.', why: 'We can see that two claims conflict before we know which is right. One life and many lives cannot both be true.' },
      ],
      [
        { text: 'Jesus rose from the dead for those who believe it, and did not rise for those who do not, so both may be right.', why: 'The resurrection is a claim about an event. It happened or it did not, whoever believes it.' },
        { text: 'Either we speak the truth and care for others or we do not, and nothing else that a faith says matters much.', why: 'This sets aside the claims about what is real. The step has to give claims that cannot both be true.' },
        { text: 'Either we are born into a faith or we come to it later, and no one is to blame for the family they were born into.', why: 'Beside the point. The step needs claims about what is real on which the faiths conflict.' },
      ],
      [
        { text: 'The Christian faith stands on the moral teaching of Jesus, and it would be the same faith if he had never been raised.', why: 'Paul says the opposite. If Christ has not been raised, the faith is futile (1 Corinthians 15:17).' },
        { text: 'The Christian faith stands on the resurrection, which is a picture of an inner truth and not something that happened.', why: 'The lesson speaks of an event. Paul names the witnesses who saw him (1 Corinthians 15:3-7).' },
        { text: 'The Christian faith stands on the oneness of God, and the cross and the resurrection are only its outer shell.', why: 'Christians do confess that God is one. But Jesus himself put his death at the center of his message.' },
      ],
      [
        { text: 'So nothing that the Druze teach is true, and a Christian should make that clear to a Druze friend from the start.', why: 'It does not follow. The lesson agrees with a great deal, and begins with what the two share.' },
        { text: 'So the resurrection has been shown to have happened, and the other faiths have been shown to be false in all they say.', why: 'The premises show how much depends on the resurrection. Whether it happened has to be shown by the witnesses.' },
        { text: 'So the faiths do teach one inner truth, and a person can hold on to it and leave the resurrection out.', why: 'This is the conclusion turned around. What the Christian faith stands on cannot be left out of it.' },
      ],
    ],
  },
  {
    topicId: 'druze-overview',
    heading: 'Why begin with questions?',
    steps: [
      'Most Druze are uninitiated, and they are not taught the doctrine of their faith in any detail.',
      'A Druze does not treat the hadith as an authority, so arguments about the life of Muhammad will mostly miss.',
      'Being Druze is first of all belonging, to a people with a long history of persecution.',
      'So questions serve better than arguments: ask what being Druze means to your friend, and then listen to the answer.',
    ],
    traps: [
      [
        { text: 'Most Druze have studied their scriptures closely, but they are not permitted to say what they have read.', why: 'Most have not read them. Your friend may know less about Druze theology than the lesson has told you.' },
        { text: 'Most Druze are uninitiated, because they do not much care about being Druze.', why: 'In the Pew survey in Israel, more than nine in ten were proud of it. Uninitiated does not mean indifferent.' },
        { text: 'Most Druze are uninitiated, which shows that they are not able to think about God.', why: 'The lesson says that this is no reason to feel superior. They have not been taught the doctrine, and that is all.' },
      ],
      [
        { text: 'A Druze treats the hadith as the highest authority, so arguments about the life of Muhammad should come first.', why: 'This is the step turned around. A Druze does not treat the hadith as an authority.' },
        { text: 'A Druze shares no belief at all with a Christian, so arguments of any kind will mostly miss.', why: 'You both confess one God, and the Druze honor Jesus and prize truthful speech. The lesson begins there.' },
        { text: 'A Druze lives under Islamic law as other Muslims do, so the arguments made for Sunnis will apply in full.', why: 'The lesson says that a Druze does not live under Islamic law, and reads the Quran for an inner meaning.' },
      ],
      [
        { text: 'Being Druze is first of all a matter of doctrine, so whoever wins the argument has won the friend.', why: 'The lesson says that it is first of all belonging. That is why winning an argument may not reach a friend at all.' },
        { text: 'Being Druze is first of all a choice, made after a long testing.', why: 'The long testing is for those admitted to read the Epistles. A Druze is someone born into the community.' },
        { text: 'Being Druze is first of all belonging, so a Druze friend will have no thoughts about God or about death.', why: 'It does not follow. Every Druze knows the teaching that the soul returns, and these are good things to ask about.' },
      ],
      [
        { text: 'So a Christian should begin by explaining to a Druze friend what the Druze scriptures teach about al-Hakim.', why: 'The lesson says not to tell the Druze what they believe about this. The scholars do not all agree. Ask.' },
        { text: 'So a Christian should only ask and listen, and should never tell a Druze friend anything about Jesus or the gospel.', why: 'Too strong. Questions are the way to begin. The lesson goes on to the differences, gently and plainly.' },
        { text: 'So a Christian should keep asking until a Druze friend has told everything that the community keeps to itself.', why: 'The lesson says not to pry into what a friend is not free to tell. Ask about the person, not about the books.' },
      ],
    ],
  },
  {
    topicId: 'alawites',
    heading: 'What is said of Ali and Jesus',
    steps: [
      'By outside accounts, Alawite teaching is that God has shown himself more than once, and most fully in Ali.',
      'Christians say that the Word became flesh once, with a real birth, a real body and a real death.',
      'Jesus let Thomas call him Lord and God, while Ali, in what the wider Muslim world has handed down, speaks as God’s servant.',
      'So the two claims only look alike, and a Christian can hold the one and still question the other.',
    ],
    traps: [
      [
        { text: 'Alawite teaching, as all its members openly say, is that God became flesh once and for all, in Ali.', why: 'The teaching is secret, and is known mostly from outsiders. What they report is more than one appearance.' },
        { text: 'By outside accounts, Alawite teaching says that Ali was a brave and just man, and that he was no more than a man.', why: 'The accounts go much further. They report that Ali is treated as a manifestation of God.' },
        { text: 'By outside accounts, Alawite teaching says that souls must pass through a series of lives.', why: 'True of the accounts, but it concerns souls. The argument compares what is said of Ali with what is said of Jesus.' },
      ],
      [
        { text: 'Christians say that God took on the appearance of a man in Jesus, as a veil over the divine light.', why: 'That is an idea the apostles refused. They said that he came in the flesh. A veil cannot die for anyone.' },
        { text: 'Christians say that God appeared in one holy man after another, and last of all in Jesus.', why: 'God spoke through prophets, but he did not appear in a series of men. The Son became flesh once.' },
        { text: 'Christians say that Jesus was a great prophet and a light from God.', why: 'That is less than Christians say. If it were all, there would be nothing here to compare with what is said of Ali.' },
      ],
      [
        { text: 'Jesus never accepted any title higher than prophet, and it was only later followers who began to call him Lord and God.', why: 'Thomas said it to the risen Jesus himself, and he accepted it. The apostles, for their part, refused to be worshiped.' },
        { text: 'Ali, in what the wider Muslim world has handed down, accepts worship from others, just as Jesus accepted it from Thomas.', why: 'What is handed down shows him praying to God as God’s servant. That is one of the differences.' },
        { text: 'Ali is remembered as a brave and just man, and a Christian has no need to speak against him.', why: 'The lesson agrees. But respect for Ali does not show how the two claims differ.' },
      ],
      [
        { text: 'So the two claims are really the same, and a Christian has no ground to question what is said of Ali.', why: 'That is the objection. The steps show three differences: once, truly flesh, and what each man said of himself.' },
        { text: 'So Jesus is God, because no one has ever claimed as much for any other man.', why: 'The steps show that the claims differ, not that this one is true. That rests on what the witnesses saw.' },
        { text: 'So Alawites have no real love for God, only for Ali.', why: 'The steps compare two claims. They say nothing about anyone’s love for God, and the lesson does not judge it.' },
      ],
    ],
  },
  {
    topicId: 'alawites',
    heading: 'Friendship before questions',
    steps: [
      'The teaching is kept secret, and most Alawites have never been taught it.',
      'What outsiders know comes partly from hostile writers, and scholars judge parts of one account unreliable.',
      '“What do you people really believe?” is the question that their persecutors asked.',
      'So be a friend first, do not interrogate, and do not tell an Alawite what he believes on the strength of a book.',
    ],
    traps: [
      [
        { text: 'The teaching is kept secret, so an Alawite who says he does not know it is hiding something.', why: 'He may be telling the simple truth. Most Alawites were never taught it, and women are not taught it at all.' },
        { text: 'The teaching was a secret once, but by now most Alawites have read it in published books.', why: 'The lesson says that it is still kept secret. Your friend may know less about it than you have just read.' },
        { text: 'The teaching is passed on by initiation, and so every man in the community learns all of it.', why: 'It is passed on in stages, and most of the community’s own sons are never taught it.' },
      ],
      [
        { text: 'What outsiders know comes mostly from Alawites themselves, who have published the teaching for anyone to read.', why: 'The teaching is kept secret. The man who made it public had left the community, and he wrote as an opponent.' },
        { text: 'What outsiders know comes partly from hostile writers, so it must all be false.', why: 'Too strong. The published accounts agree on some points. They need care, which is not the same as being worthless.' },
        { text: 'What outsiders have written about the teaching is reliable, because so many different writers have studied it.', why: 'Some of them were hostile, and parts of one main account are judged unreliable. The lesson says to be careful with it all.' },
      ],
      [
        { text: '“What does Ali mean to you?” is the question that their persecutors asked.', why: 'That is a question the lesson suggests to a friend. The persecutors demanded to know what Alawites “really” believed.' },
        { text: '“What do you people really believe?” is the question that Alawites most hope a friend will ask them.', why: 'It is what their persecutors asked. Coming from an outsider, it is an interrogation and not a kindness.' },
        { text: '“Are you Muslims?” is a question that Sunni scholars have answered in different ways.', why: 'True, but it is about what others have ruled. The step explains why a question about belief can frighten an Alawite.' },
      ],
      [
        { text: 'So never speak about God with an Alawite, since any talk of faith will remind him of those who persecuted his people.', why: 'Too far. The lesson says to earn the right as a friend, and then to tell him plainly what you believe.' },
        { text: 'So study the published accounts well, and then explain to your Alawite friend what his community teaches.', why: 'This passes over the second step. The accounts need care, and he should be the one to say what he believes.' },
        { text: 'So begin with an Alawite as you would with a Sunni, from the Quran and the hadith.', why: 'Those arguments mostly miss him. He does not take the Sunni hadith as an authority, and no step here leads to them.' },
      ],
    ],
  },
  {
    topicId: 'alevis',
    heading: 'Master of hand, tongue and loins',
    steps: [
      'The Alevi rule is to be master of your hand, your tongue and your loins, and Jesus agrees that these three matter.',
      'Jesus takes the rule into the heart, where anger falls under judgment and a lustful look is already adultery.',
      'By that measure none of us is master of all three: “no man can tame the tongue” (James 3:8-10), and “all have sinned” (Romans 3:23).',
      'So more effort is not the remedy. What we need first is the mercy that God gives by grace.',
    ],
    traps: [
      [
        { text: 'The Alevi rule is to be master of your hand, your tongue and your loins, and Jesus told people to set such rules aside.', why: 'He did not. It is a fine rule, and he takes each of the three deeper.' },
        { text: 'The Alevi rule is to be master of your hand, your tongue and your loins, and a sincere person can keep it in full.', why: 'That is what the next steps put to the test. By Jesus’ teaching, none of us is master of all three.' },
        { text: 'The Alevi rule is to seek God in your own heart, and not in Mecca or Jerusalem.', why: 'That is another Alevi saying. The steps that follow are about the rule of hand, tongue and loins.' },
      ],
      [
        { text: 'Jesus makes the rule easier to keep, because God looks at the heart and not at what a person has done.', why: 'He makes it harder. The act still matters, and now the anger and the desire behind it matter too.' },
        { text: 'Jesus leaves the rule as it stands, so whoever does not steal, lie or commit adultery has nothing to fear from God.', why: 'That is the objection. Jesus goes behind the act to the anger and the desire in the heart.' },
        { text: 'Jesus takes worship away from holy places, so that people can worship “in spirit and in truth” (John 4:21-24).', why: 'True, but it is about where to worship. This step is about how deep the rule of hand, tongue and loins goes.' },
      ],
      [
        { text: 'By that measure Alevis fall short, but people who trust in grace and go to church have learned to master hand, tongue and loins.', why: 'The verse says “all.” The lesson starts with the Christian’s own heart, and admits that many churchgoers do worse.' },
        { text: 'By that measure none of us keeps the rule, and so no human being has any worth before God.', why: 'Falling short does not take away our worth. The Bible grounds that in creation: we are made in God’s image.' },
        { text: 'By that measure the saints have kept the rule, and we can reach the same station by the four gates.', why: 'The lesson asks which of them ever said that he had no sin. Only Jesus asked who could prove him guilty.' },
      ],
      [
        { text: 'So it does not matter how we live, since God forgives everyone in the end.', why: 'Grace does not do away with effort. It changes where the effort comes from. And God does not shrug at evil.' },
        { text: 'So we must try harder than before, and trust that God will see how much effort we have made.', why: 'If no one can tame even the tongue, trying harder will not make us masters of the heart. The remedy has to come from God.' },
        { text: 'So the Alevi rule is a bad one, and people would do better to live without it.', why: 'The lesson calls it a fine rule. The trouble is not in the rule but in the heart that has to keep it.' },
      ],
    ],
  },
  {
    topicId: 'alevis',
    heading: 'Do all religions say the same?',
    steps: [
      '“The path is one, the ways are a thousand and one” is sometimes stretched to mean that every religion leads to the same truth.',
      'Islam says that Jesus was not crucified, and the gospel says that his death is the only ground of forgiveness.',
      'Those two teachings contradict each other, so they cannot both be right.',
      'So the religions are not all the same road, and it is better to look honestly at the difference than to pretend it away.',
    ],
    traps: [
      [
        { text: '“The path is one, the ways are a thousand and one” was a saying about every religion in the world from the first.', why: 'In its first sense it describes the variety of practice among Alevi communities. The wider meaning is a stretch.' },
        { text: '“The path is one, the ways are a thousand and one” is a saying that Christians have to reject in every sense, even the first.', why: 'Christians too have one Lord and a great variety of languages and customs. Only the stretched sense is in question.' },
        { text: '“The path is one, the ways are a thousand and one” means that Alevis keep the same duties as Sunnis.', why: 'It does not. Alevis do not follow the Sunni hadith or Islamic law, and the saying is about their own varied practice.' },
      ],
      [
        { text: 'Islam and the gospel both teach that Jesus was crucified for our sins, though each of them puts the teaching in its own words.', why: 'Islam says that he was not crucified. The difference is about what happened, not about words.' },
        { text: 'Islam and the gospel tell the story of the cross differently, but for neither of them does much depend on it.', why: 'The gospel says that his death is the only ground of forgiveness. Everything depends on it.' },
        { text: 'Alevis and Christians both begin with love, and both care about the heart more than outward show.', why: 'True, and a good place to begin. But the step has to show whether religions ever contradict each other.' },
      ],
      [
        { text: 'Those two teachings contradict each other, so neither of them can be right.', why: 'A contradiction shows that they are not both right. It does not show that both are wrong.' },
        { text: 'Those two teachings are both right, because each people sees the one truth in its own way.', why: 'Either Jesus was crucified or he was not. That does not change with the people who tell it.' },
        { text: 'Those two teachings contradict each other, so the people who hold them can never live in peace.', why: 'It is hatred that kills, not the belief that something is true. People can disagree about the cross in peace.' },
      ],
      [
        { text: 'So the religions agree on what matters most, which is love, and the difference over the cross can be left for scholars to discuss.', why: 'The gospel says that forgiveness rests on the cross. The steps bring that difference to the center, not the edge.' },
        { text: 'So the gospel is true, and an Alevi has nothing in his tradition that is worth keeping.', why: 'The steps show that the claims differ, not which is true. And the lesson finds much to honor in what Alevis love.' },
        { text: 'So anyone who believes that one way is true will end by harming those who differ.', why: 'That is the fear behind the objection. Jesus joined his claim to a command to love enemies, and he died rather than kill.' },
      ],
    ],
  },
  {
    topicId: 'jw-understanding',
    heading: 'Is a transfusion eating blood?',
    steps: [
      'The council in Jerusalem listed blood beside food offered to idols and the meat of strangled animals (Acts 15:20).',
      'The blood that people ate came from an animal that had been killed for food.',
      'A transfusion takes no life, and blood in a vein is not digested as food but goes on doing the work of blood.',
      'So the command to abstain from blood is about eating it, and a transfusion is something different.',
    ],
    traps: [
      [
        { text: 'The council in Jerusalem listed blood among four things, and every one of the four had to do with food (Acts 15:20).', why: 'One of the four was sexual immorality. The lesson says only that the other three had to do with food.' },
        { text: 'The council in Jerusalem ruled that Gentile believers must keep the law of Moses, with all its rules about food.', why: 'The answer to that question was no. The council named four things to keep away from, not the whole law.' },
        { text: 'The council in Jerusalem spoke to Jewish believers only, so its words about blood were never meant for Gentiles.', why: 'It is the other way around. The council was asked about Gentile believers, and the four things were for them.' },
      ],
      [
        { text: 'It is wrong to kill an animal for food, and so it was wrong to eat its blood.', why: 'The Bible does not forbid the meat. It forbids eating meat “with its lifeblood still in it” (Genesis 9:4).' },
        { text: 'The blood that people ate stood for nothing, and God had never spoken about it before.', why: 'God had spoken of it to Noah and to Israel, because blood stands for life. The lesson takes that seriously.' },
        { text: 'The blood that people ate had been given freely, and the one who gave it was still alive.', why: 'That describes a transfusion, not a meal. The step has to say where the blood that people ate came from.' },
      ],
      [
        { text: 'A transfusion feeds the body as a meal does, only it goes in through a vein and not through the mouth.', why: 'That is the comparison the lesson answers. Blood in a vein is not digested. It is more like a transplanted kidney.' },
        { text: 'A transfusion does break the command about blood, but saving a life matters more than keeping what God has said.', why: 'This grants that God forbids it and then sets his word aside. The point is that the command is about something else.' },
        { text: 'A transfusion of the main parts of blood is now a matter that the Governing Body leaves to each Witness.', why: 'True since September 2026, but it tells us what the Governing Body says. The step has to say what a transfusion is.' },
      ],
      [
        { text: 'So the command to abstain from blood was a passing custom, and Christians need not think about it.', why: 'The lesson takes the command seriously and asks what it means. None of the steps says that it may be ignored.' },
        { text: 'So the command to abstain from blood shows that Witnesses do not want to obey God in this matter.', why: 'The lesson admires people who obey God at a cost. The steps are about what the command means, not about anyone’s heart.' },
        { text: 'So the command to abstain from blood allows eating it, as long as the animal was not killed for its blood.', why: 'The steps say that eating blood is the very thing the command is about. This turns it into permission.' },
      ],
    ],
  },
  {
    topicId: 'jw-understanding',
    heading: 'What can the test of fruits show?',
    steps: [
      'Jesus gave the test of fruits for telling true prophets from false ones, so it must include what they teach (Matthew 7:15-16).',
      'Good people are found in every religion, and there are bitter failures in every group.',
      'Many Mennonites have refused to bear arms since the 1500s, and they worship Jesus as God.',
      'So the refusal to go to war, though it should be honored, cannot settle who Jesus is.',
    ],
    traps: [
      [
        { text: 'Jesus gave the test of fruits so that we could count each religion’s good deeds and compare the totals (Matthew 7:15-16).', why: 'He gave it for telling true prophets from false ones. Counting deeds leaves out whether the teaching is true.' },
        { text: 'Jesus gave the test of fruits for telling true prophets from false ones, so how people live has no part in it (Matthew 7:15-16).', why: 'This goes too far the other way. The step is that teaching must be included, not that conduct drops out.' },
        { text: 'Jesus gave the test of fruits for the last judgment, so we should not try to use it on any teacher now (Matthew 7:15-16).', why: 'He gave it to his hearers so that they could tell prophets apart. The lesson uses the test and only asks for all of it.' },
      ],
      [
        { text: 'Good people are found in every religion, and so it does not matter much what a religion teaches.', why: 'The lesson reasons the other way. Because goodness is found in every religion, we still have to ask what is true.' },
        { text: 'Good people are found only where the truth is taught, and bitter failures only where it is not.', why: 'If this were so, good lives would settle the matter. The lesson says that both are found in every group.' },
        { text: 'Good people are found among the Witnesses, while the churches have little to show but bitter failure.', why: 'The lesson honors the Witnesses in the camps, and adds that some Christians stood up too and died beside them.' },
      ],
      [
        { text: 'Many Mennonites have refused to bear arms since the 1500s, so they must be God’s one true people.', why: 'This takes for granted that refusing war proves who God’s people are, which is the very thing being asked.' },
        { text: 'Many Witnesses died because they refused to bear arms, and no other group has ever refused as they did.', why: 'Their courage was real, but the last part is not so. Many Mennonites have refused to bear arms since the 1500s.' },
        { text: 'Many Christians have borne arms in war, and so the churches have no right to speak about love.', why: 'That is the charge, not a step in the answer. It says nothing about whether refusing war can settle who Jesus is.' },
      ],
      [
        { text: 'So the refusal to go to war was a mistake, and those who went to the camps suffered for nothing.', why: 'The lesson says that their refusal should be honored. The steps show only what it cannot prove.' },
        { text: 'So the refusal to go to war is the one sure mark by which God’s people can be known.', why: 'Then it would mark out the Mennonites as well, who worship Jesus as God. One mark cannot prove both to be right.' },
        { text: 'So the refusal to go to war shows that Witnesses and Mennonites believe the same about Jesus.', why: 'They share the refusal and not the belief. Mennonites worship Jesus as God, and Witnesses do not.' },
      ],
    ],
  },
  {
    topicId: 'jw-governing-body',
    heading: 'No teacher stands above the test',
    steps: [
      'The Bereans examined the Scriptures every day to see if Paul’s teaching was true, and Luke calls them noble for it.',
      'Paul told the Galatians to reject a different gospel, even if he himself or an angel from heaven should bring it.',
      'The Governing Body says that it is neither inspired nor infallible, and that it can err in what it teaches.',
      'So a Witness has every right to test the Governing Body’s teaching by the Scriptures.',
    ],
    traps: [
      [
        { text: 'The Bereans accepted what Paul taught because he was an apostle, and Luke calls them noble for their trust.', why: 'They were praised for checking. Even an apostle’s teaching was laid beside the Scriptures.' },
        { text: 'The Bereans examined the Scriptures because they had already made up their minds that Paul was wrong.', why: 'They looked to see if the teaching was true. Testing is not the same as being against someone.' },
        { text: 'The Bereans waited until the elders in Jerusalem had approved Paul’s teaching, and Luke calls them noble for their patience.', why: 'They went to the Scriptures themselves. Luke says nothing of waiting for anyone’s approval.' },
      ],
      [
        { text: 'Paul told the Galatians to reject any teacher from another group, even if the gospel that was brought was the same.', why: 'Paul’s test is the message, not the group that the teacher comes from.' },
        { text: 'Paul told the Galatians to test other teachers by the gospel, but he set the apostles above that test.', why: 'He did the opposite. “Even if we” puts himself under the test too.' },
        { text: 'Paul told the Galatians that a different gospel would do no harm if the one who brought it was sincere.', why: 'He told them to reject it, whoever brought it. Sincerity does not make a message true.' },
      ],
      [
        { text: 'The Governing Body says that it is inspired as the prophets were, and that it cannot err in what it teaches.', why: 'It says the reverse, and fairness asks us to quote it rightly: “neither inspired nor infallible.”' },
        { text: 'The Governing Body says that it can err in matters of organization, but never in matters of doctrine.', why: 'It names both. The Watchtower of February 2017 says that it can err in doctrine as well as in direction.' },
        { text: 'The Witnesses’ books gave dates that failed, and so whatever the Governing Body teaches today must be wrong.', why: 'The failed dates are a reason to test what is taught. They do not show that every teaching is false.' },
      ],
      [
        { text: 'So a Witness should stop listening to the Governing Body and trust a good pastor’s word instead.', why: 'The lesson says not to swap one authority for another. A pastor does not stand above the test either.' },
        { text: 'So a Witness should read the Bible alone and never listen to any teacher again.', why: 'The Bereans did listen to Paul, and then they checked. The steps join hearing and testing.' },
        { text: 'So a Witness may test the Governing Body’s teaching, but only by its own older books and magazines.', why: 'The Bereans tested by the Scriptures. Old magazines can show that a teaching changed, but not whether it is true.' },
      ],
    ],
  },
  {
    topicId: 'jw-new-world-translation',
    heading: 'Should “other” be added to Colossians?',
    steps: [
      'The Greek of Colossians 1:16 says that “all things” were created in Christ, and the word “other” is not there.',
      'A translator may supply “other” where it is plain that the person belongs to the group, as in Luke 13:2.',
      'In Colossians, whether Christ belongs among the created things is the very point at issue.',
      'So a translation should not settle that point for the reader by adding the word “other.”',
    ],
    traps: [
      [
        { text: 'The Greek of Colossians 1:16 has the word “other,” and most English Bibles have quietly left it out.', why: 'It is the reverse. The Witnesses’ own study Bible says that the literal Greek is “all things.”' },
        { text: 'The Greek of Colossians 1:16 is so unclear that no one can say whether the word “other” is there or not.', why: 'It is not in doubt. Even the Society’s note grants that a literal rendering is “all things.”' },
        { text: 'The 2013 edition of their Bible prints “other” in brackets, so that a reader can see it was supplied.', why: 'This is turned around. The 1984 edition had the brackets, and the 2013 edition took them away.' },
      ],
      [
        { text: 'A translator may never supply a word that is not in the Greek, not even where the meaning is plain.', why: 'This is too strict. In Luke 13:2 many Bibles have “all the other Galileans,” and nobody is misled.' },
        { text: 'A translator may supply “other” wherever the Greek has “all,” since “all” can sometimes mean “all other.”', why: '“Sometimes” is not “wherever.” It is right only where nobody doubts that the person is one of the group.' },
        { text: 'A translator may supply “other” where the plain wording would give an impression that seems mistaken.', why: 'That lets the translator’s own belief decide what the reader sees, which is what the lesson objects to.' },
      ],
      [
        { text: 'In Colossians, as in Luke, everyone agrees that the person spoken of belongs to the group.', why: 'That is so of the Galileans in Luke. Whether Christ is one of the created things is just what people disagree about.' },
        { text: 'In Colossians, the title “firstborn” shows at once that Christ is one of the created things.', why: 'That is the Witness reading. Paul’s next words give another reason for the title: all things were created in him.' },
        { text: 'In Colossians, it makes little difference to the meaning whether the word “other” is there or not.', why: 'It makes all the difference. With the word, Jesus becomes one of the created things. Without it, he made them all.' },
      ],
      [
        { text: 'So nothing in the New World Translation can be trusted, since one word has been added.', why: 'The lesson says that most of it is accurate. One bad choice shows a leaning in one place, not that all of it is false.' },
        { text: 'So the translators knew that Jesus is the Creator, and they set out to hide it from their readers.', why: 'The steps are about a word, not about motives. The lesson says that they believed the plain wording could not be right.' },
        { text: 'So the word “other” should be taken out of Luke 13:2 as well, in every Bible that has it.', why: 'The second step allows it there, because nobody doubts that the men in question were Galileans.' },
      ],
    ],
  },
  {
    topicId: 'jw-jesus-michael',
    heading: 'A title that cannot be shared',
    steps: [
      'In Isaiah, God says, “I am the first and I am the last, and there is no God but Me” (Isaiah 44:6).',
      'In Revelation, one who was dead and is now alive forever says, “I am the First and the Last” (Revelation 1:17).',
      'Only Jesus has been dead and now lives forever, so there can be no doubt that he is the speaker.',
      'This title cannot be shared, any more than two runners can both come first.',
      'So Jesus takes for himself a title that belongs to God alone.',
    ],
    traps: [
      [
        { text: 'In Isaiah, God says that he is the first and the greatest of many gods, who all came after him.', why: 'The verse says, “there is no God but Me.” A first among many would leave the title open to others.' },
        { text: 'In Isaiah, God calls the king of Israel the first and the last, because the king acts in God’s name.', why: 'God says it of himself in Isaiah 44:6, and he adds that there is no other God.' },
        { text: 'In Isaiah, God says that he is the first and the last, but he does not say what the title means.', why: 'He does say: “there is no God but Me.” Those words are why nobody else can take the title.' },
      ],
      [
        { text: 'In Revelation, an angel says, “I am the First and the Last,” and he tells John to worship God instead.', why: 'This mixes two scenes. The angels stop John from bowing. The one with this title was dead and is alive.' },
        { text: 'In Revelation, one who was dead says that he was the first and the last to be raised by God himself.', why: 'The words “to be raised” are not there. He says simply, “I am the First and the Last” (Revelation 1:17).' },
        { text: 'In Revelation, the title “the First and the Last” is used only in the last chapter, where Witnesses say that Jehovah is speaking.', why: 'It is used in the first chapter too, and there Witnesses agree with us that Jesus is speaking.' },
      ],
      [
        { text: 'Jesus is also called “King” and “Savior,” so there can be no doubt that he is the speaker.', why: 'Others are called king and savior too. What tells us who is speaking is that he was dead and lives forever.' },
        { text: 'Several people in the Bible were raised from the dead, so we cannot be sure who the speaker is.', why: 'The speaker is alive “forever and ever.” The lesson says that this can be said of only one.' },
        { text: 'The speaker is alive again in heaven, so he must be the archangel Michael, who has taken back his name.', why: 'This brings in the very teaching that is being tested. The verse names no angel. It points to the one who was dead and lives forever.' },
      ],
      [
        { text: 'This title can be shared, just as “King” and “Savior” are used of God and of others too.', why: 'This is the Witness answer. There were many kings, but two runners cannot both come first.' },
        { text: 'No title of God is ever given to anyone else in the Bible, and so this one cannot be either.', why: 'This is too sweeping, since “King” is given to many. It is the meaning of this title that rules out sharing.' },
        { text: 'This title is a great honor, and God may lend it for a time to the one who serves him best.', why: 'God says of it, “there is no God but Me.” That does not sound like something to lend.' },
      ],
      [
        { text: 'So Jesus and the Father are one and the same person, speaking under two names.', why: 'The shared title tells us what Jesus is, not that he is the Father. In Revelation 5 the two are praised side by side.' },
        { text: 'So Jesus is the first and the greatest of all the creatures that God has made.', why: 'A creature who took a title that means “there is no God but Me” would be guilty of blasphemy.' },
        { text: 'So Jesus was given a new title of honor when he rose, as a reward for his work.', why: 'The steps speak of a title that only God can have. They say nothing about a reward for someone who is less.' },
      ],
    ],
  },
  {
    topicId: 'jw-trinity-spirit',
    heading: 'The Spirit is someone, not something',
    steps: [
      'In Acts, the Holy Spirit says “I” and “me,” sends people out and tells them what to do.',
      'Acts is a history and not a poem. It reports what happened, unlike the picture of wisdom calling in the streets.',
      'Paul adds that the Spirit knows the thoughts of God, prays for us and can be grieved.',
      'Something that is only a power does not speak, choose, pray or grieve.',
      'So the Holy Spirit is someone and not something.',
    ],
    traps: [
      [
        { text: 'In Acts, the Holy Spirit is poured out on people and fills them, as water fills a cup.', why: 'Witnesses point to these same words as signs of a force. Pouring and filling do not settle the question.' },
        { text: 'In John 14, the Greek uses “he” for the Spirit, and that is enough to show that he is a person.', why: 'The lesson says not to rest on Greek pronouns, which may only follow the grammar. Rest on what the Spirit does.' },
        { text: 'In Acts, the apostles give the name “Holy Spirit” to their own courage and their own plans.', why: 'In Acts 13:2 the Spirit is the one who says “I” and calls two men to a work. It is not their own idea.' },
      ],
      [
        { text: 'Acts is a history and not a poem, so there is no picture and no figure of speech to be found anywhere in it.', why: 'This is too strong. Even there people are filled with the Spirit, which is a picture. The step is about his speaking and sending.' },
        { text: 'The Bible never speaks of a thing as if it were a person, so this cannot be a figure of speech.', why: 'It does so more than once: wisdom calls in the streets, and sin deceives. The lesson grants this freely.' },
        { text: 'Acts is a history and not a book of teaching, so we should not learn from it who the Spirit is.', why: 'The lesson does the opposite. Plain accounts of what happened are the best place to see what the Spirit does.' },
      ],
      [
        { text: 'Paul adds that the Spirit gives gifts to God’s people, much as a battery gives power to a lamp.', why: 'Paul says that the Spirit gives them “as He determines” (1 Corinthians 12:11). A battery does not decide anything.' },
        { text: 'Paul adds that we are grieved when the Spirit is silent, and that we must pray until it returns.', why: 'This is turned around. In Paul’s letters the Spirit prays for us, and the Spirit is the one who can be grieved.' },
        { text: 'Paul adds that nobody at all knows the thoughts of God, and so nobody can say what the Spirit is.', why: 'Paul says that no one knows them “except the Spirit of God” (1 Corinthians 2:11). Knowing is something a person does.' },
      ],
      [
        { text: 'Something that is only a power can speak, choose, pray and grieve, if it is great enough.', why: 'Then these things would tell us nothing about the Spirit, and the conclusion could not be drawn.' },
        { text: 'Something that cannot be seen or touched, as a power cannot, is not a person.', why: 'What marks a person here is speaking, choosing and grieving. Being seen or touched has nothing to do with it.' },
        { text: 'Something that does God’s work in the world cannot also be called God’s power.', why: 'The lesson grants that the Spirit is God’s power at work. The question is whether he is only that.' },
      ],
      [
        { text: 'So the Holy Spirit is another name for the Father.', why: 'The Spirit prays to God for us, so he is not the Father. The steps show that he is a person, not which one.' },
        { text: 'So the Holy Spirit is a second God, with a will and a work of his own.', why: 'The steps show a person, not another God. The lesson holds firmly that there is only one God.' },
        { text: 'So the Holy Spirit is God’s power at work in the world.', why: 'This is true, and a Witness would agree. But the steps show more: someone who speaks, prays and can be grieved.' },
      ],
    ],
  },
  {
    topicId: 'jw-hope-death',
    heading: 'Where does the comma go?',
    steps: [
      'The oldest manuscripts have no commas, so in Luke 23:43 a translator has to decide where to put one.',
      'Jesus says “Truly I tell you” some seventy-five times, and in all the other places his message comes next.',
      'When a phrase is used one way everywhere else, we need a strong reason to read it differently in one place.',
      'To say that the dead are unconscious is not such a reason, since that is the very thing being asked.',
      'So “today” belongs to the promise: the man would be with Jesus that same day.',
    ],
    traps: [
      [
        { text: 'The oldest manuscripts have a comma before “today” in Luke 23:43, and a later translator has moved it.', why: 'They have no commas at all. The question has to be settled by how Jesus speaks, not by a mark on an old page.' },
        { text: 'The oldest manuscripts have no commas, so nobody can ever know what Jesus meant in Luke 23:43.', why: 'This gives up too soon. There are dozens of other sayings that show how Jesus uses these words.' },
        { text: 'The oldest manuscripts leave out “today” in Luke 23:43, so a translator has to decide whether to add it.', why: 'The word is not in doubt. The only question is whether the comma goes before it or after it.' },
      ],
      [
        { text: 'Jesus says “Truly I tell you” some seventy-five times, and he often adds the day on which he is speaking.', why: 'He never needs to add the day. If he often did, the comma could well stand after “today.”' },
        { text: 'Jesus says “Truly I tell you” only to the man on the cross, so there is nothing to compare it with.', why: 'He says it about seventy-five times in the Gospels, and that is just what makes a comparison possible.' },
        { text: 'Moses says “I tell you today” many times in Deuteronomy, and Jesus would have spoken in the same way.', why: 'This is the best argument for the other reading. But it is Moses’ way of speaking, and we have dozens of examples of Jesus’ own.' },
      ],
      [
        { text: 'When a phrase is used one way everywhere else, it can never have a different sense in one place.', why: 'Too strong. A good reason could show an exception. The step only asks that there be one.' },
        { text: 'When a phrase is used one way everywhere else, a translator is still free to read it either way in one place.', why: 'Then the way Jesus always speaks would count for nothing, and the steps would lead nowhere.' },
        { text: 'When a verse can be read in two ways, we should take the one that most of the Bibles we own have chosen.', why: 'The argument does not count Bibles. It rests on how Jesus himself speaks in all the other places.' },
      ],
      [
        { text: 'To say that the dead are unconscious is reason enough, since the clear verses must guide the unclear one.', why: 'The rule is good, but here it assumes the answer. The verse speaks directly to the question of the dead.' },
        { text: 'To say that Jesus had not yet ascended on Sunday is reason enough, since he was not in Paradise on Friday.', why: 'Sunday’s words are about his going up, risen, in his body. On Friday he put his spirit into his Father’s hands.' },
        { text: 'To say that the dead are unconscious is unkind, and so it should not be brought into the question.', why: 'Nobody is being unkind. The trouble with this reason is that it takes for granted what we are trying to find out.' },
      ],
      [
        { text: 'So “today” is the day on which Jesus spoke, and the promise itself has no date.', why: 'This is the reading that the steps speak against. In all the other places the message begins right after “Truly I tell you.”' },
        { text: 'So the man was raised in his body that same day, and had nothing more to look forward to.', why: 'The promise is to be with Jesus. The raising of the body comes later, when Christ comes.' },
        { text: 'So the man was saved because he did a good work before the sun went down.', why: 'He did no work. He was saved by asking. And the steps are about when the promise would come true.' },
      ],
    ],
  },
  {
    topicId: 'jw-sharing',
    heading: 'Can we know that we are saved?',
    steps: [
      'Paul says that God justifies the one who does not work but believes in him (Romans 4:5).',
      'Jesus says that whoever believes has eternal life and has already crossed over from death to life (John 5:24).',
      'John wrote his letter so that those who believe may know that they have eternal life (1 John 5:13).',
      'To be sure of this would be pride if it rested on us, but it rests on God, who justifies.',
      'So believers can know that they are saved, and can say so without pride.',
    ],
    traps: [
      [
        { text: 'Paul says that God justifies the one whose faith has done enough good works (Romans 4:5).', why: 'This puts works back as a condition. Paul speaks of someone who does not work but believes.' },
        { text: 'Paul says that God justifies the wicked, so it does not matter how a believer lives (Romans 4:5).', why: 'Paul does not say that. A faith that changes nothing is not faith. Good works follow as fruit.' },
        { text: 'Paul says that God will justify, on the last day, all who have endured to the end (Romans 4:5).', why: 'The verdict does not wait for the last day. God declares the sinner righteous now, because of Christ.' },
      ],
      [
        { text: 'Jesus says that whoever believes will cross over from death to life on the last day, if all goes well (John 5:24).', why: 'He says “has crossed over,” not “will cross.” The “if” is not in the verse.' },
        { text: 'Jesus says that whoever believes has eternal life, and will never need to endure anything (John 5:24).', why: 'The second half is added. Believers will have to endure. The lesson says that Christ holds them while they do.' },
        { text: 'Jesus says that everyone who hears his word has eternal life, whether they believe it or not (John 5:24).', why: 'He speaks of the one who hears and believes. Hearing alone is not enough.' },
      ],
      [
        { text: 'John wrote his letter so that those who believe may hope to be given eternal life (1 John 5:13).', why: 'The word is “know,” in the Witnesses’ own Bible too. John wants more for them than a hope.' },
        { text: 'John wrote his letter so that the churches may know which of their members have eternal life (1 John 5:13).', why: 'He wants believers to know it about themselves. He is not giving them a way to judge one another.' },
        { text: 'John wrote his letter so that those who believe may know how much they still have to do (1 John 5:13).', why: 'He writes about what they have, not about what is missing. The verse says, “you have eternal life.”' },
      ],
      [
        { text: 'To be sure of this is always a kind of pride, but God is ready to forgive it in those who love him.', why: 'It would be pride only if it rested on us. To trust what God has said is not something to be forgiven.' },
        { text: 'To be sure of this is right for those who have served God long and well, because it rests on what they did.', why: 'Then it would rest on us, and that is what would make it pride. The step says that it rests on God.' },
        { text: 'To be sure of this is a feeling that God gives to some, and those who lack it are not yet saved.', why: 'The certainty does not rest on a feeling. It rests on what God has declared and what John has written.' },
      ],
      [
        { text: 'So believers can know that they are better people than those who only hope to be saved.', why: 'The steps point away from us. It is God who justifies, and nobody has anything to boast about.' },
        { text: 'So believers can hope that they are saved, but it would be pride to say any more than that.', why: 'This is the view that the steps answer. John says “know,” and the ground of it is God’s verdict.' },
        { text: 'So believers can stop doing good works, because nothing more is asked of them.', why: 'Good works come as fruit comes to a living tree. Being sure of God’s gift does not end them.' },
      ],
    ],
  },
  {
    topicId: 'jw-sharing',
    heading: 'One mediator, one ransom',
    steps: [
      'Paul writes in one sentence of one God, one mediator, and one ransom given for all (1 Timothy 2:5-6).',
      'Just before that, Paul says that God wants all people to be saved, and he names no smaller group.',
      'Witnesses themselves believe that the ransom benefits people outside the 144,000.',
      'So the one mediator, who gave himself as that ransom for all, is not the mediator of only a few.',
    ],
    traps: [
      [
        { text: 'Paul writes of one God and of several mediators, who each bring their own people to him (1 Timothy 2:5-6).', why: 'He says “one mediator,” just as he says “one God.” He leaves no room for others in between.' },
        { text: 'Paul writes of one mediator for the 144,000, and then of a ransom for everyone else (1 Timothy 2:5-6).', why: 'That is how Witnesses are taught to divide it. Paul names no such number and makes no such division.' },
        { text: 'Paul writes of one God, one mediator, and one organization through which people come (1 Timothy 2:5-6).', why: 'Paul puts no such step in between. He goes straight from the mediator to the ransom for all.' },
      ],
      [
        { text: 'Just before that, Paul says that God wants all people to be saved, so in the end everyone will be.', why: 'That is a different claim. The step is about who Christ’s work is meant for, not about how many will accept it.' },
        { text: 'Just before that, Paul speaks of the new covenant, so his “all” means all who belong to the covenant.', why: 'This reads the limit into the passage. What Paul has just said is that God wants all people to be saved.' },
        { text: 'Paul was writing to one man, Timothy, so his “all” cannot tell us anything about other people.', why: 'A letter to one man can still speak of everyone, and Paul has just said that God wants all people to be saved.' },
      ],
      [
        { text: 'Witnesses themselves believe that the ransom was paid for the 144,000 and for nobody else.', why: 'That is unfair to them. They believe that those outside the 144,000 have the benefit of it too.' },
        { text: 'Witnesses themselves believe that Jesus is the mediator for all who trust in the ransom.', why: 'They are taught that he is mediator only for the 144,000. If they said this, there would be nothing to discuss.' },
        { text: 'Witnesses themselves believe that they can come to God without Jesus.', why: 'They pray to God through Jesus and call him their High Priest. It is only the word “mediator” that they do not use.' },
      ],
      [
        { text: 'So the 144,000 have no mediator, and it is everyone else who comes to God through him.', why: 'This turns the mistake around. If he is mediator for all, then nobody is left out, the 144,000 included.' },
        { text: 'So a mediator is no longer needed, because God wants all people to be saved and is the God of all.', why: 'Paul says that there is one mediator, and that he gave himself as the ransom. Without him there is no such hope.' },
        { text: 'So the mediator is for all, and it makes no difference whether anyone comes to God through him.', why: 'The steps show that he is there for everyone. They do not make coming to God through him any less needful.' },
      ],
    ],
  },
  {
    topicId: 'lds-understanding',
    heading: 'Does persecution show who is right?',
    steps: [
      'What was done to the Latter-day Saints was wicked, and people who claimed the name of Christ had a part in it.',
      'Others have suffered for their faith too, such as Jehovah’s Witnesses in Nazi camps, and Jews more than any.',
      'These groups teach different things, so they cannot all be right about God.',
      'Suffering shows how much people believed, and not whether what they believed is true.',
      'So being persecuted cannot show by itself that a message is true.',
    ],
    traps: [
      [
        { text: 'What was done to the Latter-day Saints was wicked, but it is so long ago that it is kinder not to bring it up again.', why: 'The lesson says to know this story and not to hurry past it. It is still close to many families.' },
        { text: 'What was done to the Latter-day Saints was sad, but it was only what their teaching had to lead to.', why: 'Nothing they taught excuses it. The lesson calls it wicked, and the killing of their prophet murder.' },
        { text: 'What was done to the Latter-day Saints was wicked, and in Missouri they never raised a hand to anyone.', why: 'The lesson is careful here: there was violence on both sides in Missouri, though the Saints suffered most.' },
      ],
      [
        { text: 'Others have suffered for their faith too, and all of them, Witnesses and Jews alike, believed much the same about God.', why: 'If they had all agreed, suffering might seem to point one way. The next step depends on their not agreeing.' },
        { text: 'Others have suffered for their faith too, but none of them as unjustly as the Latter-day Saints.', why: 'The lesson does not say that. It says that the Saints suffered a real wrong, and that Jews have suffered more than any of us.' },
        { text: 'Others have suffered for their faith too, so what happened to the Latter-day Saints was nothing unusual.', why: 'This makes light of a real wrong. The point is what suffering can show, not that it was a small thing.' },
      ],
      [
        { text: 'These groups teach different things, so they cannot all have been sincere.', why: 'People can sincerely believe things that cannot all be true. Nobody’s sincerity is in question here.' },
        { text: 'These groups were all ready to suffer, so each of them must be right about God in its own way.', why: 'They teach different things about who God is. Being ready to suffer does not make all of them true.' },
        { text: 'These groups were all made to suffer, so none of them can be right about God.', why: 'Suffering does not show that a people is wrong, any more than it shows that they are right.' },
      ],
      [
        { text: 'Suffering shows how much people believed, and the more they suffer, the likelier it is to be true.', why: 'The first half is right. But strong belief is not evidence that the thing believed is so.' },
        { text: 'Suffering shows nothing at all, not even that the people who suffered believed what they said.', why: 'This is too little. The lesson says that it does count for something: it tells us how much they believed.' },
        { text: 'Suffering shows that people were loyal to a leader, and not that they believed in God.', why: 'The lesson never says this. It takes for granted that they believed, and asks whether what they believed is true.' },
      ],
      [
        { text: 'So being persecuted shows that a message is not from God.', why: 'The steps do not say that either. Suffering settles the question in neither direction.' },
        { text: 'So being persecuted should never be mentioned when we talk with a Latter-day Saint.', why: 'The lesson wants us to know the story and to say that it was wicked. The steps show only what it cannot prove.' },
        { text: 'So being persecuted shows that Joseph Smith did not believe in his own calling.', why: 'The lesson says the opposite: his going to Carthage suggests that he did believe in it, at least by then.' },
      ],
    ],
  },
  {
    topicId: 'lds-understanding',
    heading: 'Why not leave the difference alone?',
    steps: [
      'Christians believe that God has always been God, and that nobody made him or came before him.',
      'Joseph Smith taught that God was once a man, and said that he would tell “how God came to be God.”',
      'These two teachings cannot both be true, however kindly each of them is held.',
      'Jesus said that eternal life is to know the only true God, so it matters who God is (John 17:3).',
      'So this is a difference that friends should talk about, and not one to leave alone.',
    ],
    traps: [
      [
        { text: 'Christians believe that God became God before the world was made, and has not changed since then.', why: '“Became” gives the point away. The belief is that there was never a time when he was not yet God.' },
        { text: 'Christians believe that God has always been God, but only because the creeds say so.', why: 'The lesson sets the creeds aside and uses the Bible: “from everlasting to everlasting You are God” (Psalm 90:2).' },
        { text: 'Christians believe that God the Father has always had a body of flesh and bones.', why: 'That the Father has a body is what Latter-day Saints believe. It is not what the lesson says Christians hold.' },
      ],
      [
        { text: 'Joseph Smith taught that God has always been God, but the churches had forgotten how to say so.', why: 'He taught the opposite in his sermon of April 1844: God “was once as we are now.”' },
        { text: 'Joseph Smith taught that the Father, the Son and the Holy Ghost are three separate beings, one in purpose.', why: 'Latter-day Saints do believe this. But the next step needs the other claim, that God was not always God.' },
        { text: 'Latter-day Saints hear in church every week that God was once a man, and all of them hold to it.', why: 'The lesson says that their church says little about it now. Ask your friend, and do not pin it on them.' },
      ],
      [
        { text: 'These two teachings can both be true, because nobody understands God perfectly.', why: 'Nobody does. But either there was a time when God was not yet God, or there was not.' },
        { text: 'These two teachings are like keeping Saturday and keeping Sunday, where each may do as they think right.', why: 'The lesson uses the day of rest as a contrast. That could be left alone, but this is about who God is.' },
        { text: 'These two teachings cannot both be true, so one side must be lying about what it believes.', why: 'Someone can be mistaken without lying. The lesson does not doubt that your friend means it.' },
      ],
      [
        { text: 'Jesus said that eternal life is to understand God perfectly, so any mistake shuts us out (John 17:3).', why: 'He speaks of knowing God, not of perfect understanding, which the lesson says that nobody has.' },
        { text: 'Jesus said that people would know his disciples by their love, so it matters little who God is.', why: 'He did say that about love. But he also tied eternal life to knowing the only true God (John 17:3).' },
        { text: 'Jesus said that eternal life is to live with our families forever, so that matters most (John 17:3).', why: 'That is a beautiful hope, but it is not what the verse says. It speaks of knowing God and Jesus Christ.' },
      ],
      [
        { text: 'So this is a difference to bring up at every meeting until your friend gives in.', why: 'That it matters is no reason to press. The lesson asks for gentleness, honest questions and real friendship.' },
        { text: 'So this is a difference which shows that Latter-day Saints do not want to please God.', why: 'The lesson says that they do want to please him. The steps compare two teachings, not two hearts.' },
        { text: 'So this is a difference to settle by asking who may use the name “Christian.”', why: 'The lesson says that you will get further by asking who God is than by arguing over a label.' },
      ],
    ],
  },
  {
    topicId: 'lds-first-vision',
    heading: 'Did the church ever need restoring?',
    steps: [
      'The Latter-day Saint message rests on the belief that Christ’s church was lost and had to be restored.',
      'Paul foretold that “some will abandon the faith” (1 Timothy 4:1), but some is not all.',
      'Jesus promised that the gates of Hades would not prevail against his church, and that he would be with us always.',
      'Those promises leave no room for a gap of seventeen hundred years in which the church was gone.',
      'So Christ’s church was never wholly lost, and it did not have to be restored.',
    ],
    traps: [
      [
        { text: 'The Latter-day Saint message rests on the belief that there were no good Christians after the apostles.', why: 'That is more than they say. They may tell you that there were good Christians, but no priesthood authority.' },
        { text: 'The Latter-day Saint message rests on the belief that the churches had dark times and needed to improve.', why: 'Christians admit as much. The claim is stronger: God’s authority was withdrawn, and the church was lost.' },
        { text: 'The Latter-day Saint message rests on the belief that Christ’s church has gone on without a break.', why: 'This is the opposite. If the church had gone on without a break, nothing would have had to be restored.' },
      ],
      [
        { text: 'Paul foretold that the whole church would abandon the faith soon after his death (1 Timothy 4:1).', why: 'His word is “some.” He does not say that the whole church would be lost.' },
        { text: 'Paul foretold no falling away at all, and people have misread his words (1 Timothy 4:1).', why: 'The verses about a falling away are real, and the lesson says so. The question is how many would fall away.' },
        { text: 'Paul foretold that “some will abandon the faith” (1 Timothy 4:1), so no church can be trusted today.', why: 'That some would fall away does not mean that all did. The step is about how far the warning reaches.' },
      ],
      [
        { text: 'Jesus promised that his church would never have dark times or bad leaders, because he would be with us always.', why: 'He did not promise that. The lesson says that there have been dark times, and that Christians should admit it.' },
        { text: 'Jesus promised that he would build his church a second time if the gates of Hades should ever prevail against it.', why: 'He promised that they would not prevail. A second building would mean that the promise had failed.' },
        { text: 'Jesus promised that the gates of Hades would not prevail against the priesthood, whatever became of the church.', why: 'The promise is about his church. Moving it to the priesthood changes what he said.' },
      ],
      [
        { text: 'Those promises leave room for a long gap, as long as the church was brought back in the end.', why: '“Always” does not allow for a gap. A church that was gone for centuries would have been overcome for a very long time.' },
        { text: 'Those promises were made to the apostles alone, and they came to an end when the last apostle died.', why: 'Jesus said, “even to the end of the age” (Matthew 28:20). That reaches far beyond the apostles’ lifetime.' },
        { text: 'Those promises were kept only where a church can show an unbroken line of bishops.', why: 'Some churches point to such a line, but the lesson puts the weight on the message that the apostles left.' },
      ],
      [
        { text: 'So Christ’s church has never been divided, and it has nothing to be ashamed of.', why: 'The lesson calls our divisions a shame and admits dark times. Not being lost is not the same as being without fault.' },
        { text: 'So Christ’s church was lost for a time, but it was not Joseph Smith who restored it.', why: 'The steps do not leave room for a loss at all, so there was nothing for anyone to restore.' },
        { text: 'So Christ’s church is found in one organization, which has taught the same in every century.', why: 'The steps speak of a church that was never lost, not of one organization. Christians have been in many.' },
      ],
    ],
  },
  {
    topicId: 'lds-book-of-mormon',
    heading: 'The unchanging God of the book',
    steps: [
      'The Book of Mormon says that God is “unchangeable from all eternity to all eternity” (Moroni 8:18).',
      'Joseph Smith later said in a sermon that he would refute the idea that God was God from all eternity.',
      'A God who never changes cannot once have been a man who was not yet God.',
      'Latter-day Saints say that “one God” means perfect unity, but that does not tell us whether he was always God.',
      'So what the book says about God is hard to fit with what Joseph Smith taught later.',
    ],
    traps: [
      [
        { text: 'The Book of Mormon says that God’s plan never changes, though God himself may once have changed (Moroni 8:18).', why: 'The verse is about God himself, not only about his plan. It says that he is unchangeable.' },
        { text: 'The Book of Mormon says that there are many gods, and that one of them rules over this world.', why: 'In Alma 11 Amulek is asked whether there is more than one God, and he answers, “No.”' },
        { text: 'The Book of Mormon says that God has not changed since the day when he came to be God.', why: 'The book never says that he came to be God. It says that he is unchangeable “from all eternity.”' },
      ],
      [
        { text: 'Joseph Smith later said in a sermon that God had always been God, just as the book says.', why: 'If he had, there would be nothing to explain. He said that he would refute that idea.' },
        { text: 'Joseph Smith later taught baptism for the dead and marriage for eternity, which the book does not mention.', why: 'That is so, and it is a fair question. But it shows something added, not something that conflicts with an unchanging God.' },
        { text: 'Joseph Smith later changed some lines about Mary and the Lamb of God in the edition of 1837.', why: 'He did, but Latter-day Saints say that this only made the meaning plain. It does not touch whether God was always God.' },
      ],
      [
        { text: 'A God who never changes may still have been a man for a time, before he came to be God.', why: 'Coming to be God would be the greatest change of all. The two halves of this sentence do not fit together.' },
        { text: 'A God who never changes would not give his people any new command or send them any prophet.', why: 'The step is about who God is, not about what he may do or say. God sent many prophets.' },
        { text: 'A God who never changes is hard for us to picture, so we cannot say what would be a change.', why: 'Not being able to picture God does not empty the word. Once being a man and not yet God would be a change.' },
      ],
      [
        { text: 'Latter-day Saints say that “one God” means perfect unity, and that answers the whole question.', why: 'It is a fair reading of “one God.” But it says nothing about whether God has always been God.' },
        { text: 'Latter-day Saints say that the book was wrong about God, and that Joseph Smith later put it right.', why: 'They do not say this. They hold the book to be scripture, and he called it “the keystone of our religion.”' },
        { text: 'Latter-day Saints have no answer to give about this, because they have never noticed what their own book says about God.', why: 'They know the book well, and they do have an answer. It is only fair to state it and then to weigh it.' },
      ],
      [
        { text: 'So the Book of Mormon must come from God, since it is right that he never changes.', why: 'Being right on one point does not show where a book came from. The steps only compare it with later teaching.' },
        { text: 'So Joseph Smith cannot have written any of the book, since he later taught something else.', why: 'People do change what they teach. The steps do not say who wrote the book or how.' },
        { text: 'So Latter-day Saints do not really believe what the Book of Mormon says about God.', why: 'The steps compare a book with a sermon. They say nothing about what is in your friend’s heart.' },
      ],
    ],
  },
  {
    topicId: 'lds-book-of-mormon',
    heading: 'What the witnesses can and cannot show',
    steps: [
      'Eleven men signed statements that they saw the plates, and none is known to have taken it back.',
      'None of these men could read the plates, so they could not check the translation themselves.',
      'Three of them said that God’s voice told them it was true, so everything rests on whether that voice was God’s.',
      'Paul says that even an angel from heaven is not to be believed if he brings another gospel (Galatians 1:8).',
      'So even if these men were sincere, the book still has to be tested by its message.',
    ],
    traps: [
      [
        { text: 'Eleven men signed statements that they saw the plates, but those who left the church took it back.', why: 'None is known to have done so, even among those who left. Be fair and say it.' },
        { text: 'Eleven men signed statements that they saw the plates, and all of them saw an angel as well.', why: 'Only three speak of an angel and of God’s voice. The other eight say that Joseph Smith showed them the plates.' },
        { text: 'Eleven men signed statements that they had compared the English book with the plates.', why: 'They said that they saw the plates. None of them could read what was on them.' },
      ],
      [
        { text: 'None of these men was honest, so what they said about the plates can be set aside.', why: 'The lesson does not say so. It calls their word the best outside evidence, and thinks that they believed it.' },
        { text: 'Some of these men could read the plates, so they were able to say that the English was right.', why: 'None of them could. That is why their word cannot tell us whether the translation is true.' },
        { text: 'None of these men was allowed near the plates, so they could not say what the plates were like.', why: 'The eight said that they handled them. What they could not do was read them.' },
      ],
      [
        { text: 'Three of them said that God’s voice told them it was true, so the question is settled for everyone who comes after them.', why: 'This takes for granted that the voice was God’s. That is the very thing that has to be tested.' },
        { text: 'Three of them said that God’s voice told them it was true, so they must have made up the story together.', why: 'Nothing in the lesson shows that. It says that these men believed something wonderful had happened to them.' },
        { text: 'Three of them later broke with Joseph Smith, so what they had said about the voice no longer counts.', why: 'They went on saying it after the break. That speaks for their sincerity, not against it.' },
      ],
      [
        { text: 'Paul says that angels do not appear to people any longer, so no such story can be true (Galatians 1:8).', why: 'He says nothing of the kind. He supposes that an angel might come, and tells us to weigh the message.' },
        { text: 'Paul says that a message brought to us by an angel from heaven will always be the one true gospel (Galatians 1:8).', why: 'He warns of the opposite. An angel is not enough. The message has to agree with the gospel already preached.' },
        { text: 'Paul says that we should believe a message when those who bring it never take it back (Galatians 1:8).', why: 'His test is not how firmly people hold to it. It is whether it agrees with the gospel that the apostles preached.' },
      ],
      [
        { text: 'So even if these men were sincere, we can be certain that there were never any plates.', why: 'The steps do not show that. The lesson allows that there may have been an object.' },
        { text: 'So since these men were sincere, the book should be accepted until someone proves it false.', why: 'Sincere people can be mistaken about whose voice they heard. The message still has to be weighed.' },
        { text: 'So even if these men were sincere, there is nothing in the book that a Christian could agree with.', why: 'The lesson finds much to agree with, such as the call to come to Christ. Testing a book is not the same as rejecting it.' },
      ],
    ],
  },
  {
    topicId: 'lds-abraham',
    heading: 'Could a teaching have been cut out?',
    steps: [
      'To take a teaching out of the New Testament, someone would have had to find and change every copy of it.',
      'Within a few decades the copies had been carried to Rome, Egypt, Syria and Greece, and nobody had all of them.',
      'The old copies do differ, mostly in small things, but none of them shows a lost gospel with temples and a priesthood.',
      'So the copies give us good reason to doubt that plain and precious teachings were taken out of the New Testament.',
    ],
    traps: [
      [
        { text: 'To take a teaching out of the New Testament, someone would only have had to change the copy kept in one church.', why: 'One changed copy would leave all the others to show what the book used to say. The teaching would survive in them.' },
        { text: 'To take a teaching out of the New Testament, someone would only have had to leave it out of a translation.', why: 'Our Bibles are made straight from the Hebrew and Greek copies. A gap in one translation would show up beside them.' },
        { text: 'Any mistake that was made in copying the New Testament would have taken one of its teachings out for good.', why: 'The copies differ, mostly in small things, and one slip leaves the other copies as they were. Taking out a teaching means changing them all.' },
      ],
      [
        { text: 'For a long time all the copies were kept in one place, where a single group of leaders looked after them.', why: 'This is the step turned around. Copies in one place could be changed together, but scattered ones could not.' },
        { text: 'Within a few decades the copies had been carried to many lands, and so no mistake was ever made in copying them.', why: 'The copies do differ in places. The step is that nobody could reach them all, not that every copyist was perfect.' },
        { text: 'The copies were carried to other lands only after many centuries, when any early change was long forgotten.', why: 'If they had spread that late, an early change could have reached them all. They spread within a few decades.' },
      ],
      [
        { text: 'The old copies do not differ from one another at all, and so nothing about temples or a priesthood can be missing.', why: 'They do differ, and modern Bibles say where in the notes. Say this, and your friend can easily show that you are wrong.' },
        { text: 'The old copies differ so much that no one can tell whether they once taught about temples and a priesthood.', why: 'They differ mostly in small things. If no one could tell, the copies would give us no answer at all.' },
        { text: 'The old copies differ, and a few of them still hold parts of a lost gospel with temples and a priesthood.', why: 'The lesson says that the copies show no such gospel. If a few did, the argument would point the other way.' },
      ],
      [
        { text: 'So the copies prove that every letter an apostle ever wrote has been kept for us in the Bible.', why: 'Paul mentions letters that we no longer have. The argument is about teachings cut out of the books, not about every letter.' },
        { text: 'So the copies show that God has said all that he will ever say, and that no prophet could come after the apostles.', why: 'That is another question. The premises are only about whether the New Testament was changed, not about whether God still speaks.' },
        { text: 'So the copies leave us with no reason to think one way or the other about what was taken out of the New Testament.', why: 'Too weak. Scattered copies with no trace of a lost gospel are a real reason to doubt that one was removed.' },
      ],
    ],
  },
  {
    topicId: 'lds-god',
    heading: 'Does the Father have a body?',
    steps: [
      'The Bible says that the highest heaven cannot contain God, and that he fills the heavens and the earth.',
      'A body of flesh and bones is in one place at a time, as a man is.',
      'Jesus said that “God is Spirit” (John 4:24), and that “a spirit does not have flesh and bones” (Luke 24:39).',
      'So the Father does not have a body like ours, and when the Bible speaks of his hands or his wings it is giving us pictures.',
    ],
    traps: [
      [
        { text: 'The Bible says that God lives in the highest heaven, which is the one place large enough to contain him.', why: 'This is the step turned around. The verse says that even the highest heaven cannot contain him.' },
        { text: 'The Bible says that God knows everything that happens in the heavens and on the earth.', why: 'True, but beside the point. Someone with a body in one place might still know it all, so nothing follows about a body.' },
        { text: 'The Bible never speaks of God as having a face, hands or an arm.', why: 'It does, and your friend can show you where. The step is what the Bible says when it speaks plainly.' },
      ],
      [
        { text: 'A body of flesh and bones is a low thing, and it could never be worthy of God.', why: 'The Son took a body for our sake. The point is that a body is in one place, not that bodies are bad.' },
        { text: 'Anyone who grieves, delights and loves must have a body of flesh and bones.', why: 'The lesson says that God does all of these, and that he does not need a body for them.' },
        { text: 'A body of flesh and bones can never belong to anyone who is truly God.', why: '“The Word became flesh” (John 1:14), so this is not true of the Son. The step only says what such a body is like.' },
      ],
      [
        { text: 'Jesus said that “God is Spirit” (John 4:24), and so God could never take a body, even if he wished to.', why: 'The Son did take one. The step says what God is in himself, not that he cannot come among us as a man.' },
        { text: 'Jesus said that “God is Spirit” (John 4:24), which means that God has a spirit inside a body, just as we do.', why: 'Your friend may say this, but Jesus also said that a spirit does not have flesh and bones.' },
        { text: 'Jesus said after he rose that he was now only a spirit, and no longer had flesh and bones.', why: 'He said the opposite. He told his friends that they could see that he had flesh and bones.' },
      ],
      [
        { text: 'So the Father is far away from us, and one who has no body cannot grieve or delight or love.', why: 'Nothing here makes God distant. He fills heaven and earth, and the God of the Bible grieves, delights and loves.' },
        { text: 'So the Son never had a real body either, and he only seemed to become a man when he came to us.', why: 'The premises are about the Father. The Son took a real body, and he told his friends to see his flesh and bones.' },
        { text: 'So the Father has a body so large that it fills the heavens and the earth, and his hands and wings are parts of it.', why: 'A spirit does not have flesh and bones, large or small. The hands and wings are pictures that help us know him.' },
      ],
    ],
  },
  {
    topicId: 'lds-grace',
    heading: 'The torn curtain',
    steps: [
      'In Jerusalem’s temple a great curtain closed off the Most Holy Place, and only the high priest could go in, once a year, with blood.',
      'When Jesus died, “the veil of the temple was torn in two from top to bottom” (Matthew 27:51), and it was God who tore it.',
      'Hebrews says, “we have confidence to enter the Most Holy Place by the blood of Jesus” (Hebrews 10:19).',
      'So no one has to be found worthy at the door before coming to God, because Jesus himself is the way in.',
    ],
    traps: [
      [
        { text: 'In Jerusalem’s temple a great curtain closed off the Most Holy Place, and the high priest could go in whenever he had been found worthy.', why: 'He went in only once a year, and with blood. What opened the way was a sacrifice, not a worthy life.' },
        { text: 'In Jerusalem’s temple anyone who had kept the rules and lived faithfully could go into the Most Holy Place.', why: 'Even a good life did not open that room. Only the high priest went in, once a year, with blood.' },
        { text: 'In Jerusalem’s temple ordinary people were washed and clothed so that they could go into the Most Holy Place.', why: 'It was priests who were washed and clothed, for offering sacrifices. And only the high priest entered that room.' },
      ],
      [
        { text: 'When Jesus died, his followers went into the temple and opened its great curtain, so that others could follow them in.', why: 'It was torn from top to bottom, and God did it. The way in is not something that people opened for themselves.' },
        { text: 'When Jesus died, the veil of the temple was torn, as a sign that the way to God would be opened one day.', why: 'Too weak. The way in was open from then on. Hebrews says that we have confidence to enter, not that we must wait.' },
        { text: 'When Jesus died, the veil of the temple was torn, to show that God would no longer live among his people.', why: 'It means that the way in was open. Paul tells ordinary believers that God’s Spirit dwells in them.' },
      ],
      [
        { text: 'Hebrews says that we may enter the Most Holy Place by the blood of Jesus, once we have been found worthy.', why: 'The verse adds no such condition. Our confidence comes from the blood of Jesus, not from our own record.' },
        { text: 'Hebrews says that Jesus is our priest now, and so he alone may enter while the rest of us wait outside.', why: 'He is our priest, but the verse says that “we” enter. If only he could go in, the curtain might as well still hang.' },
        { text: 'Hebrews says that offerings must still be made day after day before anyone may enter the Most Holy Place.', why: 'Hebrews says that a single offering was enough for all time. The daily offerings belonged to the old temple.' },
      ],
      [
        { text: 'So it does not matter how anyone lives, because the way to God now stands open to all.', why: 'It matters very much. But we obey as children who are already home, and not in order to be let in.' },
        { text: 'So those who have been found worthy may now come to God, because Jesus has shown them the way.', why: 'This puts the test back at the door. Jesus did more than show the way. He is the way in, by his own blood.' },
        { text: 'So the temple in Jerusalem was a mistake from the beginning, because all it did was keep people away from God.', why: 'The temple pointed to the sacrifice that takes away sin. Jesus did what it was pointing to.' },
      ],
    ],
  },
  {
    topicId: 'lds-sharing',
    heading: 'If Joseph Smith was wrong',
    steps: [
      'A forged letter from your father would hurt you, but it would not mean that you had no father.',
      'People were hearing about Jesus from the apostles’ own writings for more than seventeen hundred years before Joseph Smith was born.',
      'The news about Jesus rests on people who saw him alive after he had been buried, and not on Joseph Smith.',
      'So if Joseph Smith turns out to be wrong, it does not follow that the news about Jesus is false.',
    ],
    traps: [
      [
        { text: 'A forged letter from your father would not hurt you at all, because you would still have a father.', why: 'It would hurt, and someone who has been let down needs to hear us say so. The step grants the hurt first.' },
        { text: 'A forged letter from your father would show that he had never cared enough to write to you himself.', why: 'The forgery tells you about the forger. It tells you nothing about your father, and that is the point of the picture.' },
        { text: 'If one letter from your father was forged, then every letter that you ever had from him must be forged.', why: 'This is the very mistake that the argument answers. One false letter does not make the others false.' },
      ],
      [
        { text: 'People had lost the apostles’ own writings about Jesus, until Joseph Smith was born and gave them back.', why: 'This is the step turned around. People had been hearing about Jesus from those writings all that time.' },
        { text: 'People have agreed about everything in the apostles’ own writings for more than seventeen hundred years.', why: 'They have not, and the argument does not need them to. The point is that the message was there long before Joseph Smith.' },
        { text: 'People had heard a little about Jesus before Joseph Smith was born, but only by way of rumors and old stories.', why: 'Too weak. They heard about him from the apostles’ own writings, and that is why the news does not depend on Joseph Smith.' },
      ],
      [
        { text: 'The news about Jesus rests on the deep feeling that people have when they pray or hear about him.', why: 'The lesson says not to trust a feeling on its own. The news rests on what people saw.' },
        { text: 'The news about Jesus rests on whichever church has taught it for the longest time, and not on Joseph Smith.', why: 'Jesus is not the property of any one church. The step goes back to the people who saw him alive.' },
        { text: 'The news about Jesus rests on how wise his teaching is, whether or not anyone saw him alive again.', why: 'People said that they had seen him alive, and it cost them dearly. Wise words alone would not be that news.' },
      ],
      [
        { text: 'So if Joseph Smith turns out to be wrong, that is enough to show that Jesus is who he says he is.', why: 'Too strong. The argument only removes a bad reason for giving up. Jesus still has to be looked at for himself.' },
        { text: 'So if Joseph Smith turns out to be wrong, the wisest thing is never to trust anyone about God again.', why: 'This is the conclusion that the argument answers. One forged letter does not take your father away.' },
        { text: 'So if Joseph Smith turns out to be wrong, a person ought to leave and join another church at once.', why: 'Nothing here says so, and the lesson warns us not to hurry anyone. The next step is to look at Jesus.' },
      ],
    ],
  },
  {
    topicId: 'lds-sharing',
    heading: 'What “I know” can rest on',
    steps: [
      'A person can feel very sure that something is true and still turn out to be wrong.',
      'Paul often told his own story, but he always tied it to something outside himself: that Christ died and was raised.',
      'Luke says that he “carefully investigated everything from the beginning,” so that his reader could be certain (Luke 1:3-4).',
      'So when we say what we know, we should rest it on what happened, and not on a feeling alone.',
    ],
    traps: [
      [
        { text: 'A person who feels very sure that something is true is nearly always wrong about it.', why: 'Feeling sure does not make anyone wrong either. The step is only that the feeling cannot settle it on its own.' },
        { text: 'A person who says how sure they feel is only trying to dodge a hard question.', why: 'The lesson says not to take it as a dodge. They are telling you what matters most to them.' },
        { text: 'A person who has once been wrong about God can never be certain of anything about him again.', why: 'Luke wrote so that his reader could be certain. The step is about leaning on a feeling, not about all knowledge.' },
      ],
      [
        { text: 'Paul never told his own story, because he thought that only what had happened to Christ was worth telling.', why: 'He told it again and again. The lesson says to do both: tell your story, and tie it to what Christ did.' },
        { text: 'Paul often told his own story, because what had happened to him was all the proof that anyone who listened to him could ever need.', why: 'He always tied it to something outside himself. His story alone would leave his hearers with only his word.' },
        { text: 'Paul often told his own story, and he gave the death and resurrection of Christ a smaller place in it.', why: 'This turns it around. Christ’s death and resurrection were what he tied his own story to.' },
      ],
      [
        { text: 'Luke says that he wrote down what he deeply felt to be true, so that his reader would come to feel it too.', why: 'He says that he investigated, and that he wrote to make his reader certain. He points to what happened.' },
        { text: 'Luke says that he wrote so that his reader would believe, and would not need to ask any questions.', why: 'He gave his reader something that had been looked into. God does not ask us to believe with our eyes shut.' },
        { text: 'Luke says that no one could now find out what had happened, and that his reader would have to be content with that.', why: 'This is the reverse of what he says. He looked into everything, so that his reader could be certain.' },
      ],
      [
        { text: 'So when a friend says, “I know,” we should tell them that what they feel is worth nothing.', why: 'The lesson says to thank them, and not to argue with the feeling. The argument is about what our own words rest on.' },
        { text: 'So when we say what we know, we should leave our own story out of it, and give our friend only the facts.', why: 'Paul did both. His own story had a place, as long as it was tied to what Christ had done.' },
        { text: 'So when we say what we know, we should admit that no one can really be sure about Jesus.', why: 'Luke wrote so that his reader could be certain. Resting on what happened gives more confidence, not less.' },
      ],
    ],
  },
  {
    topicId: 'hin-understanding',
    heading: 'A way of life rests on beliefs',
    steps: [
      'People who light a lamp and pray believe that someone hears them, or at least that it is worth doing.',
      'People who believe in karma believe that the world really works in that way.',
      'Shankara and Ramanuja, two Indian teachers, disagreed about God, and Ramanuja argued hard that the other side was wrong.',
      'So a way of life rests on beliefs about what is true, and friends can talk about those beliefs.',
    ],
    traps: [
      [
        { text: 'People who light a lamp and pray are only keeping up a habit, and there is no belief of any kind behind it.', why: 'Even someone who does not believe in God thinks that the lamp is worth lighting. The argument needs that belief.' },
        { text: 'People who light a lamp and pray all have the same idea of the one who hears them.', why: 'Hindus think of God in very different ways. The step is only that some belief is there.' },
        { text: 'People who light a lamp and pray show that what we do matters, and that what we believe does not.', why: 'This is the view that the argument is answering. The step points to a belief inside the practice.' },
      ],
      [
        { text: 'People who believe in karma are only saying that it is a good thing to be kind.', why: 'Too weak. Karma is a belief about how things are: what you do comes back to you.' },
        { text: 'People who believe in karma have shown that the world really works in that way.', why: 'Believing something and showing it are not the same. The step says only that karma is a belief about how things are.' },
        { text: 'People who believe in karma are mistaken about how the world really works.', why: 'This jumps ahead. The argument shows that there is a question of truth here. It does not yet answer it.' },
      ],
      [
        { text: 'Shankara and Ramanuja, two Indian teachers, disagreed about God, and neither side minded which of the two views was true.', why: 'This is the reverse. Ramanuja said that the other side’s theory rested on “altogether hollow and vicious arguments.”' },
        { text: 'Shankara and Ramanuja, two Indian teachers, disagreed about God, and that shows that neither of them can have been right.', why: 'If two doctors disagree, one of them may still be right. To disagree is only to say that there is something to be right about.' },
        { text: 'Asking whether a belief is true or false is a Western habit, and Indian teachers never took it up.', why: 'Some of the sharpest arguers were Indians. Caring about truth is human, and that is why the step names them.' },
      ],
      [
        { text: 'So a way of life is nothing but a set of beliefs, and the family and the festivals do not really matter.', why: 'The premises show that beliefs are a part of it, not the whole. The family and the festivals are real and good.' },
        { text: 'So a way of life has nothing in it that could be true or false, and there is nothing to talk about.', why: 'This is the objection itself. Each premise has pointed to a belief about how things really are.' },
        { text: 'So the Christian way of life has been shown to be true, and the Hindu way of life to be false.', why: 'The premises only open the question. Each belief still has to be looked at, one at a time, as friends.' },
      ],
    ],
  },
  {
    topicId: 'hin-understanding',
    heading: 'Is Jesus only for the West?',
    steps: [
      'Jesus was not from the West. He was born in Asia, in a Jewish family.',
      'There have been Christians in India for at least fourteen hundred years, longer than in many parts of Europe.',
      'Jesus never asked anyone to stop being Indian, and the poet Tilak wrote his hymns in the style of the songs he grew up with.',
      'So a person does not have to become Western, or stop being Indian, in order to follow Jesus.',
    ],
    traps: [
      [
        { text: 'Jesus was born in Asia, and so it is only people from Asia who can really understand him.', why: 'This makes the same mistake the other way around. The Bible’s last picture is of people from every nation.' },
        { text: 'Jesus looked much as he does in the pictures that hang in American churches.', why: 'The lesson says that he looked nothing like them. Pictures like those are part of why the faith seems Western.' },
        { text: 'Jesus was born in Asia, but his message was meant first of all for the people of Europe.', why: 'Nothing in the lesson says so, and the faith reached India long before it reached many parts of Europe.' },
      ],
      [
        { text: 'There were no Christians in India until the Portuguese and the British brought the faith there with their empires.', why: 'A trader wrote of a church in the south of India in the sixth century, long before those empires came.' },
        { text: 'It has been proved beyond doubt that the apostle Thomas brought the faith to India himself.', why: 'The Christians of Kerala say that he did. The argument leans on what a trader wrote in the sixth century.' },
        { text: 'There have been Christians in India for so long that the faith belongs to Indians more than to anyone else.', why: 'The faith is not anyone’s to keep. The step only shows that it is not a newcomer to India.' },
      ],
      [
        { text: 'Jesus asks people to leave their language, their food and their songs behind, and Tilak was willing to do it.', why: 'Jesus never asked for that. Tilak went on writing in Marathi, in the style of the songs he had grown up with.' },
        { text: 'The poet Tilak went on writing hymns in Marathi, and this shows that following Jesus cost him nothing at all.', why: 'It hurt him terribly when his own family turned against him. The step is about his songs, not about the cost.' },
        { text: 'Jesus never asked anyone to stop being Indian, and so he is glad to be added to the gods they already have.', why: 'Songs and language are one thing, and worship is another. The step is only about not having to stop being Indian.' },
      ],
      [
        { text: 'So a person does have to become Western to follow Jesus, but it is a price worth paying.', why: 'The premises say the opposite. The faith did not begin in the West, and Tilak followed Jesus as an Indian.' },
        { text: 'So it costs an Indian nothing to follow Jesus, because the faith has been at home in India for so long.', why: 'It may cost a great deal, as it did Tilak. The argument is about culture, not about what a family may feel.' },
        { text: 'So the Christian faith must be true, because people in India have held it for so many hundreds of years.', why: 'Age does not settle whether a faith is true. The premises only show that it is not a Western possession.' },
      ],
    ],
  },
  {
    topicId: 'hin-scriptures',
    heading: 'Is a deep experience enough?',
    steps: [
      'After deep meditation some people have been sure that there is no Creator, and others that they themselves were God.',
      'People who are sure of opposite things cannot all be right, however deep their experiences were.',
      'A person can be completely certain about God and still be completely wrong.',
      'So we need something outside ourselves to check our own experience against.',
    ],
    traps: [
      [
        { text: 'After deep meditation people in every age have come to the same truth about God and about who they are.', why: 'This is what the argument denies. The experiences left people sure of opposite things.' },
        { text: 'After deep meditation some people have said that they were sure about God, but they were only pretending.', why: 'The lesson says that their experiences were deep. It does not accuse anyone of pretending, and neither should we.' },
        { text: 'After deep meditation some people have still not been sure whether there is a Creator or not.', why: 'People who are unsure do not contradict one another. The step needs people who were certain of opposite things.' },
      ],
      [
        { text: 'People who are sure of opposite things are seeing two sides of the same truth, if their experiences were deep enough.', why: 'That there is no Creator, and that I am God, are not two sides of one thing. Depth does not remove the clash.' },
        { text: 'People who are sure of opposite things cannot have had any real experience at all.', why: 'Their experiences may have been real and deep. What they cannot do is all be right about what they mean.' },
        { text: 'People who are sure of opposite things cannot all be right, and so the Christian among them must be.', why: 'That does not follow. The same question has to be put to a Christian’s moments of certainty too.' },
      ],
      [
        { text: 'A person who feels completely certain about God is sure to be wrong about him.', why: 'Too strong. A certain person may be right. The point is that the certainty does not show it.' },
        { text: 'A person can never know anything true about God, however long they look for him.', why: 'The lesson says that God has spoken and can be known. What fails is leaning on certainty alone.' },
        { text: 'A person who feels completely certain about God has nothing left to ask.', why: 'This turns the argument around. If certain people contradict each other, there is a question still to ask.' },
      ],
      [
        { text: 'So we should put a book in the place of God, and expect no experience of him.', why: 'The Bible is not instead of meeting God. It is how we learn whom we are meeting.' },
        { text: 'So we should go deeper into ourselves, until there is no doubt left in us at all.', why: 'The people in the first step did go deep, and they still disagreed. More depth cannot settle which was right.' },
        { text: 'So we need a stronger feeling of certainty than the one that we have had so far.', why: 'A stronger feeling is still a feeling. The argument calls for a check that comes from outside us.' },
      ],
    ],
  },
  {
    topicId: 'hin-one-god',
    heading: 'Has there always been love?',
    steps: [
      'Love needs someone who loves and someone who is loved.',
      'If the highest reality is beyond all persons, then at the very top there is nobody to love you or to be loved.',
      'But the Bible says that the one God is Father, Son and Holy Spirit, and that the Father loved the Son before there was a world.',
      'So if the Bible is right about God, love was not added later. It has always been there.',
    ],
    traps: [
      [
        { text: 'Love needs a world with people in it, because before that there was no one to love.', why: 'Then God would have had no love until he made us. The Father loved the Son before there was a world.' },
        { text: 'Love needs only one person, because the highest love is the love that we have for ourselves.', why: 'The lesson says that love takes someone who loves and someone who is loved. Self-love leaves out the other.' },
        { text: 'Love is the same thing as respect, and so it does not matter whether anyone is there to give it.', why: 'Love is something that persons give and receive. With no one there, nothing is given.' },
      ],
      [
        { text: 'If the highest reality is beyond all persons, then it must be full of love, because it is so much higher than we are.', why: 'Being higher does not bring love in. With no one there who loves, there is no love at the top.' },
        { text: 'If the highest reality is beyond all persons, then it is very hard for us to put it into words.', why: 'True, but beside the point. The question is whether anyone there can love us, not whether we can describe it.' },
        { text: 'If the highest reality is beyond all persons, then the Hindus who sing to Krishna with tears do not really love him.', why: 'Their love is real, and they were right to want someone to love. The step is about an idea, not about their hearts.' },
      ],
      [
        { text: 'But the Bible says that God became loving when he made the world, because then he had people whom he could love.', why: 'The lesson says the opposite. God did not become loving when he made the world.' },
        { text: 'But the Bible says that there are three gods, and that they have loved one another since before there was a world.', why: 'Christians do not believe in three gods. The Father, the Son and the Spirit are the one God.' },
        { text: 'But the Bible says that God was alone before there was a world, and that he made us because he needed someone to love.', why: 'He did not need us for that. The Father already loved the Son, and he made us to share that love.' },
      ],
      [
        { text: 'So God had to make the world, because his love would have had no one to go to without it.', why: 'The premises say that love was already there. God wanted to share it. He did not lack it.' },
        { text: 'So it has now been proved that the one God is Father, Son and Holy Spirit.', why: 'The argument shows what follows if the Bible is right about God. It does not prove the Trinity by itself.' },
        { text: 'So love is the highest thing there is, and it makes no difference whether God is personal or not.', why: 'It makes all the difference. The first step says that love needs someone who loves and someone who is loved.' },
      ],
    ],
  },
  {
    topicId: 'hin-karma',
    heading: 'Is forgiveness too easy?',
    steps: [
      'As a bare law, karma can’t forgive anyone, any more than gravity can.',
      'But if God is a person, and he is the one we have wronged, then he can choose to take our debt on himself.',
      'The Bible says that God has “canceled the debt ascribed to us,” and “He took it away, nailing it to the cross” (Colossians 2:14).',
      'So in the gospel the wrong is paid for, and a person can still be forgiven today.',
    ],
    traps: [
      [
        { text: 'As a bare law, karma does forgive people in the end, but only after a great many lives.', why: 'Working off what you owe is not the same as being forgiven. A law can only say that you must pay.' },
        { text: 'Hindus know nothing of mercy, because all of them believe in karma.', why: 'Never say this. Krishna promises to free people from their sins, and many Hindus turn to God for mercy.' },
        { text: 'As a bare law, karma makes people cruel to anyone who is suffering.', why: 'Most Hindus bring food and pay the doctor. The step is about what a law can do, not about how people behave.' },
      ],
      [
        { text: 'But if God is a person, then he can simply say that what we have done does not matter.', why: 'It does matter, and somebody bears the loss. The step is that God can choose to bear it himself.' },
        { text: 'But if God is a person, then he has to live under the law of karma just as we do, and to pay for his own deeds.', why: 'Then he could not help us. The point is that a person can do something that a law cannot do.' },
        { text: 'But if God is a person, then any good man or woman can step in and pay the debt that somebody else owes him.', why: 'The step depends on God being the one we have wronged. It is his to forgive, and he can bear the loss himself.' },
      ],
      [
        { text: 'The Bible says that God has canceled the debt that we owed him, because it was never a very serious one.', why: 'The Bible takes the debt very seriously. Somebody did reap what we had sown, and it was Jesus.' },
        { text: 'The Bible says that Jesus paid a part of the debt on the cross, and that we pay off the rest by living well afterward.', why: 'It says that God took the debt away. The criminal beside Jesus had no time left to work anything off.' },
        { text: 'The Bible says that Jesus went to the cross as an example, to show us how to bear what our own deeds have earned.', why: 'He was reaping what we had sown. An example alone would leave each of us with the whole debt.' },
      ],
      [
        { text: 'So in the gospel nobody pays for the wrong, and that is why a person can be forgiven today.', why: 'Somebody did pay. It is free for us, and it cost God everything.' },
        { text: 'So in the gospel the wrong is paid for, and a person may go on doing it without another thought.', why: 'Someone who says this has not understood it. Being forgiven at such a cost begins to change what we want.' },
        { text: 'So in the gospel a person can be forgiven one day, once they have done enough good to make up for the wrong.', why: 'That would be paying it off again. Jesus told the criminal beside him that he would be with him that same day.' },
      ],
    ],
  },
  {
    topicId: 'hin-all-paths',
    heading: 'Why only one Savior?',
    steps: [
      'If Jesus were only a teacher, it would make no sense to say that nobody else will do, because there are many good teachers.',
      'But our trouble is that we have sinned against God and have to be forgiven, and so somebody had to bear that.',
      'Paul says that Jesus is the “one mediator between God and men,” and that he “gave Himself as a ransom for all” (1 Timothy 2:5-6).',
      'So there is one way because only one person did that, and not because Christians are better than others.',
    ],
    traps: [
      [
        { text: 'Jesus is the one way because he was a far better teacher than all of the others, and nobody else has ever taught as he did.', why: 'The argument does not rest on his teaching. If that were all he gave us, there would be no need for only one.' },
        { text: 'If Jesus was a good teacher, then every other good teacher must be a way to God just as much as he is.', why: 'This drops the word “only.” Jesus did teach, but the argument goes on to something that no other teacher has done.' },
        { text: 'If Jesus were only a teacher, he would still be the one way, because he said so himself.', why: 'Saying it would not make it so. The argument looks for the reason, and finds it in what he did.' },
      ],
      [
        { text: 'But our trouble is that we do not know enough about God, and so somebody had to come and explain him to us.', why: 'Then a good teacher would be enough, and there are many. The argument turns on our need to be forgiven.' },
        { text: 'But our trouble is that many people were born into the wrong religion, and so somebody had to start the right one.', why: 'No one is condemned for where they were born. We are all in trouble already, in Ohio as much as in Delhi.' },
        { text: 'But our trouble is that some people have sinned against God, and so somebody had to warn the rest of us about them.', why: 'Every one of us has gone against our own conscience. The need is for forgiveness, and all of us share it.' },
      ],
      [
        { text: 'Paul says that Jesus is the greatest of the many mediators between God and people, and that each of them can lead us to him.', why: 'Paul says that there is one mediator. If there were many, the conclusion would not follow.' },
        { text: 'Paul says that Jesus gave himself as a ransom for the people who had already shown that they were good enough for it.', why: 'He says “for all.” Nobody has to climb first, and people who were good enough would need no ransom.' },
        { text: 'Paul says that Jesus gave himself as a ransom for some nations, and that others were left to find a way of their own.', why: 'He says “for all.” No nation is shut out, and no caste, though Christians have not always lived like it.' },
      ],
      [
        { text: 'So there is one way, and Christians may be proud that they were wise enough to find it when others did not.', why: 'A Christian has admitted that they couldn’t save themselves. A beggar who tells another where there is bread is not proud.' },
        { text: 'So there is one way, and it was only ever meant for a few people out of all the world.', why: 'The claim is narrow because it is about one man. It is also the widest, because he opened the door to everyone.' },
        { text: 'So there are many ways to God, and the one that Jesus opened is only the best and the shortest of all of them.', why: 'The premises leave no room for others. Only one person gave himself as a ransom for all.' },
      ],
    ],
  },
  {
    topicId: 'hin-jesus',
    heading: 'Why once was enough',
    steps: [
      'An avatar comes again and again, because evil rises again in every age.',
      'Jesus went to the root of evil, the sin in human hearts, and he dealt with it by giving his own life.',
      'Before he died he said, “It is finished” (John 19:30), and Hebrews says that he sat down, because the work was done.',
      'So his work never has to be done again, and the Bible does not look for another savior after him.',
    ],
    traps: [
      [
        { text: 'An avatar comes once for all, at the end of the ages, to do away with sin.', why: 'That is what Hebrews says of Jesus. In the Gita an avatar comes in every age.' },
        { text: 'An avatar comes again and again, each time to give his life as a ransom for the people of that age.', why: 'Krishna says that he comes to protect the good and destroy the wicked. His death is not what saves anyone in his story.' },
        { text: 'An avatar comes again and again, until the day when evil has been brought to an end for good.', why: 'In the Gita there is no such last day. There will always be another age, and another rise of evil.' },
      ],
      [
        { text: 'Jesus went to the root of evil, the wicked rulers of his own day, and he dealt with them by striking them down.', why: 'He did not kill his enemies. He let them kill him. And knocking down one wicked king does not change hearts.' },
        { text: 'Jesus went to the root of evil, and he dealt with it by telling people that they had always been God.', why: 'He never told people that. The trouble that he dealt with was sin, and it begins in hearts like ours.' },
        { text: 'Jesus taught people how to live, so that in time they could take away the evil in their own hearts.', why: 'If that were all, the work would still be waiting for us to do. He dealt with the sin himself.' },
      ],
      [
        { text: 'Before he died he said, “It is finished” (John 19:30), meaning that he had done the work of that one age, and not of any other.', why: 'That is how it goes with an avatar. Jesus meant that he had finished it for good.' },
        { text: 'Before he died he said, “It is finished” (John 19:30), because he knew that nobody would ever see him again.', why: 'He rose, and he will come back. What was finished was his work, not his life.' },
        { text: 'Hebrews says that Jesus still stands and offers himself day after day, because people have not stopped sinning.', why: 'It was the priests in the temple who stood and offered every day. Jesus offered one sacrifice, and he sat down.' },
      ],
      [
        { text: 'So the Bible looks for Jesus to be born again in a later age, in another body and with another name.', why: 'The angels said that this same Jesus will come back. It will not be another birth.' },
        { text: 'So the Bible does not say that Jesus will come back, because there is nothing left for him to do.', why: 'He will come again, as Judge, and make everything new. It is his sacrifice that never has to be repeated.' },
        { text: 'So the Bible looks for Jesus to come back, and perhaps for others as well, to add to what he began.', why: 'If the work is finished, there is nothing for anyone to add. Nobody asks for a second operation after a full cure.' },
      ],
    ],
  },
  {
    topicId: 'hin-sharing',
    heading: 'Ready to be a family',
    steps: [
      'For many Hindus, to follow Jesus is to risk losing their home and their family.',
      'Jesus promised that whoever loses a home or a family for him will receive “a hundredfold,” brothers, sisters and mothers (Mark 10:30).',
      'Jesus keeps his promise of a new family through his own people, the church.',
      'So a church that is not ready to be a family is not ready to ask a Hindu friend to follow Jesus.',
    ],
    traps: [
      [
        { text: 'For every Hindu, to follow Jesus is to be put out of the family and never taken back.', why: 'It is a risk for many, not a certainty for all. Many of Tilak’s Hindu friends still loved him, and his wife came to him.' },
        { text: 'For a Hindu, to follow Jesus is a private choice, and it need not touch anyone else.', why: 'People in the West often think so. In a Hindu family it touches everyone, and parents may feel that they have lost a child.' },
        { text: 'For many Hindus, to follow Jesus is to give up their language, their food and their music.', why: 'They can keep all of these. The cost that the argument is about is losing the people they love.' },
      ],
      [
        { text: 'Jesus promised that whoever follows him will never have to lose a home or a family because of it.', why: 'He told people to count the cost (Luke 14:28). The promise is for those who do lose a family.' },
        { text: 'Jesus promised that whoever loses a family for him will always win that same family back before long.', why: 'He promised brothers, sisters and mothers, not that everyone at home would come around. No one can promise that.' },
        { text: 'Jesus promised that whoever loses a home or a family for him will have no more troubles, and will not need help from anyone.', why: 'He said that it would come “along with persecutions” (Mark 10:30). A new family is a help in trouble, not the end of it.' },
      ],
      [
        { text: 'Jesus keeps his promise of a new family by himself, and so his people need only pray and wait.', why: 'The lesson says that we are the ones through whom it is kept. That means meals and a spare room as well as prayers.' },
        { text: 'Jesus keeps his promise through the money and the jobs that a church can offer to a new believer.', why: 'Never use money, a job or a visa to draw anyone. What he promised is a family, not a payment.' },
        { text: 'Jesus keeps his promise by making each new believer strong enough to stand alone.', why: 'He promised brothers, sisters and mothers. Nobody is meant to stand alone.' },
      ],
      [
        { text: 'So a church should never tell a Hindu friend about Jesus, because following him could cost them too much.', why: 'The premises tell us to be ready, not to be silent. The lesson goes on to say how to share the good news.' },
        { text: 'So a church should press a Hindu friend to decide soon, because a new family is waiting for them.', why: 'The lesson says not to push, and not to set a date for anyone. Being ready is no reason to hurry a friend.' },
        { text: 'So a church that greets a Hindu friend kindly on Sunday has done all that the promise asks of it.', why: 'Too little. Being a family means meals, festivals, a spare room and a phone that is answered at midnight.' },
      ],
    ],
  },
];
