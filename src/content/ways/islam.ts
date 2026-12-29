import type { OtherWays } from './index';

export const islam: Record<string, OtherWays> = {
  // Understanding Islam
  'iu-1': {
    short: 'That’s fair, and sometimes it’s true. I try to use only the Quran and the hadith you trust. If I get something wrong, tell me.',
    ask: 'Would you help me understand it, then? How do you read this passage?',
  },
  'iu-1.0': {
    short: 'I’m quoting the Quran and Bukhari themselves. If I’ve read them wrong, show me and I’ll change what I say.',
    ask: 'Which part have I read wrong? Would you show me in the text?',
  },
  'iu-2': {
    short: 'The Quran itself says to obey the Messenger. And it doesn’t tell you how to do the five daily prayers.',
    ask: 'Without the hadith, how do you know how to pray five times a day? And how do you obey the Messenger, as the Quran says?',
  },
  'iu-2.0': {
    short: 'Then show me the five daily prayers, and what to say in them, from the Quran alone.',
    ask: 'Could you show me from the Quran alone how many daily prayers there are and what to say in them?',
  },
  'iu-3': {
    short: 'I’m glad we share that. Then let’s look at what he said about himself, in the earliest records we have.',
    ask: 'If we both respect him, shouldn’t his own words matter most? Could we read what he said about himself?',
  },
  'iu-3.0': {
    short: 'Jesus said everyone should honor the Son just as they honor the Father. Giving him less than he claimed isn’t honoring him.',
    ask: 'If Jesus asked for the same honor as the Father, would it honor him to give him less?',
  },
  // Sunni, Shia and Others
  'ib-1': {
    short: 'Thank you, that helps. Let’s stay with the Quran. It tells Christians to judge by the Gospel, but it denies what that Gospel says: that Jesus died.',
    ask: 'The Quran tells Christians to judge by the Gospel. The Gospel says that Jesus died, and the Quran says he didn’t. How do you put those together?',
  },
  'ib-1.0': {
    short: 'But the Quran tells Christians to judge by the Gospel, and says nobody can change Allah’s words.',
    ask: 'If a teacher says one thing and the Quran says the opposite, which do you follow?',
  },
  'ib-2': {
    short: 'Christians do differ. But we read the same Gospels. Sunni and Shia disagree over which reports of Muhammad’s words are real.',
    ask: 'Do Christians disagree about which Gospels are genuine? Do Sunni and Shia agree about which hadith are?',
  },
  'ib-2.0': {
    short: 'Yes, as Christians share one New Testament. But Muslims don’t agree on which accounts of what Muhammad said and did are genuine.',
    ask: 'They do. But where do the prayers and the law come from, and do both sides trust the same reports for those?',
  },
  // The Islamic Dilemma
  'id-1': {
    short: 'If it was lost, why does the Quran tell Christians in Muhammad’s day to judge by it? You can’t judge by a book that’s gone.',
    ask: 'If the Injil was already lost, what were Christians supposed to judge by in Quran 5:47?',
  },
  'id-1.0': {
    short: 'The Quran never says it was a different book from the one Christians had. It tells them to judge by it.',
    ask: 'Which Gospel could a Christian in Muhammad’s time open and judge by, other than the one they had?',
  },
  'id-2': {
    short: 'We have copies of the New Testament from centuries before Muhammad. They say the same things about Jesus and the cross.',
    ask: 'If it was changed after Muhammad, why do copies from centuries before him already say that Jesus died and rose?',
  },
  'id-2.0': {
    short: 'Then the Quran approved a corrupt book. It says it confirms what they had with them.',
    ask: 'If it was already corrupt, why does the Quran say it confirms the Scripture they had?',
  },
  'id-3': {
    short: 'Read the rest of the verse. It’s about people twisting words as they spoke. It doesn’t say that every copy was rewritten.',
    ask: 'Does that verse say they rewrote the book, or that they were “distorting with their tongues”?',
  },
  'id-3.0': {
    short: 'He did say that. But Muhammad told the Jews to bring the Torah, and he judged by it. That should count for more.',
    ask: 'If the Torah was changed, why did Muhammad have it brought, and judge by it?',
  },
  'id-4': {
    short: 'The same verse says the Quran confirms the earlier Scripture. You can’t confirm and guard a book and call it corrupt too.',
    ask: 'Can a book confirm and guard another one, and also say that it’s corrupt?',
  },
  'id-4.0': {
    short: 'Then it would tell us which words were changed. It never does. It sends Christians back to the Gospel.',
    ask: 'Which words of the Gospel does the Quran say were changed, and what did they say before?',
  },
  'id-5': {
    short: 'It doesn’t say that. And if only the parts that agree count, the Quran is just confirming itself.',
    ask: 'Where does the Quran say it confirms only the parts that agree? If it does that, isn’t it only confirming itself?',
  },
  'id-5.0': {
    short: 'A later message can add to an earlier one. It can’t contradict it and still call it true.',
    ask: 'Can a later message contradict an earlier one and still call the earlier one true?',
  },
  // The Quran Misunderstands Christianity
  'qm-1': {
    short: 'It seems to speak of Christians in general, not one small group. And it never mentions the Trinity we believe in: Father, Son and Holy Spirit.',
    ask: 'If it’s about one small group, where does the Quran describe what Christians really believe: Father, Son and Holy Spirit?',
  },
  'qm-1.0': {
    short: 'Some ask her to pray for them. No church says she’s a god, or part of the Trinity.',
    ask: 'Do you know of any church that teaches that Mary is a god?',
  },
  'qm-2': {
    short: 'I know that explanation. But the Quran also gives her Miriam’s father, Imran. Her name, brother and father all match Moses’ sister.',
    ask: 'If it only means a relative, why does she also have the same father as Miriam, the sister of Moses?',
  },
  'qm-2.0': {
    short: 'That could explain the brother. It doesn’t explain the father. Name, brother and father together look like two women mixed up.',
    ask: 'That might explain one match. What explains all three: her name, her brother and her father?',
  },
  'qm-3': {
    short: 'We agree that God has no wife. “Son” doesn’t mean biology. It means he shares the Father’s nature and always has.',
    ask: 'Does “son” always mean that a wife was involved? What if it means that he shares God’s own nature?',
  },
  'qm-3.0': {
    short: 'God called him that himself, at his baptism: “This is My beloved Son.” It’s our job to explain it, not to change it.',
    ask: 'If God himself said “This is My beloved Son,” should I change the word, or explain it?',
  },
  // Denying the Crucifixion
  'cd-1': {
    short: 'The Quran itself says prophets were killed. And the cross wasn’t a defeat. Jesus gave his life, and God raised him.',
    ask: 'Doesn’t the Quran say that messengers of God were killed? So would death on a cross mean that God had failed him?',
  },
  'cd-1.0': {
    short: 'God did honor him by raising him, but after he died. And the Quran says other messengers were killed, so death is no dishonor.',
    ask: 'If other messengers were killed, why would death dishonor Jesus? Couldn’t God honor him by raising him from the dead?',
  },
  'cd-2': {
    short: 'Then God fooled Jesus’ own mother and friends, and let the mistake spread for 600 years. Every eyewitness source says it was Jesus.',
    ask: 'Would God trick Jesus’ mother into thinking she saw her son die? And why does no early account speak of a mix-up?',
  },
  'cd-2.0': {
    short: 'I’m not asking what God can do, but what he did. A God who doesn’t lie wouldn’t trick Jesus’ mother and friends.',
    ask: 'He could. But would he? If God made another man look like Jesus, who was deceiving those who loved him?',
  },
  'cd-3': {
    short: 'He also prayed, “not My will, but Yours be done.” God answered that by raising him from death.',
    ask: 'How does his prayer end? What did he say about whose will should be done?',
  },
  'cd-3.0': {
    short: 'He did. Jesus asked for the Father’s will to be done. That was the cross, and then the resurrection.',
    ask: 'What did Jesus really ask for? If he asked for the Father’s will, wasn’t that answered?',
  },
  'cd-4': {
    short: 'Roman soldiers knew when a man was dead, and one put a spear in his side. A half-dead man wouldn’t look like he’d beaten death.',
    ask: 'If a badly wounded man had crawled out of the tomb, would his friends have said he had conquered death, or called for a doctor?',
  },
  'cd-4.0': {
    short: 'That claim comes from the 1890s. The first-century accounts say he died, and Mark says that the governor had it checked.',
    ask: 'Who first said that, and when? Which should we trust: a claim from the 1890s, or accounts from within a lifetime?',
  },
  // Testing Muhammad’s Prophethood
  'mt-1': {
    short: 'Success doesn’t make something true. Rome was winning for centuries too. Jesus said his kingdom isn’t of this world.',
    ask: 'If winning proves a religion true, were Rome’s gods true while Rome was winning?',
  },
  'mt-1.0': {
    short: 'For its first three hundred years it had no army, and Christians were being killed. Jesus told Peter to put his sword away.',
    ask: 'What army did Christians have in the first three hundred years? And what did Jesus say when Peter drew his sword?',
  },
  'mt-2': {
    short: 'That explains why nobody was shocked then. But if Muhammad is the example for all times, culture can’t be the defense.',
    ask: 'Is he an example for his own time, or for all times? If it’s for all times, can his culture be the defense?',
  },
  'mt-2.0': {
    short: 'The Bible never says how old Mary was. Aisha’s age comes from Aisha herself, in Bukhari.',
    ask: 'Where does the Bible give Mary’s age? Do you know who tells us Aisha’s?',
  },
  'mt-3': {
    short: 'Yes, and the Bible never hides it or calls him a perfect example. Every prophet needed forgiveness, except Jesus.',
    ask: 'Does the Bible call David a perfect example? Which prophet never had to ask for forgiveness?',
  },
  'mt-3.0': {
    short: 'But the Quran tells Muhammad to ask forgiveness for his sin. It never says that of Jesus.',
    ask: 'Then why does the Quran tell Muhammad to ask forgiveness for his sin? Does it ever say that of Jesus?',
  },
  'mt-4': {
    short: 'The hadith doesn’t draw that line. It says he imagined doing things he hadn’t done. So how would we know where it stopped?',
    ask: 'Where does the hadith say that it stopped at worldly matters? If he imagined things he hadn’t done, how could we be sure?',
  },
  'mt-4.0': {
    short: 'Bukhari says it made him imagine things he hadn’t done. So whatever protection he had, it didn’t cover that.',
    ask: 'If he was protected, why does Bukhari say he imagined he had done things he hadn’t?',
  },
  'mt-5': {
    short: 'It’s a hard passage. But it’s one war, long ago, and Moses isn’t our perfect example. Jesus is, and he never took a captive.',
    ask: 'Do Christians follow Moses as the perfect example, or Jesus? What did Jesus do with his enemies?',
  },
  'mt-5.0': {
    short: 'God has the right to judge, and in the Old Testament he did. But he hasn’t told the church to. Jesus sent us to teach.',
    ask: 'What did Jesus send his followers out to do: fight, or teach?',
  },
  // Muhammad as a Military Leader
  'mw-1': {
    short: 'Some early ones were. But Quran 9:29 says to fight People of the Book for what they believe, until they pay the tribute.',
    ask: 'Does Quran 9:29 say to fight People of the Book because they attacked, or because they don’t believe?',
  },
  'mw-1.0': {
    short: 'The verse gives its own reason, and it isn’t an attack. It’s that they don’t follow “the Religion of Truth.”',
    ask: 'What reason does the verse itself give for fighting them? Does it mention an attack?',
  },
  'mw-2': {
    short: 'Those are hard passages. But it was one judgment, in one place and time. Jesus told us to put the sword away and love our enemies.',
    ask: 'Was that a command for all believers in every age, or for one people at one time? What did Jesus tell his followers to do?',
  },
  'mw-2.0': {
    short: 'Israel had laws of war, and some are hard to read. They were for one nation, long ago. Jesus gave his church no such order.',
    ask: 'Where does the Bible tell believers today to fight unbelievers until they submit?',
  },
  'mw-3': {
    short: 'They did, and they were disobeying Jesus. I’m asking what each founder taught and did.',
    ask: 'When Christians did that, were they following Jesus or disobeying him? What did each founder do with his enemies?',
  },
  'mw-3.0': {
    short: 'Read the next verses. The “sword” is families dividing over him. When a disciple drew a real one, Jesus told him to put it away.',
    ask: 'What do the next two verses say the sword is? And what did Jesus say when a disciple used a real one?',
  },
  'mw-4': {
    short: 'He did, and that’s to his credit. But the same hadith tells his armies to fight people who refuse Islam and the tax.',
    ask: 'That’s true. But rules for fighting well don’t tell us whether a prophet should extend his rule by war. What do you think?',
  },
  'mw-4.0': {
    short: 'Perhaps they were. But my question is whether a prophet should extend his rule by war at all.',
    ask: 'Is the question how gently he fought, or whether God’s message should be spread by fighting?',
  },
  // From Recitation to Book
  'qo-1': {
    short: 'Then why did Umar fear that much of it might be lost after reciters died in battle? That’s in Bukhari.',
    ask: 'If thousands knew it all, why did Zaid find the end of Surah 9 with only one man?',
  },
  'qo-1.0': {
    short: 'Then Bukhari is wrong about how the Quran was collected. If it’s right, the Quran’s preservation was fragile.',
    ask: 'Which would you give up: Bukhari’s account of how the Quran was collected, or the idea that it was never at risk?',
  },
  'qo-2': {
    short: 'Parts were, on palm stalks and stones, but not in one book. Abu Bakr said that collecting it was something Muhammad never did.',
    ask: 'If it was already written down, why did it have to be collected after the reciters died?',
  },
  'qo-2.0': {
    short: 'If a complete, checked copy had been left, nobody would have had to search for verses afterward.',
    ask: 'If it was all checked each year, why did Zaid have to search for verses after Muhammad died?',
  },
  'qo-3': {
    short: 'Even then, there wasn’t one fixed wording from the start. And Umar nearly attacked a man over the differences.',
    ask: 'If the differences were so small, why did Umar nearly attack a man over them, and why did Uthman burn the other copies?',
  },
  'qo-3.0': {
    short: 'Then it didn’t begin with one fixed wording. And if the other ways were from God, why were they burned?',
    ask: 'If the other ways were a mercy from God, why did Uthman burn them?',
  },
  // Uthman’s Standard Text and the Missing Verses
  'qp-2': {
    short: 'Aisha says one was still being recited when Muhammad died. After that, no new revelation could cancel it.',
    ask: 'If that verse was still being recited when Muhammad died, who had the right to take it out afterward?',
  },
  'qp-2.0': {
    short: 'Aisha says people were still reciting it when he died. So it wasn’t canceled in his lifetime.',
    ask: 'Then why does Aisha say it was still being recited when he died?',
  },
  'qp-3': {
    short: 'If it was only accents, why burn the other copies? One of the companions was afraid that Muslims would come to differ about the Book itself.',
    ask: 'If it was only a matter of accents, why did the other copies need to be burned? What were they afraid of?',
  },
  'qp-3.0': {
    short: 'The hadith doesn’t say that. It says that Uthman had them burned because Muslims recited differently and might come to differ about the Book.',
    ask: 'Where does the hadith mention personal notes? What reason does it give?',
  },
  'qp-4': {
    short: 'We can see the Bible’s differences because thousands of copies survived. The Quran’s early copies that differed were burned.',
    ask: 'Which can you check better: a book with thousands of old copies to compare, or one whose copies that differed were burned?',
  },
  'qp-4.0': {
    short: 'Not quite. The Hafs and Warsh Qurans differ in some words. And they all go back to one edition, made when the others were burned.',
    ask: 'Have you compared a Hafs Quran with a Warsh one? And what can today’s copies tell us about the ones that were burned?',
  },
  // What the Manuscripts Show
  'mq-1': {
    short: 'It shows that a few passages are very early, and I’m glad to say so. But it’s two leaves out of a whole book.',
    ask: 'How much of the Quran is on those two leaves? And what do you make of the different text found at Sana‘a?',
  },
  'mq-1.0': {
    short: 'They are, for those passages. But the claim is about every word of the whole book.',
    ask: 'Would two matching pages prove that a whole book has never changed?',
  },
  'mq-2': {
    short: 'One scholar suggested that. Others say it’s a different form of the text. Either way, somebody erased it and wrote the standard one on top.',
    ask: 'If it was only a practice copy, why do some scholars find that its differences match readings from Muhammad’s companions?',
  },
  'mq-2.0': {
    short: 'True, scribes did that. But what was under it was a Quran with different wording. That’s what matters.',
    ask: 'Reusing it proves nothing, I agree. But what was written there first?',
  },
  'mq-3': {
    short: 'Then it isn’t one text, letter for letter. It’s a family of texts, and scholars chose the accepted ones centuries later.',
    ask: 'If more than one wording came from God, can we still say that there’s one Quran, letter for letter?',
  },
  'mq-3.0': {
    short: 'Sometimes they do. In Quran 3:146 one reading says that men fought, and the other that someone was killed.',
    ask: 'Do “fought” and “was killed” mean the same thing?',
  },
  // One Quran? The Readings in Print Today
  'qrd-1': {
    short: 'In most mosques, yes. But in much of North and West Africa you’d get Warsh, and some of its words are different.',
    ask: 'Have you ever seen a Warsh Quran from North Africa? What does it say in Quran 1:4, “master” or “king”?',
  },
  'qrd-1.0': {
    short: 'Mostly, yes. But some are different words. An accent doesn’t turn “fought” into “was killed.”',
    ask: 'Can an accent change “fought” into “was killed”?',
  },
  'qrd-2': {
    short: 'That’s the standard teaching. But each one is named after one man, and the list of seven was made about 300 years after Muhammad.',
    ask: 'If crowds handed each one down, why is each named after one or two men, like Hafs from ‘Asim?',
  },
  'qrd-2.0': {
    short: 'Partly right. But two men passed on the same teacher’s reading, and theirs differ. If a whole city recited one way, how did that happen?',
    ask: 'If a whole city recited ‘Asim’s reading, why do his two students, Hafs and Shu‘ba, not agree?',
  },
  'qrd-3': {
    short: 'Your own scholars say the seven ahruf aren’t the seven readings. And they never agreed on what the ahruf were.',
    ask: 'What are the seven ahruf? Did you know that Ibn al-Jazari puzzled over that hadith for some thirty years?',
  },
  'qrd-3.0': {
    short: 'On that view too, some wordings the Prophet approved are no longer recited. That isn’t the same as “not a letter has been lost.”',
    ask: 'If some approved wordings are no longer recited, can we still say that not a letter has been lost?',
  },
  'qrd-4': {
    short: 'You’re right about the New Testament, and our Bibles mark those places. I’m only asking for one standard for both books.',
    ask: 'If differences prove the Bible was corrupted, what do they prove about the Quran? Shouldn’t we use one rule for both?',
  },
  'qrd-4.0': {
    short: 'You believe every reading was revealed. That’s faith, and no manuscript can show it. What we can see is alike: copies that differ in small ways.',
    ask: 'How would a manuscript show that every reading was revealed? Isn’t that something you believe, more than something we can see?',
  },
  'qrd-5': {
    short: 'I agree, they don’t flatly contradict. But a verse said two ways has two wordings, and I was told the wording never varies.',
    ask: 'I agree that they fit together. But if a verse has two wordings, can we say that the wording never varies?',
  },
  'qrd-5.0': {
    short: 'They had to fit the same written letters, so they’d be close either way. That shows care. It doesn’t show who sent them.',
    ask: 'The four Gospels tell one story in different words. Does that prove to you that they’re from God?',
  },
  'qrd-6': {
    short: 'Muslim scholars count all ten as equally the Quran. Hafs became the usual one through the Ottomans and a 1924 printing.',
    ask: 'If Hafs is the original, why do Muslim scholars count the others as equally the Quran?',
  },
  'qrd-6.0': {
    short: 'I agree that it invented nothing. But it put one reading in most people’s hands, so it looks as if there had only ever been one.',
    ask: 'How would most Muslims have known which reading was theirs before print? Didn’t it depend on where they lived?',
  },
  // Does the Quran Contradict Itself?
  'qcn-1': {
    short: 'That may be so for some. But six days or eight isn’t a question of hard Arabic. If you have to add words, is the book plain?',
    ask: 'Would you walk me through one? How many days do you get if you add up Quran 41:9-12?',
  },
  'qcn-1.0': {
    short: 'I’d like to hear them. But the Quran’s own test is that it has no contradictions. If it takes centuries to explain them, did it plainly pass?',
    ask: 'If a book needs so many explanations to remove its contradictions, has it plainly passed its own test?',
  },
  'qcn-2': {
    short: 'If nobody can change Allah’s words, how can verses be replaced? The Bible’s new covenant was announced centuries ahead.',
    ask: 'If Allah’s words can’t be changed, as Quran 6:115 says, how can one verse replace another?',
  },
  'qcn-2.0': {
    short: 'That was one change, and the Old Testament promised it centuries before. It’s not verses replacing verses in one book.',
    ask: 'Is one change that was promised centuries ahead the same as verses replacing verses within one book?',
  },
  'qcn-3': {
    short: 'Show me one and we’ll look at it. But the Bible doesn’t rest its truth on that test. The Quran does.',
    ask: 'Which one do you have in mind? And does the Bible anywhere say, as the Quran does, that this is how to test it?',
  },
  'qcn-3.0': {
    short: 'Only one of them set that test. The gospel rests on whether Christ rose. Test each by its own claim.',
    ask: 'What does each book say it should be tested by? Shall we test the gospel by the resurrection, as Paul says?',
  },
  // History in the Quran: Hard Questions
  'qh-1': {
    short: 'That’s disputed. And the Bible already has a Haman, in Esther, and a tower to heaven, in Genesis. This looks like stories mixed together.',
    ask: 'Where else have you read of a man named Haman, or of a tower to reach heaven? Could the stories have been joined?',
  },
  'qh-1.0': {
    short: 'Every king has ministers. What’s odd is that this one has the name from Esther and builds a tower like Babel’s.',
    ask: 'Doesn’t every king have ministers? What’s hard to explain is why this one has the name of the villain in the book of Esther.',
  },
  'qh-2': {
    short: '“The Samiri” is formed like “the one from Samaria.” Either way, the Bible says Aaron made the calf, and the Quran never says so.',
    ask: 'If it’s only a name, why does it say “the Samiri”? And who does Exodus say made the calf?',
  },
  'qh-2.0': {
    short: 'That’s about what prophets should be like, not what happened. People don’t make up shameful stories about their own first high priest.',
    ask: 'Why would Israel make up something so shameful about its own first high priest?',
  },
  'qh-3': {
    short: 'It doesn’t say some Jews. It says “the Jews say,” next to what Christians say. No Jewish source has ever said that about Ezra.',
    ask: 'Does the verse say a small group, or “the Jews”? Do you know of any Jewish writing that says it?',
  },
  'qh-3.0': {
    short: 'They name one man, or four or five, and they don’t agree. The Quran says it of the Jews, not of a few men in Medina.',
    ask: 'If a few men in Medina said something, would you write “the Jews say”?',
  },
  'qh-4': {
    short: 'Genesis names Isaac. The Quran’s own account never gives a name. The only texts that name the son say Isaac.',
    ask: 'Which name does the Quran give for the son in that story? Have you looked for it?',
  },
  'qh-4.0': {
    short: 'Ishmael was born first, but he’d been sent away by then. Isaac was the son God had promised, and the only one still at home.',
    ask: 'Where was Ishmael by then? Which son had God said the promise would come through?',
  },
  // Stories the Quran Shares with Older Writings
  'qs-1': {
    short: 'One of those books also has the boy Jesus cursing children so that they die. They’re late legends, with no link to eyewitnesses.',
    ask: 'One of those books says that the boy Jesus cursed children and they died. Would you accept that as true too?',
  },
  'qs-1.0': {
    short: 'People around him were telling those stories. His own critics said he was repeating old tales.',
    ask: 'If everyone around you was telling a story, would you need a revelation to know it?',
  },
  'qs-2': {
    short: 'He didn’t need to read them. People told those stories out loud, and his critics said that’s where he got them.',
    ask: 'Do you need to read a story to know it? How did most people learn stories back then?',
  },
  'qs-2.0': {
    short: 'Stories travel by being told, not by being read. Jews and Christians lived along the trade routes, and he was a merchant.',
    ask: 'How do children know stories first written in other languages? Couldn’t a merchant hear them too?',
  },
  'qs-3': {
    short: 'Its only copies are from the 1500s or later. And it says that Jesus isn’t the Messiah, though the Quran says he is.',
    ask: 'Did you know that it denies that Jesus is the Messiah? Can a Muslim accept that?',
  },
  'qs-3.0': {
    short: 'An old list has that title, but nothing of that book is left. The one we have is medieval and contradicts the Quran.',
    ask: 'How do we know that it’s the same book? And would you trust one that gives Muhammad the title the Quran gives Jesus?',
  },
  // Can the Hadith Be Trusted?
  'hr-1': {
    short: 'It’s serious work, and I respect it. But a chain only shows who is said to have passed a story on. A chain can be invented too.',
    ask: 'If someone can make up a saying, couldn’t they make up the chain of names too?',
  },
  'hr-1.0': {
    short: 'We have something better: books written while people who had seen Jesus were alive and could be asked.',
    ask: 'Which would you trust more: a chain of names written two centuries later, or an account written while witnesses were alive?',
  },
  'hr-2': {
    short: 'I use them because you trust them. If Bukhari is reliable, so is its report that copies of the Quran were burned.',
    ask: 'You trust Bukhari, so I start there. If it’s reliable, what do you make of its report about the burned copies?',
  },
  'hr-2.0': {
    short: 'They’re your sources, so that’s your choice. If they’re reliable, accept what they say about the Quran. If not, much of your history is gone.',
    ask: 'Which do you say? And will you hold to the same answer when they tell us how the Quran was collected?',
  },
  'hr-3': {
    short: 'Yes, but for decades, not two centuries. People who had been there could still be asked.',
    ask: 'How long was the gap for each one? And were people who had been there still alive to correct it?',
  },
  'hr-3.0': {
    short: 'A chain of names can be made up as well. No titled copy of the Gospels names anyone but those four, and Luke says he used eyewitnesses.',
    ask: 'Does a list of names make a story true? Why did Muslim scholars have to work so hard to sift out forgeries?',
  },
  'hr-4': {
    short: 'It’s in Bukhari or Muslim, the books you trust most after the Quran. If we drop the reports we don’t like, how do we keep the ones on prayer?',
    ask: 'What makes it weak? Would you use the same rule for the hadith that teach you how to pray?',
  },
  'hr-4.0': {
    short: 'A few, on technical points. But the reports on how the Quran was collected are accepted across Sunni scholarship.',
    ask: 'Which ones did they criticize? Were the reports about collecting the Quran among them?',
  },
  // Early Writers Outside Islam
  'iw-1': {
    short: 'They do, and I accept it. They show that he lived and preached. They can’t show that God sent him.',
    ask: 'I agree that they show he lived. But can a chronicle tell us whether God sent him? What would?',
  },
  'iw-1.0': {
    short: 'That’s to his credit. But a message can turn people to one God and still be wrong about his Son.',
    ask: 'Could a message turn people from idols and still be wrong about Jesus? How would we test it?',
  },
  'iw-2': {
    short: 'Both are true, and I’m happy to say so. But the same monk thought God was punishing Christians. He didn’t think Islam was true.',
    ask: 'Did that monk think that their teaching was true? What reason did he give for their victory?',
  },
  'iw-2.0': {
    short: 'If fast conquest proved a message, we’d have to follow Alexander or Genghis Khan. Jesus’ followers won Rome without an army.',
    ask: 'Does winning quickly prove a message true? Then what about Alexander the Great, or Genghis Khan?',
  },
  'iw-3': {
    short: 'Because it isn’t true. A Christian writer names him within ten years of his death. We should use the same standard for him as for Jesus.',
    ask: 'Why would a Christian writer around 640 name a man who never lived? Would you accept that argument about Jesus?',
  },
  'iw-3.0': {
    short: 'That’s true of coins and stones. But a Christian writer names him by about 640. It’s a long way from silence to “he never lived.”',
    ask: 'If the coins are silent but outside writers name him by about 640, which should we listen to?',
  },
  'iw-4': {
    short: 'The outline is firm. But the earliest biography we have was written more than a century later, and its editor says he cut out things that would upset people.',
    ask: 'If a story was written down more than a century later, how would you know it hadn’t changed on the way?',
  },
  'iw-4.0': {
    short: 'Decades, yes. That’s the difference. Paul had met Jesus’ brother, and most of the five hundred witnesses were still alive when he wrote.',
    ask: 'Isn’t there a big difference between decades and more than a century? Who could still be asked in each case?',
  },
  'iw-5': {
    short: 'I weigh that. But they’re early. Where they agree with the Muslim account it’s strong, and where they differ I can’t just take the later one.',
    ask: 'Do we have any account written by a Muslim who knew him? If not, shouldn’t we at least listen to the early outsiders?',
  },
  'iw-5.0': {
    short: 'Maybe they just didn’t know he had died. Scholars disagree, so I don’t build on it. But the later story still has to be argued for.',
    ask: 'Were they mistaken, or did they remember it differently? How would we find out?',
  },
  'iw-6': {
    short: 'Both stories come from Muslim tradition. No Christian or Roman writer of the time tells either of them.',
    ask: 'Does any Christian or Roman writer of the time mention either story? Where do they first appear?',
  },
  'iw-6.0': {
    short: 'Believers like to hear that great men honored their founder. Christians had letters like that too, and I don’t accept those either.',
    ask: 'Christians once had letters between Jesus and a king. I think they’re made up. Shouldn’t we judge this story the same way?',
  },
  'iw-7': {
    short: 'Being early shows that he said it. It doesn’t show that it’s true. And on the crucifixion, all the early evidence is on the other side.',
    ask: 'Does being early make it true, or only show what he said? What do the earliest sources say about the crucifixion?',
  },
  'iw-7.0': {
    short: 'Then nothing could ever test it. And you’ve agreed that the evidence looks as if he was crucified. I’m asking you to follow it.',
    ask: 'If God made it look that way, who misled the disciples? And how could anyone ever check it?',
  },
  // Archaeology and the Origins of Islam
  'ia-1': {
    short: 'Mecca was there in Muhammad’s day. But no Greek, Roman or Syriac writer clearly mentions it before the conquests. And nothing before the Quran says Abraham built there.',
    ask: 'Which writer before the conquests clearly mentions Mecca? And where does Genesis say that Ishmael grew up?',
  },
  'ia-1.0': {
    short: 'That’s fair, so archaeology can’t speak either way. But then history can’t show that Abraham built the Kaaba. That rests on the Quran.',
    ask: 'I accept that. But then can you say that history shows Abraham built the Kaaba, or do we only have the Quran’s word?',
  },
  'ia-2': {
    short: 'I’d leave that alone. Scholars of early mosques haven’t accepted it. The first Muslims lined up their mosques by the sun.',
    ask: 'How would people in the seventh century have worked out the direction of a city hundreds of miles away?',
  },
  'ia-2.0': {
    short: 'That’s a real question, but it doesn’t point to Petra. There could be several reasons. I’d leave it open.',
    ask: 'Could the Quran be speaking generally, or of places the Meccans passed on their journeys? Does it really point to Petra?',
  },
  'ia-3': {
    short: 'It confirms a lot, and I’m glad to say so. But for about sixty years, no dated inscription names Muhammad as God’s messenger.',
    ask: 'What do those first inscriptions say about Muhammad? When is he first called God’s messenger on one?',
  },
  'ia-3.0': {
    short: 'It is, so I don’t push it. But it means that what the first Muslims believed about him comes mostly from the Quran and later reports.',
    ask: 'I agree. So where do we learn what the first Muslims believed about him, and how early is it?',
  },
  'ia-4': {
    short: 'It proves those passages were there by then. It doesn’t show that the whole Quran was finished, and some of the wording differs.',
    ask: 'Did you know that some of the wording there differs from the Quran? What can a few passages tell us about the whole book?',
  },
  'ia-4.0': {
    short: 'Then it has to understand what it corrects. The Quran pictures Mary as part of what we worship. No church teaches that.',
    ask: 'What does the Quran say Christians believe about Mary? Is that what any church teaches?',
  },
  'ia-5': {
    short: 'The verse doesn’t say he’d be embalmed, lost and found again. And Egypt embalmed its kings, so a mummy is what you’d expect.',
    ask: 'Does the verse say his body would be found centuries later? What did Egyptians usually do with their dead kings?',
  },
  'ia-5.0': {
    short: 'The fact about the title is right. But Genesis also says “the king of Egypt,” and the Quran uses Pharaoh like a man’s name.',
    ask: 'Did you know that Genesis calls him “the king of Egypt” too? And why does Pharaoh’s minister have the name of a Persian, Haman?',
  },
  'ia-6': {
    short: 'From the Jews and Christians in Arabia. They’d been there for centuries, and people were already telling those stories.',
    ask: 'Did you know that Jews and Christians had lived in Arabia for centuries? Couldn’t people have heard the stories from them?',
  },
  'ia-6.0': {
    short: 'By Muslim accounts, Meccans traded with both places. And the Quran expects its hearers to know who Abraham, Moses and Mary are already.',
    ask: 'Didn’t the Meccans trade with Yemen and Syria? And why does the Quran never have to explain who Moses is?',
  },
  'ia-7': {
    short: 'They show that Abraha was real and sent armies north. But they don’t mention Mecca, the Kaaba or an elephant.',
    ask: 'What do his inscriptions say about Mecca, or about an elephant?',
  },
  'ia-7.0': {
    short: 'True, so it can’t disprove the story. But it can’t confirm it either. The king, the city and the date all come from later tradition.',
    ask: 'I agree. But if it’s silent, can it confirm the story either?',
  },
  'ia-8': {
    short: 'That’s fair. My reason isn’t missing ruins. Genesis is much older, it follows where he went, and it never takes him to Mecca.',
    ask: 'If an old source and a much later one disagree about where a man lived, which would you go with?',
  },
  'ia-8.0': {
    short: 'Then some trace of the older story should be left. There’s none, not even in the Samaritans’ copy or the old Greek one.',
    ask: 'Is there any copy that tells it the other way? Why would anyone change it, centuries before Mecca mattered to them?',
  },
  // The Night Journey
  'nj-1': {
    short: 'I don’t say God couldn’t do it. But nobody saw it, so it can’t be a reason to believe in him. You’d have to believe in him first.',
    ask: 'Who saw it happen? If nobody did, can it be a sign for people who don’t already believe?',
  },
  'nj-1.0': {
    short: 'That comes from the same tradition, written down much later. And it doesn’t claim that the Quraysh were convinced.',
    ask: 'Were the people who questioned him convinced? If they weren’t, why should I be?',
  },
  'nj-2': {
    short: 'It isn’t impossible. But the apostles watched Jesus go, and Elisha saw Elijah go. Nobody saw Muhammad go.',
    ask: 'God could do it, I agree. But who was watching when it happened, in each case?',
  },
  'nj-2.0': {
    short: 'Fair. But Paul mentions it once and won’t rest anything on it. The five daily prayers are said to come from the Night Journey.',
    ask: 'Did Paul build any teaching on what he saw? What does Islam build on the Night Journey?',
  },
  'nj-3': {
    short: 'Most do. But in the earliest biography we still have, Aisha says that his body stayed where it was. Early Muslims didn’t all agree.',
    ask: 'Did you know that the earliest biography we still have quotes Aisha saying that his body never left?',
  },
  'nj-3.0': {
    short: 'Then it’s something one man saw and told. We’d have to trust him first, so it can’t prove that he’s a prophet.',
    ask: 'How do we know that a vision is from God? Shouldn’t we test what it says?',
  },
  'nj-4': {
    short: 'In the hadith it starts at fifty, and Moses keeps sending him back to ask for fewer. Didn’t God already know what people could bear?',
    ask: 'Why did it take Moses to say that fifty was too many? Didn’t God know that already?',
  },
  'nj-4.0': {
    short: 'I see the mercy in that. But the story shows that we need someone to stand between us and God. We say that’s Jesus.',
    ask: 'I see the mercy. But who stands between us and God now? Who pleads for you?',
  },
  'nj-5': {
    short: 'One account comes from the first generations of Jesus’ followers: he’s at God’s right hand. The other is six hundred years later, with no witness.',
    ask: 'Where does the New Testament say that Jesus is now? Which account is closer to him in time?',
  },
  'nj-5.0': {
    short: 'Read the line before it. Jesus is talking about who can tell us about heaven firsthand. Enoch and Elijah didn’t come back to teach.',
    ask: 'What is Jesus talking about just before that? Did Enoch or Elijah come back to tell us about heaven?',
  },
  'nj-6': {
    short: 'People had told stories like that for centuries: a prophet, an angel and seven heavens. It wasn’t a new kind of story.',
    ask: 'Have you heard of the Ascension of Isaiah? What do you make of an older story with an angel and seven heavens?',
  },
  'nj-6.0': {
    short: 'True, it doesn’t prove copying. But those older books aren’t Scripture for either of us. The likeness is to pious stories.',
    ask: 'I agree. But if it’s like books that neither of us accepts as Scripture, what does that tell you?',
  },
  // The Farthest Mosque
  'fm-1': {
    short: 'Because it isn’t a good argument. The word means a place of prayer. It doesn’t have to be a building.',
    ask: 'What does the word masjid mean? Does it have to be a building?',
  },
  'fm-1.0': {
    short: 'A Muslim can say that “the mosque” means the great platform, and much of that was still there. I’d ask it once and not press it.',
    ask: 'Could “the mosque” mean the old temple platform? Much of its walls and gates were still there, weren’t they?',
  },
  'fm-2': {
    short: 'The Quran speaks of the farthest place of prayer. It never says Jerusalem. That comes from the hadith and the commentators.',
    ask: 'Where does the Quran itself say that the farthest mosque is in Jerusalem?',
  },
  'fm-2.0': {
    short: 'I accept that Jerusalem mattered to them. But the Quran doesn’t name the first direction either. That comes from later reports.',
    ask: 'Does the Quran say what the first direction was? Where do we learn that it was Jerusalem?',
  },
  'fm-3': {
    short: 'The Quran says that Abraham built one, and a hadith says that Solomon built the other. That’s about a thousand years, not forty.',
    ask: 'Who built each of them? How many years were there between Abraham and Solomon?',
  },
  'fm-3.0': {
    short: 'Then you need reports from outside the Quran, and outside Bukhari and Muslim, to rescue a hadith that’s in both.',
    ask: 'Where does the Quran say that Adam built them? If this hadith needs that much help, what about the ones we can’t check?',
  },
  'fm-4': {
    short: 'They did leave it empty. But for us the temple had done its work. Jesus’ sacrifice was once for all, and God came to live among us in him.',
    ask: 'Why do you think Christians didn’t rebuild it? What did Jesus mean by calling his own body the temple?',
  },
  'fm-4.0': {
    short: 'He did for a time. Then Jesus said that the place would no longer matter. I can be heard anywhere, because he opened the way.',
    ask: 'What did Jesus say when a woman asked him which mountain was the right one?',
  },
  'fm-5': {
    short: 'The hadith says God showed him the city as he spoke. And it doesn’t tell us what he said about it, so there’s nothing for us to check.',
    ask: 'What did he say about Jerusalem? Does the hadith tell us, so that we could check it?',
  },
  'fm-5.0': {
    short: 'Maybe so. But then the description can’t settle anything for me either. I’d rather look at what he taught about Jesus.',
    ask: 'If the description didn’t convince them, can it be the reason I should believe? What else would you point me to?',
  },
  // Is Muhammad Foretold in the Bible?
  'mb-1': {
    short: 'Lots of people marry and lead. The text says he’d be an Israelite whom God knows face to face. That fits Jesus.',
    ask: 'What does the passage itself say that this prophet will be like? And who are the “brothers” he comes from?',
  },
  'mb-1.0': {
    short: 'The same book says that Israel’s king must come from among their brothers, not a foreigner. So “brothers” means Israelites.',
    ask: 'If “brothers” meant Ishmaelites, could Israel have had an Ishmaelite king? What does Deuteronomy 17:15 say?',
  },
  'mb-2': {
    short: 'Jesus says who the Helper is: the Holy Spirit. And he told the disciples they already knew him. That can’t be Muhammad.',
    ask: 'Who does Jesus say the Helper is, in John 14:26? And how could the disciples already know Muhammad?',
  },
  'mb-2.0': {
    short: 'He does. In Acts 13 the Holy Spirit speaks. And Jesus says that the Helper will be in them. You can’t say that of any man.',
    ask: 'What happens in Acts 13:2? And how could a man live inside the disciples?',
  },
  'mb-3': {
    short: 'No known Greek copy says that. They all say Helper. And the Helper there lives inside the disciples.',
    ask: 'Is there any Greek copy of John with that word in it?',
  },
  'mb-3.0': {
    short: 'We have copies of John from centuries before Muhammad, and they already say Helper.',
    ask: 'If copies made long before Muhammad already say Helper, how could it have been changed after him?',
  },
  'mb-4': {
    short: 'Kedar is one of the places told to praise God. It isn’t where the servant comes from. Matthew says that the servant is Jesus.',
    ask: 'Does it say that the servant comes from Kedar, or that Kedar should praise God? How does Isaiah describe the servant?',
  },
  'mb-4.0': {
    short: 'That servant doesn’t shout and won’t break a bruised reed. And he’s put to death for the sins of others.',
    ask: 'What is that servant like? Does Islam say that Muhammad died for the sins of others?',
  },
  // The Quran’s Literary Challenge & Prophecy
  'qc-1': {
    short: 'Who’s the judge? If it’s someone who already believes that it can’t be met, it never will be. What matters more is whether it’s true.',
    ask: 'Who would decide if somebody met it? And if a book is beautiful, does that make it true?',
  },
  'qc-1.0': {
    short: 'Then the proof only works for people who know Arabic. But anyone can check what it says about Jesus.',
    ask: 'If it’s a sign for all mankind, how can people who don’t know Arabic see it? Must they take someone’s word?',
  },
  'qc-2': {
    short: 'Many great poets couldn’t read. The Quran was recited, not written. So that doesn’t prove it came from God.',
    ask: 'Weren’t there great poets in Arabia who couldn’t read? Did that make their words divine?',
  },
  'qc-2.0': {
    short: 'He knew Jews and Christians, and stories went around by word of mouth. And what the Quran tells often matches later legends, not the Bible.',
    ask: 'How did people who couldn’t read learn stories back then? Do the Quran’s versions match the Bible, or later legends?',
  },
  'qc-3': {
    short: 'Those two empires had traded wins for generations. Saying the loser would recover was a fair guess.',
    ask: 'If two sides keep taking turns at winning, how surprising is it when the loser wins the next round?',
  },
  'qc-3.0': {
    short: 'The verse gave itself up to ten years, for one of two old rivals to win again. That’s a forecast, not a miracle.',
    ask: 'How long did the verse give itself? Would you call it a miracle if someone predicted that about two old rivals today?',
  },
  // Scientific Miracles in the Quran?
  'sm-1': {
    short: 'Many old stories say that sky and earth were split apart. And no classical scholar read that verse as the Big Bang until the theory was known.',
    ask: 'Did anyone read it that way before scientists discovered it? When did the earth form, at the start or much later?',
  },
  'sm-1.0': {
    short: 'It depends on the translation. The word can mean making something wide. The old commentators didn’t see a growing universe in it.',
    ask: 'How did Muslim scholars read that verse before the discovery? Is it a prediction if nobody noticed until afterward?',
  },
  'sm-2': {
    short: 'Maybe, for that verse. But in Bukhari, Muhammad explains that at sunset the sun goes to bow down under God’s Throne.',
    ask: 'That’s possible. But how does Muhammad himself explain the sunset, in Bukhari 3199?',
  },
  'sm-2.0': {
    short: 'He also reaches the place where the sun rises, and finds people there. The story treats them as places you can travel to.',
    ask: 'Then what about the place where it rises? Doesn’t he find people living there?',
  },
  'sm-3': {
    short: 'The Bible talks the way we do when we say the sun rises. I don’t claim there’s hidden science in it. If you do for the Quran, we should test that.',
    ask: 'Have I said that the Bible has hidden science in it? If someone says that the Quran does, shouldn’t we test it?',
  },
  'sm-3.0': {
    short: 'I’m saying that its poetry isn’t trying to be science. If you say the Quran is, then it has to pass that test.',
    ask: 'When you say the sun rises, are you being unscientific? Is poetry the same as a claim about science?',
  },
  // Jesus: More Than a Prophet
  'jp-1': {
    short: 'Miracles alone don’t prove it, I agree. But Moses never forgave sins or accepted worship. Jesus did.',
    ask: 'Did Moses ever forgive people’s sins, or accept worship? What do you make of someone who did?',
  },
  'jp-1.0': {
    short: 'Prophets ask and God acts. Jesus has the authority himself. He even forgives sins.',
    ask: 'Did any prophet ever say that he had the authority to forgive sins?',
  },
  'jp-2': {
    short: 'Everyone is made by God’s command. But the Quran calls only Jesus “His word.” That must mean something.',
    ask: 'If it only means that God said “Be,” why isn’t everybody called God’s Word?',
  },
  'jp-2.0': {
    short: 'Yes, but the Quran never calls Adam God’s Word. Being made by a word isn’t the same as being the Word.',
    ask: 'Does the Quran ever call Adam the Word of God? Why only Jesus?',
  },
  'jp-3': {
    short: 'It can mean that. But Jesus meant the one in Daniel who comes with the clouds and rules forever. The high priest called it blasphemy.',
    ask: 'Have you read Daniel 7, where a son of man comes with the clouds? Why did the high priest call Jesus’ words blasphemy?',
  },
  'jp-3.0': {
    short: 'God calls Ezekiel that, meaning a man. Jesus says he’ll sit at God’s right hand and come with the clouds. That’s Daniel’s figure.',
    ask: 'Did Ezekiel ever say that he would sit at God’s right hand and come with the clouds?',
  },
  // The Cross and Resurrection
  'cr-1': {
    short: 'The servant in Isaiah suffers for the people, so he can’t be the people. And David was never pierced, or had his clothes gambled for.',
    ask: 'If the servant is Israel, how can he suffer for Israel’s sins? When were David’s hands and feet pierced?',
  },
  'cr-1.0': {
    short: 'Many don’t. But the servant is innocent, and he dies for the people’s sins. The first Jews who followed Jesus read it as about him.',
    ask: 'How would you explain that he’s innocent and suffers for the sins of God’s people? Could that be the nation?',
  },
  'cr-2': {
    short: 'Most did, but not all. John says he was there, and so were Jesus’ mother and other women. It was a public execution.',
    ask: 'Who does John say was standing by the cross? Wasn’t it done in public?',
  },
  'cr-2.0': {
    short: 'John was there too. And someone making it up back then would hardly pick women as witnesses. The Gospels say it because it happened.',
    ask: 'If you were inventing the story back then, whom would you choose as witnesses?',
  },
  'cr-3': {
    short: 'They give different details, as witnesses do. They all agree that he died, the tomb was empty, and people saw him alive.',
    ask: 'When several people describe the same event, do they all mention the same details? What do they agree on?',
  },
  'cr-3.0': {
    short: 'Several. Luke names three and mentions others. No writer says that his list is complete.',
    ask: 'If I name one friend I went with, does that mean nobody else was there? Does any of the writers say his list is complete?',
  },
  // Salvation: Scales or Grace?
  'gg-1': {
    short: 'Paul saw that question coming, and he said, “Certainly not!” If you’ve truly been rescued, you don’t want to go back.',
    ask: 'If someone gave his life to save you, would you want to go on hurting him?',
  },
  'gg-1.0': {
    short: 'Fear works while someone’s watching. Love changes what you want. People forgiven at a great price don’t take sin lightly.',
    ask: 'Which changes a person more: being afraid of getting caught, or being loved and forgiven?',
  },
  'gg-2': {
    short: 'A judge who just lets the guilty go isn’t good. At the cross God is fair and merciful at once: the debt is paid, and we’re forgiven.',
    ask: 'If a judge let a guilty man go because he felt kind, would you call that justice?',
  },
  'gg-2.0': {
    short: 'If a king pardons a murderer, the victim gets no justice. At the cross God paid the debt himself.',
    ask: 'What would the victim’s family say about that pardon? Who pays for what was done?',
  },
  'gg-3': {
    short: 'It would be, if it depended on me. It depends on what Jesus did. Even Muhammad said his own deeds couldn’t save him.',
    ask: 'It would be, if it rested on what I’ve done. But what if it rests on what Jesus did?',
  },
  'gg-3.0': {
    short: 'He was. He wrote, “I am convinced that He is able to guard what I have entrusted to Him.” He was sure of Christ, not himself.',
    ask: 'What does Paul say in 2 Timothy 1:12? Is he sure of himself there, or of Christ?',
  },
  'gg-4': {
    short: 'Following him means trusting him, not copying his diet. And he kept the Sabbath and the Passover too. Do Muslims keep those?',
    ask: 'Did Jesus say to copy what he ate, or to trust him? And do Muslims keep the Sabbath and the Passover, as he did?',
  },
  'gg-4.0': {
    short: 'He said “until everything is accomplished.” And he’d just said that he came to fulfill the Law. On the cross he said, “It is finished.”',
    ask: 'How does that sentence end? And what did Jesus say from the cross?',
  },
  'gg-5': {
    short: 'They’re answering different questions. Paul: how are we made right with God? By faith. James: how can you tell faith is real? It acts.',
    ask: 'What question is Paul answering, and what question is James answering? Could both be right?',
  },
  'gg-5.0': {
    short: 'Look at his example. Abraham was counted righteous for believing long before he offered Isaac. The deed showed his faith was real.',
    ask: 'Which came first: God counting Abraham righteous, or Abraham offering Isaac?',
  },
  // Answering: “The Trinity Is Polytheism”
  'tr-1': {
    short: 'True. And “tawhid” isn’t in the Quran. Each is a word for what a book teaches. What matters is whether the teaching is there.',
    ask: 'Is the word “tawhid” in the Quran? Does that make it wrong?',
  },
  'tr-1.0': {
    short: 'Tawhid isn’t in the Quran either, and it’s the center of Islam. Jesus said to baptize in one name: Father, Son and Holy Spirit.',
    ask: 'Would you say that about tawhid? And why does Jesus say “name,” not “names,” and then list three?',
  },
  'tr-2': {
    short: 'We’re not adding up gods. There’s one God, one being, in three persons. Can I show you where the Bible teaches it?',
    ask: 'Am I saying that there are three gods, or one God in three persons? Would you look at Exodus 3 with me?',
  },
  'tr-2.0': {
    short: 'Only if they’re three separate beings, and they’re not. The Bible says there’s one God, and also shows the LORD sent by the LORD.',
    ask: 'Who is sending whom in Zechariah 2:10-11? How would you explain the LORD sent by the LORD?',
  },
  'tr-3': {
    short: 'Nicaea defended what Christians believed about Christ against someone who said that he was created. The New Testament already calls Jesus God.',
    ask: 'If it was invented in 325, why does John’s Gospel already call Jesus God?',
  },
  'tr-3.0': {
    short: 'Because someone denied it, and they needed exact words. Christians were already worshiping Jesus as God.',
    ask: 'When do people write a careful definition: when everyone agrees, or when someone challenges it?',
  },
  'tr-4': {
    short: 'You’re right about that verse, and modern Bibles leave it out or mark it. The teaching never depended on it.',
    ask: 'You’re right about that verse. But what about Matthew 28:19 and John 1:1?',
  },
  'tr-4.0': {
    short: 'People taught it from other passages for centuries before that wording was in any Greek copy. Take it out and nothing changes.',
    ask: 'If you take that verse out, which part of the teaching disappears?',
  },
  'tr-5': {
    short: 'Simpler isn’t always truer. What matters is what God has said about himself. Even the Quran speaks of his Word and his Spirit.',
    ask: 'Should God be as simple as we’d expect, or should we listen to what he says? Why does the Quran call Jesus “His word”?',
  },
  'tr-5.0': {
    short: 'If we could fully understand God, he’d be no bigger than our minds. What matters is what he’s told us about himself.',
    ask: 'Would you expect to understand everything about God? What does the Quran say about how much of his knowledge we grasp?',
  },
  'tr-6': {
    short: 'Pagan triads are three separate gods. We believe in one. The first Christians were Jews, and they learned this from the Hebrew Scriptures.',
    ask: 'Would first-century Jews, ready to die rather than worship other gods, have copied a pagan set of three?',
  },
  'tr-6.0': {
    short: 'Those are separate gods, or three gods seen as one reality. We believe in one God who has always been Father, Son and Spirit.',
    ask: 'Are those one God, or three? Does sharing a number mean that one came from the other?',
  },
  // Answering: “Jesus Never Claimed to Be God”
  'do-1': {
    short: 'Greater in position, not in what he is. A president is greater than I am, but not more human. Jesus had humbled himself for a while.',
    ask: 'Is a president more human than you? Could “greater” be about his position and not what he is?',
  },
  'do-1.0': {
    short: 'In the same Gospel he says he and the Father are one. “Greater” is about his humble place on earth, which he was about to leave.',
    ask: 'How does that fit with “I and the Father are one,” in the same Gospel? What was he about to leave?',
  },
  'do-2': {
    short: 'As a man he grew and learned. But look at the order he gives there: the angels, the Son, the Father. He puts himself above the angels.',
    ask: 'Who does Jesus put himself above in that verse? What kind of person is above the angels?',
  },
  'do-2.0': {
    short: 'Peter heard him say that, and later told him, “Lord, You know all things.” Jesus is truly man and truly God, so both are true.',
    ask: 'Then why did Peter later say to him, “Lord, You know all things”? Did Jesus correct him?',
  },
  'do-3': {
    short: 'No. The Son prays to the Father. They’re two persons, not one. And the Son lived as a true man, and depended on the Father.',
    ask: 'If the Father and the Son are two persons, is Jesus praying to himself? What does he say in John 17:5?',
  },
  'do-3.0': {
    short: 'Two persons, but one God. The Father loved the Son before there was a world. That’s just what we mean by the Trinity.',
    ask: 'Two persons, yes. But does that have to mean two Gods? Who was the Father loving before the world began?',
  },
  'do-4': {
    short: 'Read the rest: “God is not a man, that He should lie.” It’s about not lying. It doesn’t say that he can’t become a man.',
    ask: 'How does that verse go on? Is it about whether God can become a man, or whether he lies?',
  },
  'do-4.0': {
    short: 'Who decides that? Someone great who stoops to save people isn’t less great. He’s greater.',
    ask: 'If a king got down in the mud to save a child, would you think less of him, or more?',
  },
  'do-5': {
    short: 'He didn’t say that he wasn’t good. He was making the man think: if only God is good, what are you saying about me?',
    ask: 'Does Jesus say that he isn’t good, or does he ask why the man called him good? What did he want the man to work out?',
  },
  'do-5.0': {
    short: 'He never says that. He asks a question, and then tells the man to leave everything and follow him.',
    ask: 'Does he say “I am not good,” or does he ask a question? And what kind of person says, leave everything and follow me?',
  },
  'do-6': {
    short: 'He went to Israel first. But in that same story he heals the daughter of a woman who isn’t Jewish, and later he sends his disciples to all nations.',
    ask: 'What does he do for the woman in that story? And where does he send his disciples in Matthew 28?',
  },
  'do-6.0': {
    short: 'Even in his ministry he praised a Gentile officer’s faith, and said that many would come from east and west into the kingdom.',
    ask: 'What did Jesus say about the faith of an officer who wasn’t Jewish? Who did he say would come from east and west?',
  },
  'do-7': {
    short: 'We agree that there’s only one true God. But two verses later Jesus asks for the glory he had with the Father before the world existed.',
    ask: 'What does he ask for two verses later? Could a prophet say that he had shared God’s glory before the world existed?',
  },
  'do-7.0': {
    short: 'Jude calls Jesus our only Lord. By that rule the Father couldn’t be Lord. “Only” rules out false gods, not the Son.',
    ask: 'Jude calls Jesus our only Lord. Does that mean that the Father isn’t Lord?',
  },
  'do-8': {
    short: 'As a man, he does worship the Father. But a few verses later Thomas calls him “My Lord and my God!” and Jesus accepts it.',
    ask: 'What does Thomas call Jesus eleven verses later? Does Jesus tell him to stop?',
  },
  'do-8.0': {
    short: 'In Hebrews, God calls the Son “O God,” and the Son also has a God, because he became man. And God made the universe through him.',
    ask: 'Who does God call “O God” in Hebrews 1:8? And can a creature make the universe?',
  },
  'do-9': {
    short: 'Read around it. He says that he does whatever the Father does, and that everyone should honor him just as they honor the Father.',
    ask: 'Why did his opponents want to kill him in that passage? What does he say that he does, just like the Father?',
  },
  'do-9.0': {
    short: 'It’s about how the Son relates to the Father, not weakness. In the same passage he raises the dead with his voice.',
    ask: 'What creature has life in himself, or raises the dead with his voice?',
  },
  'do-10': {
    short: 'He was truly a man, and we say so too. But in the same sermons Peter calls him “the Author of life” and “Lord.” Both are true.',
    ask: 'What else does Peter call Jesus in those sermons? Would you call a mere man “the Author of life”?',
  },
  'do-10.0': {
    short: 'Paul says that he took that role. He was in the form of God, and he became a servant. It’s what he took on, not all that he is.',
    ask: 'If a king chose to serve at the table, would he stop being king?',
  },
  'do-11': {
    short: 'Abraham and Moses did that too, long before Islam. Listen to what he prayed: he said “My Father,” and spoke of his death.',
    ask: 'What did Jesus call God in that prayer? What was the cup he was talking about?',
  },
  'do-11.0': {
    short: 'In the Bible people pray standing, kneeling and lying down. Jesus said that what counts is spirit and truth.',
    ask: 'What did Jesus say when he was asked about the right place to worship? Would he say something different about posture?',
  },
  // Answering: “No One Can Bear Another’s Sins”
  'ao-1': {
    short: 'That’s about children being punished for their parents’ sins against their will. Jesus wasn’t forced. He gave his life himself.',
    ask: 'Is that about someone punished against his will, or someone who offers himself? What does Isaiah 53 say about the servant?',
  },
  'ao-1.0': {
    short: 'It says that a son won’t be punished for his father. The same Scriptures promise a servant who bears the sin of many.',
    ask: 'Then who is the servant in Isaiah who bears the sin of many?',
  },
  'ao-2': {
    short: 'It would be, if he were forced. But here the judge himself pays, and he does it freely.',
    ask: 'What if the judge himself stepped down and paid the fine? Would that be unjust, or love?',
  },
  'ao-2.0': {
    short: 'The Son gave his life freely. Whenever you forgive someone, you’re the one who bears the cost. That’s what God did.',
    ask: 'When you forgive someone who owes you, who ends up paying?',
  },
  'ao-3': {
    short: 'A judge who drops every penalty isn’t good. God takes sin seriously and loves us, so he paid the price himself.',
    ask: 'Would you trust a judge who never punished anyone? How could God be fair and still forgive?',
  },
  'ao-3.0': {
    short: 'In Genesis, God dressed them in skins, which suggests that an animal died. Covering sin cost something from the start.',
    ask: 'Where did the skins that God gave them come from, in Genesis 3:21? What does that suggest?',
  },
  'ao-4': {
    short: 'To die isn’t to stop existing. Jesus died as a man: his body died. He didn’t stop being God.',
    ask: 'When a person dies, do they stop existing? So what does it mean to say that Jesus died?',
  },
  'ao-4.0': {
    short: 'God never stopped existing. Jesus’ body was in the tomb. The Father and the Spirit didn’t die, and the Son still held all things up.',
    ask: 'Does dying mean you stop existing, or that body and soul are parted? Which part of Jesus was in the tomb?',
  },
  // Answering: “The Bible Has Been Corrupted”
  'bc-1': {
    short: 'He’s blaming teachers who handled the law falsely. He goes on quoting the law himself, and appealing to it.',
    ask: 'If the law was corrupt, why does Jeremiah go on quoting it?',
  },
  'bc-1.0': {
    short: 'They handled it falsely. But the next verse says that they rejected God’s word. It had to be there for them to reject it.',
    ask: 'How can you reject a word that isn’t there anymore?',
  },
  'bc-2': {
    short: 'It’s about people who write something and say it’s from God. That’s a forgery. It isn’t about the real Torah, which the Quran says has light in it.',
    ask: 'Does it say that the Torah was replaced, or that some people wrote things of their own? What does Quran 5:44 say about the Torah?',
  },
  'bc-2.0': {
    short: 'The verse doesn’t say, and it doesn’t name the Torah or the Gospel. And the Quran still tells Christians to judge by the Gospel.',
    ask: 'Does that verse name the Torah or the Gospel? Then why does the Quran tell Christians to judge by the Gospel?',
  },
  'bc-3': {
    short: 'Peter, James and John knew Jesus, and they accepted Paul. He says that they all preached the same thing.',
    ask: 'If Paul changed the message, why did Peter and Jesus’ own brother accept him?',
  },
  'bc-3.0': {
    short: 'He says that the risen Jesus appeared to him. And he took his message to the leaders in Jerusalem, and they accepted it.',
    ask: 'What did the people who had walked with Jesus say when Paul told them his message?',
  },
  'bc-4': {
    short: 'There’s one gospel, told by four writers, like four witnesses to one event. The Christians in Muhammad’s day had those same four.',
    ask: 'If four people describe the same event, is that four events? Which Gospel did Christians have in Muhammad’s day?',
  },
  'bc-4.0': {
    short: 'Jesus didn’t write a book, and nobody in the first century says he did. His followers wrote down what he said and did.',
    ask: 'Who in the first century says that Jesus was given a book? Where does that picture come from?',
  },
  'bc-5': {
    short: 'Yes, and most modern Bibles tell you so. We know because we have so many old copies to compare. No Christian teaching depends on them.',
    ask: 'How do we know that they were added? Could you find out the same about the Quran, if the other copies were burned?',
  },
  'bc-5.0': {
    short: 'The copies show us those two and a few short verses. Anything else that was added would show up the same way.',
    ask: 'If we can spot these by comparing old copies, wouldn’t the same copies show us any others?',
  },
  'bc-6': {
    short: 'That’s about Hebrew being explained in Arabic, which most Muslims could hardly check. It doesn’t say that the Scripture was corrupt.',
    ask: 'Was he talking about the Scripture itself, or people explaining it in Arabic? What does Quran 5:47 tell Christians to do?',
  },
  'bc-6.0': {
    short: 'In the same hadith he tells Muslims to say that they believe in what was sent down. Not judging an explanation isn’t calling the Torah corrupt.',
    ask: 'What did he tell Muslims to say instead? Does that sound like someone calling the Torah corrupt?',
  },
  'bc-7': {
    short: 'We all have the same 27 books of the New Testament. The difference is a few older Jewish books. None of them changes who Jesus is.',
    ask: 'Which of those extra books would change who Jesus is, or whether he died?',
  },
  'bc-7.0': {
    short: 'We agree on every book that tells about Jesus. Arguing over the edge doesn’t put the center in doubt.',
    ask: 'Do we disagree about any of the books that tell us about Jesus?',
  },
  // Sharing the Gospel with a Muslim
  'sg-1': {
    short: 'I understand, and I’m not asking you to stop loving your family. But neither of us chose where we were born. Would you read a Gospel with me?',
    ask: 'If you’d been born in my family and I in yours, would the truth be different?',
  },
  'sg-1.0': {
    short: 'They might, and I won’t pretend they won’t. Jesus promised that nobody who loses family for him is left without one. I’d walk with you.',
    ask: 'That’s a real cost. Would it help to know what Jesus promised people who lost their family for him?',
  },
  'sg-2': {
    short: 'Because they say opposite things about Jesus. They can’t both be right. If he’s the only way, the kindest thing is to tell you.',
    ask: 'If one says that Jesus died and rose, and the other says he didn’t, can both be right?',
  },
  'sg-2.0': {
    short: 'Islam says the same about itself. So we both think that not every way is right. Let’s look at which one is true.',
    ask: 'Doesn’t the Quran say that about Islam? So shouldn’t we ask which claim is true?',
  },
  'sg-3': {
    short: 'Turn to God, admit your sin, and trust Jesus. He died for you and rose again. It’s a gift you receive. Then you’re baptized and follow him.',
    ask: 'What if it isn’t a list of things to do, but a gift? Would you like to read more about it with me?',
  },
  'sg-3.0': {
    short: 'No. The first Christians were from the Middle East. You’d give up what dishonors God and keep what’s good.',
    ask: 'Where were the first Christians from? What in your culture do you love most?',
  },
};
