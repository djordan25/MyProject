import type { OtherWays } from './index';

export const branches: Record<string, OtherWays> = {
  // Sunni Islam: Beliefs and Authorities
  'sno-1': {
    short: 'I’ll take it as your standard, then. But the hard parts stand too, like the other copies of the Quran being burned, and killing people who leave Islam.',
    ask: 'If all of it is sound, do you accept the hard reports too, like the one about killing those who leave Islam?',
  },
  'sno-1.0': {
    short: 'That’s fair. But on leaving Islam, all four schools read those hadith and reached one ruling: death for the man who won’t return. That’s your scholars, not me.',
    ask: 'How did the four schools read those hadith? Did any of them say that a man who leaves Islam and won’t return may live?',
  },
  'sno-2': {
    short: 'That hadith is graded weak, though your scholars say its many chains help. And who has to agree? Muslims were divided within a generation.',
    ask: 'Whose agreement counts, and when? Do the Shia count?',
  },
  'sno-2.0': {
    short: 'That verse is about people who turn against Muhammad after seeing the truth. It doesn’t say that later scholars can’t all be wrong.',
    ask: 'Who is that verse talking about? Does it say that scholars can’t agree on a mistake?',
  },
  'sno-3': {
    short: 'Sunnis have worked hard at that. But the schools, the six books and the creeds came later. Shia Muslims say the same of themselves.',
    ask: 'When were the four schools and the six books put together? And don’t Shia Muslims say that they’re the original too?',
  },
  'sno-3.0': {
    short: 'It can, I agree. Then the same goes for the Gospels, and they were written much sooner. I just want one standard for both.',
    ask: 'If later writing can carry early testimony, isn’t that true of the Gospels too?',
  },
  'sno-4': {
    short: 'There are kind ones, and I’m glad to say so. But Sunni teaching says that the whole pattern is binding, not just the kind parts.',
    ask: 'Can a Sunni keep the kind hadith and leave the others out? What do you do with the one about killing those who leave Islam?',
  },
  'sno-4.0': {
    short: 'It did, and I won’t hide that. It was for Israel as a nation, for a time. Jesus gave his church no sword.',
    ask: 'Was that law for one nation for a time, or for everyone forever? What weapon did Jesus give his church?',
  },
  'sno-5': {
    short: 'You’re right, I’m not a scholar. But I read what Muslims publish. If only scholars may read these books, how can you ask me to look into Islam?',
    ask: 'If I can’t read these books without being a scholar, how could I ever find out whether Islam is true?',
  },
  'sno-5.0': {
    short: 'I agree. But I’m not prescribing. I’m asking what the prescription says. How do the scholars explain it?',
    ask: 'May a patient ask what’s in the medicine? So how do your scholars explain this one?',
  },
  'sno-6': {
    short: 'Guidance tells you what to do. It doesn’t tell you that you’ll be accepted. Jesus gives himself, and his apostle says that we can know we have eternal life.',
    ask: 'Do you know that you’ll be accepted on that Day? Would you like to?',
  },
  'sno-6.0': {
    short: 'I’m glad you rely on mercy. But can you know that you have it? We can, because Christ died for us while we were still sinners.',
    ask: 'What is that mercy based on, and how would you know that you have it?',
  },
  // The Companions and the First Caliphs
  'snc-1': {
    short: 'That’s real praise, and I’m not insulting anyone. But the Quran also scolds companions, for wanting the world and for running away.',
    ask: 'Does the Quran only praise them? What does it say about Uhud and Hunayn?',
  },
  'snc-1.0': {
    short: 'It does, so they were sinners who needed forgiving, like all of us. But that doesn’t cover what happened thirty years later.',
    ask: 'Does being forgiven for Uhud settle what they did thirty years later? What did al-Bara say about that himself?',
  },
  'snc-2': {
    short: 'That hadith is about a judge giving a ruling, not two armies. And Muhammad said that when Muslims draw swords on each other, both are in the Fire.',
    ask: 'Is that hadith about a judge’s ruling, or a war? What did Muhammad say about two Muslims who draw swords on each other?',
  },
  'snc-2.0': {
    short: 'The scholars say that. The hadith itself makes no exception. The companion who heard it used it about that very war.',
    ask: 'Where in the hadith itself is that exception? How did the companion who heard it use it?',
  },
  'snc-3': {
    short: 'That’s the usual reading, and I take it seriously. But Muhammad calls them “My companions,” and has to be told what they did.',
    ask: 'Why does Muhammad call them “My companions,” and why does he have to be told what they did?',
  },
  'snc-3.0': {
    short: 'Then it’s true by definition: anyone who turned out badly doesn’t count. But in the hadith even Muhammad is surprised.',
    ask: 'If we drop everyone who turned out badly, what does it prove that the rest were good?',
  },
  'snc-4': {
    short: 'I’ve quoted only Sunni books, mostly Bukhari. And I’m not taking the Shia side.',
    ask: 'Is Bukhari a Shia book? Which of the things I quoted isn’t in a Sunni collection?',
  },
  'snc-4.0': {
    short: 'I respect the motive. But if I’m asked to accept Islam on their word, I should be allowed to look at them.',
    ask: 'If someone asked you to trust a witness, wouldn’t you want to know about him?',
  },
  'snc-5': {
    short: 'Peter did deny him, and they did run. We know because the New Testament tells us. But they never drew swords on each other, and they went on to suffer for him.',
    ask: 'How do we know what the apostles did wrong? And what turned men who ran away into men who would suffer for him?',
  },
  'snc-5.0': {
    short: 'Paul’s own letter says that James, Peter and John gave him their hand in fellowship. They preached the same message.',
    ask: 'Then why did James, Peter and John give Paul “the right hand of fellowship”?',
  },
  'snc-6': {
    short: 'A sinner can pass on a true report. But the men who fixed the text of the Quran were part of those fights.',
    ask: 'Who decided which Quran text was kept, and which copies were burned? Were those men outside the disputes?',
  },
  'snc-6.0': {
    short: 'Many knew it by heart, I agree. But the written text came through one collector, one committee and one caliph’s order.',
    ask: 'How many people collected the written text? And who gave the order to burn the other copies?',
  },
  // Salafis, Sufis and Traditionalists
  'sns-1': {
    short: 'I like that rule. So for Jesus, let’s go to the earliest sources. They’re from his own century, and they say that he died and rose.',
    ask: 'If the earliest sources are best, which are the earliest for Jesus: the New Testament, or a book six hundred years later?',
  },
  'sns-1.0': {
    short: 'They did worship one God, and they worshiped Jesus. Paul was already saying it in the 50s, long before Nicaea.',
    ask: 'If they were Jews who worshiped one God, why did Thomas call Jesus “My Lord and my God!”?',
  },
  'sns-2': {
    short: 'I long for that too, and I’m not offering debate in place of love. I have news: God loved us first, before we ever followed him.',
    ask: 'May I ask how you know that God loves you? Did he love you first, or once you followed him?',
  },
  'sns-2.0': {
    short: 'I’m glad of that. But how has he shown it, and can a sinner be sure? The gospel says that Christ died for us while we were still sinners.',
    ask: 'How has God shown you that love? Could you be sure it’s for you on your worst day?',
  },
  'sns-3': {
    short: 'You want someone near God to speak for you, and that’s a good instinct. Jesus is alive with God now, and he has no sin.',
    ask: 'Whom would you want speaking for you: someone with sins of his own to be forgiven, or someone with none?',
  },
  'sns-3.0': {
    short: 'In that same hadith, Adam, Noah, Abraham and Moses each name a fault of their own. Jesus has none to mention.',
    ask: 'What fault does Jesus mention in that hadith? What about Adam, Noah, Abraham and Moses?',
  },
  'sns-4': {
    short: 'You share a lot. But some Muslims accuse others of unbelief too. Both of us are divided, so that can’t show who’s right.',
    ask: 'Don’t some Salafis and Sufis accuse each other of serious error? If both of us are divided, can that settle which is true?',
  },
  'sns-4.0': {
    short: 'I wish that were true. In 2005 Muslim leaders had to declare that these groups may not be called apostates.',
    ask: 'Then why did Muslim leaders have to declare in 2005 that these groups mustn’t be called apostates?',
  },
  'sns-5': {
    short: 'Gladly. But you do rely on men. You call a hadith authentic because Bukhari or al-Albani said so. I only ask whether they were right.',
    ask: 'How do you know that a hadith is authentic? Didn’t a man tell you?',
  },
  'sns-5.0': {
    short: 'Good rule. But that evidence is mostly what some men said about other men. And nobody checks the companion at the top.',
    ask: 'What is that evidence made of? Isn’t it men’s opinions about other men?',
  },
  'sns-6': {
    short: 'I respect that, and I’m not asking you to look down on your family. But there’s a deeper question: can my sins be forgiven?',
    ask: 'May I tell you one story Jesus told, about a son who came home?',
  },
  'sns-6.0': {
    short: 'I’m glad you want to be good. But how good is good enough? The gospel says that we’re saved by grace, as a gift.',
    ask: 'How good is good enough? How would you know when you’d got there?',
  },
  // Shia Islam: Beliefs and Authorities
  'sho-1': {
    short: 'That’s a good instinct. But how do you know what they taught? Al-Kafi was put together about three hundred years after Muhammad.',
    ask: 'I agree that family would know. But how did their teaching get from them to the page, and how long did it take?',
  },
  'sho-1.0': {
    short: 'That’s honest work. But al-Kafi was put together three centuries after Muhammad. The Gospels were written while people who knew Jesus were still alive.',
    ask: 'If being late is a problem for the Gospels, isn’t it a bigger one for al-Kafi?',
  },
  'sho-2': {
    short: 'I don’t want to divide anyone. But your scholars call the Imamate a root of the religion. If it’s a root, it isn’t small.',
    ask: 'Is the Imamate a root of the religion? If it is, can it be a small difference?',
  },
  'sho-2.0': {
    short: 'We are divided, and it shames us. But none of us says that the apostles ignored Jesus’ clear command within days.',
    ask: 'Do any Christians say that the apostles threw out what Jesus told them the week he left?',
  },
  'sho-3': {
    short: 'Thanks for telling me. I won’t use them as proof with you. Let’s stay with the Quran, which we can both open.',
    ask: 'That’s fine. Would you be happy if we stayed with the Quran and the sources that your own scholars quote?',
  },
  'sho-3.0': {
    short: 'Then let’s read it. It tells Christians to judge by the Gospel, and that Gospel says that Jesus died and rose.',
    ask: 'Why would the Quran send me to the Gospel, and then deny what’s at the heart of it?',
  },
  'sho-4': {
    short: 'I respect that. But your own teachers say you may follow them in the law, not in the roots of the faith. Those you have to see for yourself.',
    ask: 'Don’t your scholars say that you have to work out the roots of the faith for yourself?',
  },
  'sho-4.0': {
    short: 'I don’t doubt that you’re sincere. But people born into other faiths are certain too. Your scholars say to test it yourself.',
    ask: 'If someone born a Hindu is just as certain, how would the two of you find out who’s right?',
  },
  'sho-5': {
    short: 'I agree, God is just. But nobody was forced. Jesus is God the Son, and he gave himself. The judge paid the penalty himself.',
    ask: 'Is it unjust if the judge himself chooses to pay the penalty?',
  },
  'sho-5.0': {
    short: 'That’s about people being made to pay. You honor Husayn for giving his life. If that’s noble in him, it can’t be unjust in Christ.',
    ask: 'You love Husayn because he gave his life. Why would the same thing be wrong in Christ?',
  },
  // Ali, Ghadir Khumm and the Imamate
  'shi-1': {
    short: 'But the Quran commands prayer over and over. It never once states the Imamate, and you say that’s a root of the faith.',
    ask: 'The Quran commands prayer many times. Where does it command belief in the Imams, even once?',
  },
  'shi-1.0': {
    short: 'True, but nobody says that Abu Bakr is a root of religion. If everything hung on Ali, one plain sentence would have settled it.',
    ask: 'Is Abu Bakr a root of religion? If following Ali is, why isn’t there one plain sentence about it?',
  },
  'shi-2': {
    short: 'But what was the Imam for? He was meant to be there to correct people. Nobody has been able to ask him anything for a thousand years.',
    ask: 'If we need an Imam so that he can correct us, who has been able to ask him a question in the last thousand years?',
  },
  'shi-2.0': {
    short: 'That’s a different argument. The point was that people need someone they can ask. A hidden guide can’t tell me which scholar is right.',
    ask: 'When two ayatollahs disagree about a verse, how does the hidden Imam tell you which one is right?',
  },
  'shi-3': {
    short: 'We do disagree about Peter. But the gospel doesn’t rest on a successor. Jesus is alive, so nobody has to take his place.',
    ask: 'If Jesus rose and lives forever, why would he need a successor?',
  },
  'shi-3.0': {
    short: 'We need teachers, yes. But none of them is sinless, and none can add to the faith. The apostles laid the foundation once.',
    ask: 'Is a teacher the same as a sinless guide? How many times do you lay a foundation?',
  },
  'shi-4': {
    short: 'That’s a strong point. Say you’re right. Then almost all of those thousands went back on it within three months. What does that say about them?',
    ask: 'Say you’re right. How did almost everyone who heard it accept another man within three months?',
  },
  'shi-4.0': {
    short: 'But Israel’s book wasn’t left to the people who made the calf. By the usual account, the Quran was left to the companions.',
    ask: 'If the companions were like the people who worshiped the calf, who gave you your Quran?',
  },
  'shi-5': {
    short: 'The hadith talks about rulers. Of your twelve, only Ali really ruled, and Hasan for a few months.',
    ask: 'Does that hadith talk about men who rule? How many of the twelve Imams ever did?',
  },
  'shi-5.0': {
    short: 'But the hadith says that this matter wouldn’t end until twelve had passed. On your view it was pushed aside on the first day.',
    ask: 'If their rule was pushed aside on the very first day, how could it last until twelve of them had passed?',
  },
  'shi-6': {
    short: 'If that writing was needed, a noisy room stopped God’s last messenger. If it wasn’t needed, it proves nothing about Ali.',
    ask: 'Was that writing needed or not? If it was, why was it never written?',
  },
  'shi-6.0': {
    short: 'Then nothing was lost that Thursday. And if Ghadir was so clear to thousands, why did it need a private note?',
    ask: 'If everyone had already heard it plainly, why did he need to write it down?',
  },
  // The Shia, the Companions and the Quran
  'shs-1': {
    short: 'Then you’re trusting the whole community. But you say that the same community ignored Ghadir within three months. Why trust them on the Book?',
    ask: 'If nearly all of them got Ghadir wrong, how do you know that they got the Quran right?',
  },
  'shs-1.0': {
    short: 'For most verses, I agree. But if Ali had been named, they’d have had every reason to drop it. Some early reports in your books say they did, though your scholars reject them.',
    ask: 'If Ali’s name had been in a verse, who would have had a reason to leave it out? Do you think they’d never have done that?',
  },
  'shs-2': {
    short: 'That’s a strong answer. But we know what the Imams said only through reports, and your scholars are still sifting them.',
    ask: 'That’s a strong answer. But how do we know what the Imams said about it? Aren’t those reports still being sifted?',
  },
  'shs-2.0': {
    short: 'Then something was lost at the start: the true order and the Imam’s own notes. If nothing that mattered was lost, why make so much of that copy?',
    ask: 'If his copy had the true order and his own notes, did the community lose something when they refused it?',
  },
  'shs-3': {
    short: 'I agree, you read the same Quran. But the reports are in your earliest books, and a leading Shia scholar argued from them. Enemies didn’t invent the idea.',
    ask: 'I agree that you read the same Quran. But how did those reports get into your earliest books?',
  },
  'shs-3.0': {
    short: 'They did, to their credit. But he was collecting what the old books already said. So the idea was there long before him.',
    ask: 'Did he make those reports up, or did he find them in the old books?',
  },
  'shs-4': {
    short: 'You’ve described it fairly, and I’m sorry for how people use it. My question is about the sources: how do you tell which sayings were said out of caution?',
    ask: 'If an Imam sometimes spoke out of caution, how do scholars know which sayings were his real view?',
  },
  'shs-4.0': {
    short: 'I see the logic. But at that step you look for what differs from most Muslims. And if you’re still in doubt, it says to wait for the Imam.',
    ask: 'When two reports still conflict, why should the one that differs from most Muslims win? And if you’re still in doubt, whom can you ask?',
  },
  'shs-5': {
    short: 'Sunni books do say that it was allowed. But look at it: a payment, a set time, and then they part. She doesn’t even inherit from him.',
    ask: 'If you take away the name, what’s the difference between that and paying for a fixed time together?',
  },
  'shs-5.0': {
    short: 'Those rules are better than none. But marriage is meant to last. This one is made to end, and she’s left with no claim on him.',
    ask: 'Is it still a marriage if its last day is set before it begins?',
  },
  'shs-6': {
    short: 'That is honest, and I admire it. But it leaves you unsure of much of what the Imams taught, and the Imam who could tell you is hidden.',
    ask: 'I admire that. But after all the sifting, how much can you be sure that the Imams really taught?',
  },
  'shs-6.0': {
    short: 'That’s fair. But then it’s scholars weighing old reports, like any historian. It isn’t the certain guidance that the Imams were meant to give.',
    ask: 'I agree. But who decides, and could they be wrong? Is that the certain guidance you were promised?',
  },
  // Karbala and the Cross
  'shk-1': {
    short: 'I honor him. A martyr can save a cause. But he can’t take away my sin. The Bible says that’s what Jesus did.',
    ask: 'What did his death do for your sins? Is an example of courage enough for that?',
  },
  'shk-1.0': {
    short: 'I find that striking. It senses that the ram pointed to a greater death. But a ransom sets someone free. Jesus gave himself as one for all.',
    ask: 'What does a ransom do? Whom did Husayn’s death set free, and from what?',
  },
  'shk-2': {
    short: 'You’re right that we can’t stand before God alone. But someone who pleads for us needs something to plead. Jesus pleads his own death.',
    ask: 'When they speak up for you, what will they point to? What about your sins themselves?',
  },
  'shk-2.0': {
    short: 'Even a holy friend’s request doesn’t deal with my guilt. A just judge can’t overlook sin. Jesus dealt with the sin itself.',
    ask: 'If a just judge has a friend who asks him to overlook a crime, should he do it?',
  },
  'shk-3': {
    short: 'You don’t think Karbala shows that God abandoned Husayn. So the cross doesn’t show that God abandoned Jesus.',
    ask: 'Did Karbala mean that God had abandoned Husayn? Then why would the cross mean that about Jesus?',
  },
  'shk-3.0': {
    short: 'The Quran says that some messengers were killed. And the cross wasn’t the end. God raised him, and that’s the victory.',
    ask: 'Doesn’t the Quran say that some messengers were killed? And what if the victory came three days later?',
  },
  'shk-4': {
    short: 'I’m glad that we both wait for him. But he said himself what he’ll come to do: sit on his throne and judge all nations.',
    ask: 'What did Jesus say himself about how he’d come back? Did he say that he’d follow someone else, or sit on his own throne?',
  },
  'shk-4.0': {
    short: 'They’re the ones who heard him, and they suffered for what they said. That report was put in a book more than nine centuries after Jesus.',
    ask: 'Who would know better what Jesus said: people who heard him, or a report written nine hundred years later?',
  },
  'shk-5': {
    short: 'They are alike, and I’m glad. But Jesus said that his death would be a ransom for many, and then he rose. Husayn is buried at Karbala.',
    ask: 'What did each of them say his death was for? And where is each of them now?',
  },
  'shk-5.0': {
    short: 'He did ask, and then he said, “Yet not My will, but Yours be done.” It wasn’t dying he dreaded. It was bearing the sin of the world.',
    ask: 'How does that prayer end? What do you think was in the cup that he dreaded?',
  },
  'shk-6': {
    short: 'Thank you for being so honest. The cost is real. But following Jesus doesn’t mean you stop loving your family. It means trusting him to forgive you.',
    ask: 'Would following Jesus mean that you stop loving your family, or honoring courage?',
  },
  'shk-6.0': {
    short: 'You’re right, I haven’t been asked to pay that. But I think Christ is worth it, and you wouldn’t be alone. My home would be yours.',
    ask: 'You’re right. Would it help to know that you wouldn’t have to go through it alone?',
  },
  // Quran-only Muslims: Who They Are
  'qro-1': {
    short: 'Then let’s test it. The Quran commands prayer again and again. Where does it say how many times a day, or what to say?',
    ask: 'Could you show me in the Quran how many times a day to pray, and what to say?',
  },
  'qro-1.0': {
    short: 'But that’s people handing something on outside the Quran. That’s tradition, the very thing you set aside.',
    ask: 'If you know it because people handed it down, isn’t that tradition?',
  },
  'qro-2': {
    short: 'That word just means a statement or a story. The Quran uses it of the story of Moses, and even of itself. There were no hadith books yet.',
    ask: 'Did you know that the Quran calls itself a hadith? What do you think the word meant back then?',
  },
  'qro-2.0': {
    short: 'Then the Quran would always use the word as a warning. But it uses it for something Muhammad told one of his wives, and finds no fault in it.',
    ask: 'If it’s a warning word, why does the Quran use it for what the Prophet told his own wife?',
  },
  'qro-3': {
    short: 'We agree more than you’d think. But the same people handed down the Quran. If you can’t trust them on one, why trust them on the other?',
    ask: 'If those people couldn’t be trusted with what he said, how do you know that they handed down the Quran correctly?',
  },
  'qro-3.0': {
    short: 'The Quran hints that it was being written. But it doesn’t say who gathered it, or that thousands knew it by heart. You know that from the reports.',
    ask: 'Where did you learn that thousands memorized it? Who does the Quran say gathered it into a book?',
  },
  'qro-4': {
    short: 'It depends on what you choose to count. He had to take out two verses to make it work. And it led him to say he was a messenger too.',
    ask: 'If he had to remove two verses to make the count work, what does that prove?',
  },
  'qro-4.0': {
    short: 'But you know that only from a hadith. And if false verses got in for thirteen centuries, then God didn’t guard the book.',
    ask: 'Then how did God guard it, if everyone recited two false verses for thirteen hundred years?',
  },
  'qro-5': {
    short: 'I respect that. But the New Testament isn’t a later layer. It’s from the people who knew Jesus. And the Quran says to believe what he was given.',
    ask: 'If you want what Jesus taught before anyone added to it, who would you ask? Wouldn’t it be the people who knew him?',
  },
  'qro-5.0': {
    short: 'That verse speaks to Christians in Muhammad’s day. They could only judge by the Gospel they had, and it’s the one we have now.',
    ask: 'Which Gospel did Christians have in Muhammad’s day? Isn’t that the one the verse sends them to?',
  },
  'qro-6': {
    short: 'Fair, I won’t hold you to those. But the Quran alone still lets a husband strike his wife in the end, and still says to fight Christians and Jews until they pay.',
    ask: 'What do you do with Quran 4:34 and 9:29? Those aren’t from the hadith.',
  },
  'qro-6.0': {
    short: 'Where does the Quran say so? That story comes from the biographies, which you’ve set aside. The verse’s own reason is what they believe.',
    ask: 'Does the verse itself mention an attack? Where did you learn about it, if not from the books you’ve set aside?',
  },
  // Can the Quran Stand Alone?
  'qra-1': {
    short: 'The Quran calls him a judge and an example. A judge makes rulings, and an example is a life. That’s more than reciting a book.',
    ask: 'If the Messenger is only the Book, why does it say to obey Allah and obey the messenger, as two commands?',
  },
  'qra-1.0': {
    short: 'Then the first Muslims had a guide and you have less. And Quran 33:21 says that he’s an example for anyone who seeks Allah.',
    ask: 'Does Quran 33:21 say that he’s an example only for the people around him, or for anyone who seeks Allah?',
  },
  'qra-2': {
    short: 'That’s a good answer. But it means that you rely on people, outside the Quran, for your most important duty.',
    ask: 'If you trust them on how he prayed, why not on what he said about prayer?',
  },
  'qra-2.0': {
    short: 'True, I don’t doubt that they prayed. But Sunnis and Shia inherited different prayers. The Quran doesn’t say which is right.',
    ask: 'Then why do Sunnis and Shia pray differently? How would you find out from the Quran who’s right?',
  },
  'qra-3': {
    short: 'The Quran hints at writing, but it doesn’t say who gathered it or how. You know that from reports. And the same reports say that one passage was found with only one man.',
    ask: 'Where does the Quran say how it was collected? If you know it from reports, haven’t you set those aside?',
  },
  'qra-3.0': {
    short: 'You can, but then you can’t say how the book came to you. Somebody fixed the text. If it wasn’t Uthman, who was it?',
    ask: 'If those stories are false, what’s the true story of how the Quran became one book? How do you know?',
  },
  'qra-4': {
    short: 'For some passages, yes. But some you can’t follow at all without the background, like the one about two of his wives.',
    ask: 'What did the Prophet forbid himself in surah 66, and why must two wives repent? Can you tell from the Quran alone?',
  },
  'qra-4.0': {
    short: 'You can take that much from it. But a lot is left over. What was Muhammad hiding, and why was he afraid of people? It doesn’t say.',
    ask: 'In Quran 33:37, what was he hiding, and why did he fear the people? Does the Quran tell you?',
  },
  'qra-5': {
    short: 'I see why you say that. But the Reformers kept the history. And the Bible tells its own story. Without tradition, the Quran’s story is gone.',
    ask: 'With only the Quran, how much could you tell me about Muhammad’s life? And with only the Gospels, how much could I tell you about Jesus?',
  },
  'qra-5.0': {
    short: 'Decades, yes, while people who’d seen him were alive. I trust good early testimony for both books. You use it only for the Quran.',
    ask: 'If you accept early testimony about the Quran, why not about the Gospels?',
  },
  'qra-6': {
    short: 'That settles it only if the Quran is God’s word, and that’s what we’re asking. It sends you to the Gospel, and the Gospel says that he died.',
    ask: 'On the Quran’s words alone, what happened that day? Who was on the cross, if anyone, and did he die?',
  },
  'qra-6.0': {
    short: 'The words don’t say what really happened. Quran-only readers have at least three answers. The people who were there had one.',
    ask: 'Where does the verse say what really happened? Why do people who read only the Quran disagree about it?',
  },
  // The Ahmadiyya Movement and Its Founder
  'ahm-1': {
    short: 'But we know that about John because Jesus said so. About his own return he said that everyone would see it, like lightning.',
    ask: 'How do we know that John fulfilled that promise? And how did Jesus say we’d know when he himself came back?',
  },
  'ahm-1.0': {
    short: 'Malachi doesn’t say how Elijah would come. But Jesus did tell us how he’ll come: for everyone to see. And he warned us about quiet arrivals.',
    ask: 'Did Malachi say how Elijah would come? Did Jesus say how he’d come back himself?',
  },
  'ahm-2': {
    short: 'God does relent when people repent. But the warning was about marrying her, and that man married her and kept her all his life.',
    ask: 'What was the warning against? Did her husband ever stop doing it?',
  },
  'ahm-2.0': {
    short: 'Staying silent isn’t repenting. If a hidden change of heart is enough, the prophecy couldn’t fail. And he said that God would bring her to him “in any event.”',
    ask: 'What could have happened that would have counted as the prophecy failing?',
  },
  'ahm-3': {
    short: 'The condition was that he return to the truth. He stayed a Christian until he died. Being afraid isn’t the same as believing.',
    ask: 'Did he ever stop being a Christian? If a religious leader said you’d die within months, wouldn’t you be nervous too?',
  },
  'ahm-3.0': {
    short: 'Jesus told us not to swear oaths, so Atham had a reason. And the oath was a new test, added after the time had run out.',
    ask: 'Was the oath part of the prophecy, or was it added after the time ran out?',
  },
  'ahm-4': {
    short: 'I agree with you about Dowie. But one of two men has to die first. And Ahmad died before Sanaullah, who lived another forty years.',
    ask: 'If dying first shows who the liar was, what about Ahmad and Sanaullah?',
  },
  'ahm-4.0': {
    short: 'Neither man accepted. One counts and the other doesn’t, and it seems to depend on who died. Besides, the notice about Sanaullah was Ahmad’s own prayer.',
    ask: 'If Dowie’s refusal counted as entering, why didn’t Sanaullah’s?',
  },
  'ahm-5': {
    short: 'What’s done to your people is wicked. But many groups have suffered for beliefs that contradict each other. A prophet’s words have to be true.',
    ask: 'Many groups have suffered for opposite beliefs. Can suffering show which of them is right?',
  },
  'ahm-5.0': {
    short: 'I’m glad of all he wrote against killing in God’s name. But he taught that Jesus didn’t die on the cross or rise. That isn’t what the apostles preached.',
    ask: 'Can you keep the spirit of Christ and leave out his cross and resurrection? What did the apostles preach?',
  },
  'ahm-6': {
    short: 'I won’t tell you that you’re not a Muslim. But even his own followers split over whether he claimed to be a prophet. And did his words come true?',
    ask: 'What did he claim to be? Why couldn’t his closest followers agree on it?',
  },
  'ahm-6.0': {
    short: 'He hasn’t, and I don’t object that Ahmad came late. But a prophet has to be tested, and his message goes against the gospel once given.',
    ask: 'How would you test a new prophet? What if he contradicts the message already given?',
  },
  // Did Jesus Die in Kashmir?
  'ahj-1': {
    short: 'Jesus says what’s the same: three days and three nights. And he said plainly, several times, that he’d be killed and then raised.',
    ask: 'What does Jesus say is alike: being alive, or the three days? And what did he say plainly would happen to him?',
  },
  'ahj-1.0': {
    short: 'The sign is that he came back. Even Jonah said that he had cried from “the belly of Sheol,” the place of the dead.',
    ask: 'Where does Jonah say that he was calling from? What kind of place is Sheol?',
  },
  'ahj-2': {
    short: 'Pilate was surprised, so he had it checked. The soldiers saw that he was dead, and one put a spear in his side.',
    ask: 'What did Pilate do when he was surprised? Why didn’t the soldiers break his legs?',
  },
  'ahj-2.0': {
    short: 'No source has a plan like that. Pilate gave in to the crowd, and the men who wanted Jesus dead had the tomb guarded.',
    ask: 'Who says there was a plan? And why would guards risk their own lives for a prisoner?',
  },
  'ahj-3': {
    short: 'His body was real, I agree. But he came into a locked room, and walked for miles on feet that had been nailed two days before.',
    ask: 'How would a badly wounded man walk seven miles and come into a locked room?',
  },
  'ahj-3.0': {
    short: 'Then why were his friends telling the rulers, within weeks, that he was alive? You don’t do that when you’re hiding someone.',
    ask: 'If you were hiding a friend from the police, would you go and tell them that he’s alive?',
  },
  'ahj-4': {
    short: 'He used the same words for the people of Galilee. They were lost because they’d strayed from God, not because they lived far away.',
    ask: 'Whom does Jesus call the lost sheep when he sends out the Twelve? Were they far away?',
  },
  'ahj-4.0': {
    short: 'Scholars today don’t think that’s been shown. But even if it were true, it wouldn’t show that Jesus went there. Who says he did?',
    ask: 'Even if that’s true, who says that Jesus went there? How early is that witness?',
  },
  'ahj-5': {
    short: 'That story has been traced. It’s the life of the Buddha, retold in Arabic, and the name is his title with one dot changed.',
    ask: 'Do you know where the name Yuz Asaf comes from? Did you know that his story matches the Buddha’s?',
  },
  'ahj-5.0': {
    short: 'Then the name is the Buddha’s, and so is the story: the palace, the hermit, the disciple. It has no Mary, no Galilee and no cross.',
    ask: 'What in that story sounds like Jesus? Is there a Mary, a Galilee or a cross in it?',
  },
  'ahj-6': {
    short: 'On the word for dying you have a real point, and we agree that he died. But the Quran never says plainly that he survived a cross, and it never names Kashmir.',
    ask: 'We agree that he died. But where does the Quran say plainly that he survived a cross and traveled to Kashmir?',
  },
  'ahj-6.0': {
    short: 'Even then, it doesn’t say what came next: no rescue, no journey. And for twelve centuries Muslims read it without finding a swoon in it.',
    ask: 'If that’s what the verse means, why did Muslims read it for twelve centuries without seeing it?',
  },
  // The Nation of Islam: History and Beliefs
  'noi-1': {
    short: 'That isn’t for me to say. I only notice that the Quran says nothing is like God, and the Nation says that he came as Master Fard.',
    ask: 'How do you put those together: “There is nothing like Him,” and God coming as Master Fard?',
  },
  'noi-1.0': {
    short: 'But the Quran says that the religion was already complete in Muhammad’s day. If that’s right, there’s no room for a new Islam.',
    ask: 'If the Quran says that the religion was completed in Muhammad’s day, how can there be a new one?',
  },
  'noi-2': {
    short: 'I believe you, and I honor it. But that shows that discipline works. It can’t show that a man in Detroit was God.',
    ask: 'I honor that. Did Malcolm X lose that discipline when he stopped believing that Fard was God?',
  },
  'noi-2.0': {
    short: 'I understand that. But something can help and still be false. In 1975 the Messenger’s own son gave up the teaching that Fard was God.',
    ask: 'What happens to people who built their lives on Fard being God when the leader’s own son says it isn’t true?',
  },
  'noi-3': {
    short: 'He never denied what he owed. But the reasons he gave were about truth: what he heard about Elijah Muhammad, and what he saw in Mecca.',
    ask: 'What did Malcolm say his reasons were? Was what he found in Mecca true?',
  },
  'noi-3.0': {
    short: 'But the Bible doesn’t excuse David. A prophet confronted him, and he said, “I have sinned.” And my faith rests on Jesus, not David.',
    ask: 'What did David do when he was confronted? Did the Messenger do the same?',
  },
  'noi-4': {
    short: 'You shouldn’t trust them, and I haven’t. I’m going by the Nation’s own books. If I’ve got something wrong, show me there.',
    ask: 'What if we leave the FBI out and just read what Elijah Muhammad wrote? Have I got any of it wrong?',
  },
  'noi-4.0': {
    short: 'I’d be glad to hear it from you. But he wrote that “there is not any life beyond the grave.” That’s pretty plain. How do you understand it?',
    ask: 'How do you understand it when he says that there’s no life beyond the grave?',
  },
  'noi-5': {
    short: 'A lot of that is true, and I don’t use that word for you. But he also wrote that all white people are devils by birth. That’s wrong about anyone.',
    ask: 'What would you call it if someone said that your people were born liars and murderers?',
  },
  'noi-5.0': {
    short: 'That history is real, and I won’t soften it. But it shows what people did, not what they were born as. Evil follows power, not skin.',
    ask: 'Did they do it because of their skin, or because they had the power? Has any people with that kind of power stayed clean?',
  },
  'noi-6': {
    short: 'I’m not laughing. But he gave a birthplace, numbers and an island. Parables don’t come with measurements. So did it happen?',
    ask: 'Did those things really happen, or are they parables? Why would a parable have measurements?',
  },
  'noi-6.0': {
    short: 'Thank you for being straight with me. Then we can check it. Nobody has reported a trace of those people on Patmos, and all people are one family.',
    ask: 'If sixty thousand people lived on that island for six hundred years, what would you expect to find there?',
  },
  // Answering the Nation of Islam
  'noa-1': {
    short: 'Those pictures were wrong. Jesus was a Jew from the Middle East. Africans heard the gospel before much of Europe did.',
    ask: 'Did you know that an African carried Jesus’ cross, and that an Ethiopian official was baptized early in Acts?',
  },
  'noa-1.0': {
    short: 'Fair, for most of West Africa. But Islam came there from outside too. So the question is whether it’s true, not where it came from.',
    ask: 'How did Islam get to West Africa? Should we ask who brought it, or whether it’s true?',
  },
  'noa-2': {
    short: 'What they did was wicked, and I won’t soften it. But one Bible printed for slaves left out the exodus. Judge Christ by Christ.',
    ask: 'Why do you think a Bible printed for slaves left out the exodus? What were they afraid of?',
  },
  'noa-2.0': {
    short: 'It does say that. It also tells masters to stop threatening. And Paul told one master to take his runaway back as a brother.',
    ask: 'What does the same passage tell the masters? What did Paul tell Philemon about his runaway slave?',
  },
  'noa-3': {
    short: 'I won’t argue with that record. But evil isn’t in one people’s blood. It’s in every heart, and it does the most harm where it has the most power.',
    ask: 'If evil is in the white man’s nature, how do you explain the African rulers who sold captives, or the men who shot Malcolm X?',
  },
  'noa-3.0': {
    short: 'Oppression does harm people. But in the Nation’s own story, Yakub was black, and people were killing babies before there were any white people.',
    ask: 'In the Nation’s own story, who killed the babies on Yakub’s island? Was anyone white there yet?',
  },
  'noa-4': {
    short: 'The Bible says that “God is not a man.” And Jesus said that when he comes, everyone will see it. He won’t come quietly to one city.',
    ask: 'What did Jesus say to do if someone tells you that the Christ is here, or over there?',
  },
  'noa-4.0': {
    short: 'Fair question. It comes down to evidence. Jesus was foretold, died in public, and rose, and hundreds saw him. No prophet names Fard.',
    ask: 'What evidence would you want before believing that a man was God? Did Fard conquer death?',
  },
  'noa-5': {
    short: 'Slaveholders did use heaven that way, and it was wicked. But the Bible’s hope is real: Jesus came back with a body, and he ate with his friends.',
    ask: 'They did use heaven that way. But does that make it untrue? What if one man really did come back from the grave?',
  },
  'noa-5.0': {
    short: 'One did. More than five hundred people saw him, and most of them were still alive to be asked when Paul wrote that.',
    ask: 'What would you count as evidence that someone had come back? Would five hundred people who saw him be worth hearing?',
  },
  'noa-6': {
    short: 'A lot of that is good. But knowing who I am can’t undo what I’ve done. Jesus said that whoever sins is a slave to sin, and that he can set us free.',
    ask: 'Knowing yourself can tell you who you are. Can it undo what you’ve done?',
  },
  'noa-6.0': {
    short: 'With people, yes. The Bible says that if you won’t work, you don’t eat. But nobody can earn God’s favor. Grace says you were worth dying for.',
    ask: 'Who gives a person worth? If you have to earn it, can you lose it?',
  },
  // The Druze
  'drz-1': {
    short: 'I’m glad you honor him. Then listen to what he said about himself. He didn’t say that he was one guide among many. He said he’s the way.',
    ask: 'If you honor him, what do you make of what he said about himself, that nobody comes to the Father except through him?',
  },
  'drz-1.0': {
    short: 'The New Testament says that God’s last word is his Son. What does the later teaching add about how a guilty person is forgiven?',
    ask: 'What did the later messengers add about how a guilty person can be forgiven?',
  },
  'drz-2': {
    short: 'I respect that loyalty. But nobody is born a Christian, not even me. Jesus said that everyone has to be born again.',
    ask: 'What if nobody is born a Christian, not even me? Isn’t the real question whether what Jesus said is true?',
  },
  'drz-2.0': {
    short: 'Your leaders closed that call. Jesus never closed his. He says that anyone who’s tired and burdened can come to him.',
    ask: 'Could God have put you where you are so that you’d look for him? Did Jesus ever close his call?',
  },
  'drz-3': {
    short: 'I agree with a lot of that. But they don’t all say the same. Either Jesus rose from the dead or he didn’t.',
    ask: 'Do we live once, or many times? Can both be true?',
  },
  'drz-3.0': {
    short: 'Who decided that? Not Jesus. He believed that God is one, and he still put his own death at the center.',
    ask: 'Who decides what’s the shell? What did Jesus put at the center?',
  },
  'drz-4': {
    short: 'I won’t press you. But I can tell you what I believe, since I have no secrets. And may I ask what you hope for when you die?',
    ask: 'I respect that. May I ask about you, then? What do you expect when you die?',
  },
  'drz-4.0': {
    short: 'I understand hiding from killers. But why keep it from your own sons and daughters? Jesus told his disciples to shout it from the housetops.',
    ask: 'I understand hiding it from enemies. But why from your own sons and daughters?',
  },
  'drz-5': {
    short: 'I won’t mock those stories, and I can’t explain them all. But the Bible says we die once. And another life wouldn’t take away this one’s guilt.',
    ask: 'If you lived again, what would happen to the wrong you did in this life?',
  },
  'drz-5.0': {
    short: 'John was asked, “Are you Elijah?” He said, “I am not.” He had the same task, not the same soul. And Elijah never died.',
    ask: 'What did John say when they asked him if he was Elijah? And if Elijah never died, how could he be reborn?',
  },
  'drz-6': {
    short: 'We believe in one God too. We say that he’s made himself known as Father, Son and Spirit. We didn’t work that out. We learned it from Jesus.',
    ask: 'Did you know that Jesus said “the Lord is One,” and also told us to baptize in one name: Father, Son and Holy Spirit?',
  },
  'drz-6.0': {
    short: 'One God and three gods would be a contradiction. We say one God in three persons. If he’s beyond description, that shouldn’t surprise us.',
    ask: 'You say that God is beyond every description. Should it surprise us, then, if he’s more than we can picture?',
  },
  // The Alawites
  'alw-1': {
    short: 'I believe you about the lies. I won’t tell you what you believe. I’d rather ask. Who is Jesus to you?',
    ask: 'I’d rather hear it from you. What does Ali mean to you? And who do you say Jesus is?',
  },
  'alw-1.0': {
    short: 'I can respect that. But what can he do about your sins? Jesus told a man that his sins were forgiven, and gave his life as a ransom for many.',
    ask: 'What can Ali do for you before God? Did he ever tell someone that their sins were forgiven?',
  },
  'alw-2': {
    short: 'I won’t ask you to break a trust. But Jesus said nothing in secret. When he died, the temple curtain tore open, for everyone.',
    ask: 'I won’t ask you to tell me. But if knowing God were open to everyone, would you want to know him yourself?',
  },
  'alw-2.0': {
    short: 'I might, and I won’t lecture you. But hiding it from killers isn’t the same as keeping it from your own children.',
    ask: 'I might too. But why keep it from your own daughters? If it’s good news, isn’t it for them as well?',
  },
  'alw-3': {
    short: 'They look alike, but we don’t say that God appeared again and again. We say that he came once: he really became a man, lived and died.',
    ask: 'Is appearing as a man the same as becoming one? And how does Ali speak of himself, in what most Muslims have handed down?',
  },
  'alw-3.0': {
    short: 'The apostles heard that too, and said no. Jesus’ body was real, and they touched it. A veil can’t die for me. He could.',
    ask: 'If it was only a veil, who was it that died? Could a veil take away your sins?',
  },
  'alw-4': {
    short: 'I see why that appeals. But how would you know when you were pure? The Bible says we die once, and that Christ can cleanse us from all sin.',
    ask: 'How would you know when you’d become pure? And who takes away the wrong you’ve already done?',
  },
  'alw-4.0': {
    short: 'God knows just what each person was given, and he’ll be fair. If you can’t remember a life, you can’t learn from it. What we need is mercy.',
    ask: 'If you can’t remember your last life, how could you learn from it or be sorry for it?',
  },
  'alw-5': {
    short: 'I’m so sorry. It was murder, and the killers will answer to God for it. Religious leaders and a governor had Jesus killed. He isn’t on the killers’ side.',
    ask: 'I’m so sorry. Would you like to tell me what happened? I’d rather listen than argue.',
  },
  'alw-5.0': {
    short: 'I don’t have an answer that makes it bearable. But God didn’t stay out of it. In Jesus he was betrayed and killed too, and he forgets nobody.',
    ask: 'I can’t answer that in a way that makes it bearable. Does it help at all that God, in Jesus, was betrayed and killed too?',
  },
  'alw-6': {
    short: 'Nothing. I’m thankful for you. But keeping Easter isn’t the same as knowing Jesus. That’s true of many Christians too.',
    ask: 'What does Easter mean to you? If Jesus asked you, “Who do you say I am?” what would you say?',
  },
  'alw-6.0': {
    short: 'It’s more than many give him, but it’s less than he claimed. If what he said wasn’t true, he wouldn’t be a great prophet.',
    ask: 'Would a great prophet say, “Anyone who has seen Me has seen the Father,” if it weren’t true?',
  },
  // The Alevis
  'alv-1': {
    short: 'I’m glad you honor him. But the others pointed to the way. Jesus said that he is the way, and nobody could prove him guilty of sin.',
    ask: 'Which of the others asked his enemies to prove him guilty of sin, or said that he himself is the way?',
  },
  'alv-1.0': {
    short: 'He didn’t talk that way. He said he was from above and we’re from below, and that we have to be born again.',
    ask: 'If he only saw what’s true of everyone, why did he say, “You are from below; I am from above”?',
  },
  'alv-2': {
    short: 'It’s a good rule. But Jesus says that anger and lust count too. When I’m honest, I’m not master of those. Are any of us?',
    ask: 'It’s a good rule. Have you always managed to keep it, even in your thoughts?',
  },
  'alv-2.0': {
    short: 'He is merciful. But you want justice for Sivas, and a God who shrugs at evil wouldn’t give it. At the cross, justice and mercy meet.',
    ask: 'Would you want God to overlook what happened at Sivas? Then how can he be just and still forgive us?',
  },
  'alv-3': {
    short: 'I like that if it means many customs. But religions don’t all say the same. Islam says that Jesus wasn’t crucified. The gospel says that he was.',
    ask: 'Was Jesus crucified or not? Can two paths say opposite things about that and both be right?',
  },
  'alv-3.0': {
    short: 'I see why it sounds that way. But it’s hatred that kills. Jesus said to love your enemies, and he died rather than kill.',
    ask: 'You believe that burning the hotel at Sivas was wrong, and you’re right. Is it intolerant to say so? What did Jesus say to do with enemies?',
  },
  'alv-4': {
    short: 'I share some of that. Jesus was hardest on religious leaders, and some joined with the governor to have him killed. I’m not inviting you to an institution, but to him.',
    ask: 'Have you ever read what Jesus said, for yourself, as an adult? Do you know what he said to religious leaders?',
  },
  'alv-4.0': {
    short: 'It does, and I won’t excuse it. But Jesus said to put the sword away. Those Christians weren’t following him too closely. They weren’t following him at all.',
    ask: 'When Christians did those things, were they doing what Jesus said, or the opposite?',
  },
  'alv-5': {
    short: 'Jesus said nearly the same about holy cities. But when I look inside myself, I find a lot that’s wrong. I need someone to come to me.',
    ask: 'When you look honestly inside yourself, what do you find? Is it only God?',
  },
  'alv-5.0': {
    short: 'If only distance were between us and God, you’d be right. But it’s the wrong we’ve done. Looking inside doesn’t fix that. Someone has to deal with it.',
    ask: 'If you’ve wronged a friend, does looking inside yourself put it right? What has to happen?',
  },
  'alv-6': {
    short: 'I wouldn’t take one tear from that. But Jesus chose to die, for sins that weren’t his, even for his enemies. And he rose.',
    ask: 'What does an innocent man’s death do about the wickedness that killed him? What if one innocent man came back from death?',
  },
  'alv-6.0': {
    short: 'He deserves honor for that. But an example can’t take away my guilt. Jesus said that he gave his life as a ransom for many.',
    ask: 'Can a brave example take away your guilt? What did Jesus say that his own death was for?',
  },
};
