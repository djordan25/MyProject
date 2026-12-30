/**
 * Near misses for the "Build the argument" game: for each step of a lesson's numbered argument, three statements
 * that look like the step but fail as it, each with the reason. They are deliberately wrong, and say nothing
 * about history or texts that the lessons do not: each is the lesson's own step, overstated, reversed or cut loose.
 */
export interface Trap {
  text: string;
  why: string;
}

export interface ArgumentTraps {
  topicId: string;
  /** Heading of the lesson section the argument belongs to. */
  heading: string;
  /** One list of near misses per step, in the order of the argument's steps. */
  traps: Trap[][];
}

export const TRAPS: ArgumentTraps[] = [
  {
    topicId: 'existence-of-god',
    heading: 'The Kalam Cosmological Argument',
    traps: [
      [
        { text: 'Everything that exists has a cause.', why: 'That invites the question, “Then who caused God?” The step is only about things that begin to exist.' },
        { text: 'Whatever has a cause began to exist.', why: 'This is the step turned around. Joined to “the universe began to exist,” it tells us nothing about a cause.' },
        { text: 'Most things that begin to exist have a cause.', why: '“Most” leaves room for the universe to be the exception, so the conclusion no longer follows.' },
      ],
      [
        { text: 'The universe has always existed.', why: 'This is the opposite of the step. A universe with no beginning would not fall under the first premise.' },
        { text: 'Everything inside the universe began to exist.', why: 'The step has to be about the universe itself. Stars and planets beginning says nothing about the whole.' },
        { text: 'The universe may have begun to exist.', why: 'From “may have begun” only “may have a cause” follows. The lesson says the evidence points to a beginning.' },
      ],
      [
        { text: 'Therefore, the God of the Bible created the universe.', why: 'This goes further than the premises: they reach a cause of the universe, not yet the God of the Bible.' },
        { text: 'Therefore, everything has a cause.', why: 'The premises are about what begins to exist. This widens them to everything, and invites “Who caused God?”' },
        { text: 'Therefore, the universe caused itself.', why: 'The premises give the universe a cause; they do not say what it is. And nothing can make itself.' },
      ],
    ],
  },
  {
    topicId: 'existence-of-god',
    heading: 'The Fine-Tuning Argument',
    traps: [
      [
        { text: 'The fine-tuning of the universe is due to evolution, chance, or design.', why: 'Evolution is not one of the three explanations the argument weighs. The one to list is physical necessity.' },
        { text: 'The fine-tuning of the universe is due to either chance or design.', why: 'This leaves out physical necessity, an option the lesson takes seriously. The next step would then rule out something never listed.' },
        { text: 'The fine-tuning of the universe is plainly due to design, whatever other explanations are offered.', why: 'That assumes the conclusion. The argument must first list the rival explanations and then weigh them.' },
      ],
      [
        { text: 'It is not due to physical necessity.', why: 'That leaves chance standing, so two options remain and design does not yet follow.' },
        { text: 'It is due to either physical necessity or chance.', why: 'This is the opposite of the step. It would leave no room for design at all.' },
        { text: 'It is not due to evolution or to a multiverse.', why: 'These are not the options the first step listed, so necessity and chance are left unanswered.' },
      ],
      [
        { text: 'Therefore, it is due to the God of the Bible.', why: 'This goes further than the premises: they reach a designer, not yet the God who has spoken in Scripture.' },
        { text: 'Therefore, the whole universe was made to be full of life.', why: 'The argument is that the laws permit life at all, not that the universe is crowded with it.' },
        { text: 'Therefore, design is one possible cause.', why: 'Too weak: if necessity and chance are set aside, design is the one explanation left, not one of several.' },
      ],
    ],
  },
  {
    topicId: 'existence-of-god',
    heading: 'The Moral Argument',
    traps: [
      [
        { text: 'If people do not believe in God, they cannot be good or know right from wrong.', why: 'The argument is not about belief or behavior. It is about what makes anything objectively right or wrong.' },
        { text: 'If God exists, objective moral values and duties exist.', why: 'This is the step turned around. Joined to the second premise, it does not lead to “God exists.”' },
        { text: 'If God does not exist, moral values and duties are harder to agree on.', why: 'Too weak: hard-to-agree-on values could still be objective, so nothing follows about God.' },
      ],
      [
        { text: 'People everywhere feel that some things are wrong.', why: 'Feelings are not enough: evolution might explain why we feel that way. The step needs things to be really wrong.' },
        { text: 'Moral values and duties are what each society decides.', why: 'That makes morality a convention, which is the opposite of objective. The argument then has nothing to explain.' },
        { text: 'Objective moral values and duties are known only to believers.', why: 'The step is about whether such values exist, not who knows them. The lesson grants that unbelievers know right from wrong.' },
      ],
      [
        { text: 'Therefore, atheists cannot be good people.', why: 'The lesson says plainly that this is not the argument. The premises are about what grounds morality, not who is moral.' },
        { text: 'Therefore, the Bible is the word of God.', why: 'This goes further than the premises. They reach God as the ground of goodness, not yet that he has spoken.' },
        { text: 'Therefore, belief in God is useful.', why: 'This lands somewhere else. The premises are about whether God exists, not whether belief is useful.' },
      ],
    ],
  },
  {
    topicId: 'existence-of-god',
    heading: 'Why is there anything at all?',
    traps: [
      [
        { text: 'Everything that exists has an external cause of its existence.', why: 'Then God would need an outside cause too. The step allows for something that exists by its own nature.' },
        { text: 'Everything that begins to exist has an explanation of its existence in an external cause.', why: 'That is the Kalam premise. This argument does not depend on a beginning, and holds even without a first moment.' },
        { text: 'Most things that exist have an explanation of their existence, either in their own nature or in an external cause.', why: '“Most” lets the universe be the exception, a brute fact, and the argument stops there.' },
      ],
      [
        { text: 'The universe exists, and exists by its own nature.', why: 'This is the opposite of the step. The lesson says the universe could have been different, or not been at all.' },
        { text: 'The universe exists, and had a first moment.', why: 'That belongs to the Kalam argument. Here the point is that the universe does not have to exist, beginning or not.' },
        { text: 'The universe exists, and each of its states is explained by the state before it.', why: 'Explaining each member of a series by another does not explain why there is a series at all.' },
      ],
      [
        { text: 'Therefore the universe has an external cause, who has spoken to us in Scripture.', why: 'This goes further than the premises. They do not tell us that the Creator has spoken.' },
        { text: 'Therefore the universe has an explanation in an earlier state of space, time and matter.', why: 'An earlier state is still part of the universe. The premises call for a cause outside it.' },
        { text: 'Therefore everything that exists has an external cause, beyond space, time and matter.', why: 'The premises are about the universe. Widened to everything, this would give God an outside cause too.' },
      ],
    ],
  },
  {
    topicId: 'identity-of-jesus',
    heading: 'The trilemma',
    traps: [
      [
        { text: 'Jesus claimed to be a prophet.', why: 'A sane and honest man could be mistaken about that. The argument depends on how great the claim was.' },
        { text: 'Jesus’ followers later claimed that he was divine.', why: 'That is the “legend” option. The argument needs the claim to be his own, as the earliest sources show.' },
        { text: 'Jesus was a great moral teacher.', why: 'That is the view the argument is answering, and it gives no claim for the next step to weigh.' },
      ],
      [
        { text: 'Either the claim was a deliberate lie or the truth.', why: 'This leaves out the option that he sincerely believed something false, which the argument has to face.' },
        { text: 'Either the claim was a legend added later, a sincere delusion, or the truth.', why: 'The first step already says Jesus made the claim. The options here are about a claim he made himself.' },
        { text: 'The claim was too great to be anything but the truth.', why: 'That assumes the conclusion. The other possibilities have to be set out before they can be ruled out.' },
      ],
      [
        { text: 'His character and teaching rule out liar.', why: 'That leaves “lunatic” standing, so the conclusion does not yet follow.' },
        { text: 'His followers’ devotion rules out liar or lunatic.', why: 'Devoted followers show what they believed. It is his own sanity, calm and teaching that answer the charge.' },
        { text: 'His character and teaching show that he was a great moral teacher.', why: 'That is the one option the argument closes off, and it rules nothing out.' },
      ],
      [
        { text: 'Therefore, Jesus was a great moral teacher.', why: 'Someone who made these claims cannot simply be a great moral teacher. With liar and lunatic gone, only “Lord” is left.' },
        { text: 'Therefore, Jesus believed he was Lord.', why: 'Too weak: sincere belief fits delusion as well. With that ruled out, the claim is true.' },
        { text: 'Therefore, every word of the Bible is true.', why: 'This goes further than the premises. They are about who Jesus is, not about the whole Bible.' },
      ],
    ],
  },
  {
    topicId: 'disputed-translations',
    heading: 'Why Bibles differ',
    traps: [
      [
        { text: 'A belief that rested on one disputed rendering would be secure as long as our own Bible printed that rendering.', why: 'An argument that leans on a doubtful rendering is only as strong as the rendering, whichever Bible prints it.' },
        { text: 'A belief that was supported by any disputed rendering would be only as secure as that rendering.', why: 'Too broad: the risk is in resting on one such verse. A belief taught in many undisputed passages is not at risk.' },
        { text: 'A rendering that is disputed is most likely a wrong rendering.', why: 'The lesson says to weigh each disputed verse on its merits. And this says nothing about what a belief should rest on.' },
      ],
      [
        { text: 'That Jesus is God is taught in one passage whose translation is not in dispute: Thomas’s words to him: “My Lord and my God!” (John 20:28).', why: 'The lesson says never to rest a doctrine on one verse. The step needs many undisputed passages.' },
        { text: 'That Jesus is God is taught mainly in passages whose translation is in dispute, but our Bible renders them correctly.', why: 'Then the belief would be only as secure as those renderings, which is what the first step warns against.' },
        { text: 'That no verse about Jesus is really in dispute among translators is shown by Thomas’s words to him: “My Lord and my God!” (John 20:28).', why: 'The lesson grants that the disagreements are real. The point is that the belief does not depend on them.' },
      ],
      [
        { text: 'So each disputed verse must be defended in the wording of our own Bible, even where scholars doubt it, or the belief itself will be at risk.', why: 'This is the opposite of what follows. The belief rests on undisputed passages, so no single verse carries it.' },
        { text: 'So each disputed verse should be given up as mistranslated, since the belief does not need any of them.', why: 'Granting a verse for the sake of argument is not admitting it is wrong. Each is still weighed on its merits.' },
        { text: 'So each disputed verse can be weighed on its merits, and the belief will stand or fall with the result.', why: 'The premises say the belief rests on undisputed passages, so it does not stand or fall with a disputed one.' },
      ],
    ],
  },
  {
    topicId: 'ancient-writers',
    heading: 'What outside sources can and cannot do',
    traps: [
      [
        { text: 'Christian writers had no reason to invent facts that helped Christians.', why: 'The step is about writers outside the church. It is their hostility or indifference that makes their agreement worth more.' },
        { text: 'Hostile or indifferent writers are reliable in everything they say about Christians.', why: 'Having no motive to invent helpful facts is not the same as being right about everything.' },
        { text: 'Hostile or indifferent writers had no reason to mention Christians at all.', why: 'This would explain silence. It gives no reason to trust what they do say, which is what the argument needs.' },
      ],
      [
        { text: 'Writers outside the church, within about a century, confirm that Jesus rose from the dead and is the Son of God.', why: 'The lesson says to keep the claim modest: they confirm the frame of the story, not the resurrection.' },
        { text: 'Christian writers within about a century, beginning with Paul, confirm that Jesus was executed under Pilate and was soon worshiped.', why: 'The conclusion is about testimony from outside the church. Christian writers cannot supply that.' },
        { text: 'Writers outside the church, within about a century, confirm that there were Christians in the empire.', why: 'Too weak: nobody denies that Christians existed. The step needs what they say about Jesus’ execution and worship.' },
      ],
      [
        { text: 'So the whole of the Gospel story is proved by writers who were not Christians.', why: 'This goes further than the premises. Outside writers confirm the outline, not the whole story.' },
        { text: 'So the outline of the Gospel story does not rest on Christian testimony at all.', why: 'Too strong: almost everything we know about Jesus comes from the New Testament. Outside writers add to it.' },
        { text: 'So wherever outside writers and the Gospels seem to differ, the outside writers are mistaken.', why: 'That does not follow from agreement on the outline. The lesson treats those places as real difficulties.' },
      ],
    ],
  },
  {
    topicId: 'archaeology-and-the-bible',
    heading: 'What archaeology can and cannot do',
    traps: [
      [
        { text: 'Writers who set their stories in real places must be telling true stories.', why: 'A story can be set in a real city and still be fiction. Accurate background earns a hearing, not proof.' },
        { text: 'Writers who get any of the background wrong must have invented their stories.', why: 'This is the step turned around. It would count the Bible’s open questions against it and proves nothing for it.' },
        { text: 'Writers who invent stories far from the events may or may not get the background right.', why: 'Too weak: if inventors might get it right, a confirmed background would tell us nothing about the writers.' },
      ],
      [
        { text: 'From the earliest periods onward, wherever the Bible’s rulers, places and customs are tested against inscriptions and excavations, they are confirmed every time. No open questions remain.', why: 'The lesson says archaeology has also raised hard questions, mostly about the earliest periods.' },
        { text: 'From the time of Israel’s kings onward, where the Bible’s miracles and messages from God can be tested against inscriptions and excavations, they are confirmed again and again. The open questions lie mostly in its earliest periods.', why: 'Archaeology cannot prove that God spoke or that a miracle happened. It tests the background: people, places and customs.' },
        { text: 'From the time of Israel’s kings onward, the Bible’s rulers, places and customs have seldom been contradicted by inscriptions and excavations, since so little has been dug. The open questions lie mostly in its earliest periods.', why: 'Not being contradicted for lack of digging is not being confirmed. The argument needs the tests to have been passed.' },
      ],
      [
        { text: 'So archaeology has proved that the Bible is true in all it says.', why: 'The lesson warns against “archaeology proves the Bible.” It confirms much and leaves most things untouched.' },
        { text: 'So the writers must also be right about the miracles they describe.', why: 'This goes further than the premises. A writer correct where tested has earned a hearing elsewhere, not proof.' },
        { text: 'So the hard questions that remain about the earliest periods can safely be set aside.', why: 'That does not follow, and the lesson says an honest apologist knows those questions and grants what is true in them.' },
      ],
    ],
  },
  {
    topicId: 'resurrection',
    heading: 'The minimal facts',
    traps: [
      [
        { text: 'Jesus died and rose again.', why: 'The resurrection is what the facts point to. It cannot be listed among the facts that skeptics already accept.' },
        { text: 'Jesus was crucified, but may not have died.', why: 'That is the swoon theory. Without a real death there is nothing for a resurrection to explain.' },
        { text: 'Jesus died on the cross for our sins.', why: 'That is what his death means, which Christians believe. The list holds only facts that skeptical scholars also accept.' },
      ],
      [
        { text: 'His disciples proved that he rose and appeared to them.', why: 'What scholars grant is that they sincerely believed it. Whether the belief was true is what the argument goes on to weigh.' },
        { text: 'His disciples said he rose and appeared to them, whether or not they believed it.', why: 'Their sincerity is the point. People do not suffer and die for what they know is a lie.' },
        { text: 'Later Christians sincerely believed that he rose and appeared to the disciples.', why: 'The fact concerns those who were in a position to know. Belief received from others carries less weight.' },
      ],
      [
        { text: 'Paul, a follower of Jesus, grew stronger in his faith.', why: 'The force of the fact is that Paul was an enemy. A believer’s growing faith needs no special explanation.' },
        { text: 'Paul, a persecutor of the church, proved by his conversion that Jesus rose.', why: 'One fact does not prove the case by itself. The argument is that the resurrection best explains all the facts together.' },
        { text: 'Paul, a persecutor of the church, gradually softened toward Christians.', why: 'Too weak: he was suddenly converted, from hunting Christians to planting churches. That is what needs explaining.' },
      ],
      [
        { text: 'James, Jesus’ skeptical brother, was converted (granted by every scholar without exception).', why: 'The lesson is careful here: most scholars who discuss it grant it, and fewer discuss it.' },
        { text: 'James, Jesus’ devoted brother, went on believing (granted by most scholars who discuss it, though fewer do).', why: 'The force of the fact is that James had not believed in his brother. A change is what needs explaining.' },
        { text: 'James, Jesus’ skeptical brother, may have been converted (a guess that few scholars would discuss).', why: 'Too weak: a guess cannot serve as a well-evidenced fact. The lesson says most scholars who discuss it grant it.' },
      ],
      [
        { text: 'The tomb was empty (the surest of the minimal facts: virtually all the publications Habermas surveyed accept it).', why: 'The lesson says the opposite: it is not strictly a minimal fact, and about three quarters accept it.' },
        { text: 'The tomb was empty, which is enough to prove that he rose (about three quarters of the publications Habermas surveyed accept it).', why: 'An empty tomb needs explaining and was at first blamed on theft. No single fact proves the case alone.' },
        { text: 'The tomb was said to be empty by the disciples alone (not strictly one of the minimal facts: about three quarters of the publications Habermas surveyed accept it).', why: 'The earliest reply on record, that the disciples stole the body, explains an empty tomb and does not deny one.' },
      ],
    ],
  },
  {
    topicId: 'islam-dilemma',
    heading: 'The dilemma',
    traps: [
      [
        { text: 'The Quran affirms that the Torah and Gospel as first given to Moses and Jesus were God’s inspired and authoritative word.', why: 'That leaves room for a lost original. The step must be about the books Jews and Christians held in Muhammad’s day.' },
        { text: 'The Quran affirms that every teaching and custom held by the Jews and Christians of Arabia in Muhammad’s day was God’s inspired and authoritative word.', why: 'Overstated: the Quran affirms their scriptures, not everything they taught. The dilemma is only about the books.' },
        { text: 'The Quran speaks with respect of the Torah and Gospel possessed by Jews and Christians in Muhammad’s day.', why: 'Too weak: respect is not enough. The dilemma needs the Quran to affirm those books as God’s authoritative word.' },
      ],
      [
        { text: 'Those scriptures were preserved in some parts and corrupted in others.', why: 'Many Muslims hold this, so be ready for it. But the Quran never says which parts to trust, so here a book changed in part counts as corrupted.' },
        { text: 'Either those scriptures were preserved, or the Quran is the word of God.', why: 'These are not the two possibilities the next steps examine. They ask: preserved, or corrupted?' },
        { text: 'Either those scriptures were preserved until Muhammad’s day, or they were corrupted after it.', why: 'Both halves could be true together, so it is no real choice. The question is their state in Muhammad’s day.' },
      ],
      [
        { text: 'If preserved, the Quran is false, because it affirms them as God’s word and sends people to judge by them.', why: 'Affirming preserved books would be no fault. On this side the trouble is that the Quran contradicts them.' },
        { text: 'If preserved, the Bible is true, because it was copied centuries before Muhammad and still exists.', why: 'Being well preserved does not make a book true, and the step needed here is about the Quran.' },
        { text: 'If preserved, the Quran is false, because it contradicts them on every point they teach.', why: 'Overstated: the clash the lesson names is on the central points, Jesus’ death, deity and resurrection, not on everything.' },
      ],
      [
        { text: 'If corrupted, the Quran is false, because it contradicts them on Jesus’ death, deity and resurrection.', why: 'Contradicting corrupted books would be no fault. On this side the trouble is that the Quran affirms them.' },
        { text: 'If corrupted, the Bible is false, because the Quran sends people to judge by it.', why: 'Wrong subject: this step must say what follows for the Quran if the books it affirms were corrupted.' },
        { text: 'If corrupted, the Quran is harder to check, because the books that it tells people to consult can no longer be trusted.', why: 'Too weak: the Quran affirms those books, so their corruption would make it mistaken, not merely hard to check.' },
      ],
      [
        { text: 'Therefore, either way, the Bible is proved to be the word of God.', why: 'This goes further than the premises: they show a problem in the Quran, not yet the truth of the Bible.' },
        { text: 'Therefore, if those scriptures were preserved, the Quran is not the word of God.', why: 'Only half the dilemma: the premises cover the corrupted side too, so the conclusion holds either way.' },
        { text: 'Therefore, either way, the Torah and Gospel must have been corrupted.', why: 'The premises leave open which side is true. What follows on both sides is a conclusion about the Quran.' },
      ],
    ],
  },
  {
    topicId: 'islam-muhammad-tested',
    heading: 'Biblical tests for a prophet',
    traps: [
      [
        { text: 'Any message that agrees with God’s earlier revelation comes from a true prophet.', why: 'This is the step turned around. Agreement is required of a prophet; it does not by itself make one.' },
        { text: 'A true prophet performs signs that confirm God’s earlier revelation.', why: 'Deuteronomy 13 says a prophet may perform signs and still be false. The test is his message.' },
        { text: 'A true prophet’s message adds nothing to God’s earlier revelation.', why: 'Overstated: agreeing with the earlier revelation is not the same as adding nothing to it.' },
      ],
      [
        { text: 'Muhammad’s message differs from the earlier revelation on matters that are not central to it.', why: 'Too weak: the argument needs a denial of what is central, the Father and the Son and Christ’s death.' },
        { text: 'Muhammad’s message denies everything that the earlier revelation teaches.', why: 'Overstated: the lesson points to the central denials only. The Quran itself says the Torah and Gospel came from God.' },
        { text: 'Muhammad’s message denies the Father and the Son and the death of Christ, which Christians everywhere hold dear and do not want to give up.', why: 'What Christians hold dear proves nothing. The step must say these things are central to God’s earlier revelation.' },
      ],
      [
        { text: 'Therefore, nothing in Muhammad’s message is true.', why: 'This goes further than the premises: they show the message is not from God, not that every statement in it is false.' },
        { text: 'Therefore, the earlier revelation is proved to be from God.', why: 'The premises take the earlier revelation as the standard; they do not prove it. The conclusion is about Muhammad’s message.' },
        { text: 'Therefore, Muhammad’s message should be tested before it is accepted.', why: 'That is where the lesson starts (1 John 4:1). The premises have already applied the test, so more follows.' },
      ],
    ],
  },
  {
    topicId: 'islam-hadith-reliability',
    heading: 'The hadith dilemma',
    traps: [
      [
        { text: 'Everything a Muslim believes, including the text of the Quran itself, is taken from the Sahih hadith.', why: 'Overstated: the lesson says practice and the Quran’s history depend on the hadith, not the Quran’s text itself.' },
        { text: 'The Sahih hadith depend on Islamic practice and the history of the Quran.', why: 'This is back to front. The dilemma needs Islam to depend on the hadith, not the hadith on Islam.' },
        { text: 'The Sahih hadith were compiled about two centuries after Muhammad.', why: 'The lesson says so, but the dilemma needs the dependence: without it, losing the hadith would cost Islam nothing.' },
      ],
      [
        { text: 'If the Sahih hadith are reliable, Islam’s claim to a perfectly preserved revelation is confirmed.', why: 'The opposite of what this side shows: if reliable, their reports of lost verses and burned variants must be accepted.' },
        { text: 'If the Sahih hadith are reliable, the Quran is shown to be false in everything it says.', why: 'Far too much: the reports count against perfect preservation, not against everything in the Quran.' },
        { text: 'If the Sahih hadith are unreliable, they report lost verses, burned variants, and serious problems in Muhammad’s life.', why: 'If they are unreliable their reports carry no weight. This side of the dilemma needs them to be reliable.' },
      ],
      [
        { text: 'If they are unreliable, their reports of lost verses and burned variants can still be used against Islam.', why: 'The lesson warns against this: you cannot call the hadith unreliable and then quote them as proof.' },
        { text: 'If they are unreliable, Islam still keeps its knowledge of Muhammad, its law and the Quran’s history.', why: 'The first step said these depend on the hadith, so they cannot survive the loss of the hadith.' },
        { text: 'If they are unreliable, nothing at all can be known about Muhammad or the Quran.', why: 'Overstated: the lesson says Islam loses “nearly everything” it knows of Muhammad, not that nothing can be known.' },
      ],
      [
        { text: 'Either way, the Sahih hadith are shown to be unreliable.', why: 'The premises leave open whether the hadith are reliable. The conclusion is what follows on both sides.' },
        { text: 'Either way, the Quran is shown to have been corrupted beyond recovery.', why: 'This goes further than the premises: they undermine the claim of perfect, verified preservation, and no more.' },
        { text: 'Either way, the Bible is shown to have been better preserved and better verified than the Quran.', why: 'The premises say nothing about the Bible, so no conclusion about it can follow from them.' },
      ],
    ],
  },
  {
    topicId: 'islam-outside-writers',
    heading: 'What outside sources can and cannot do',
    traps: [
      [
        { text: 'Nothing at all about Muhammad’s life was recorded by Muslims until more than a century after his death.', why: 'Overstated: the lesson grants a firm early outline and the Constitution of Medina. It is the detailed account that is late.' },
        { text: 'The accounts of Muhammad written outside Islam were set down more than a century after his death.', why: 'Wrong subject: the outside writers are the early ones. It is the detailed Muslim account that is late.' },
        { text: 'The detailed Muslim account of Muhammad’s life is much fuller than anything written outside Islam.', why: 'The argument turns on dates, not fullness. The lesson says a later account is not right just because it is fuller.' },
      ],
      [
        { text: 'Writers outside Islam who knew him in person were describing him and his movement during his lifetime.', why: 'Overstated: the lesson says they wrote at a distance after his death, and no account by anyone who knew him survives.' },
        { text: 'Writers outside Islam were describing him and his movement fairly and with good information.', why: 'The lesson says most were hostile and some badly informed. Their value lies in their date.' },
        { text: 'Writers outside Islam were describing him and his movement at about the time the Muslim account was written.', why: 'Then they would not be earlier witnesses. The argument needs them to have written within ten to thirty years.' },
      ],
      [
        { text: 'So the traditional account should be set aside as worthless, and the earlier witnesses believed wherever the two differ.', why: 'This goes too far: the lesson does not trust the outsiders over Muslim sources as a rule. It asks for testing.' },
        { text: 'So Muhammad probably never lived, and the traditional account was made up afterward.', why: 'The lesson says not to use this claim. The outside writers show the opposite: they name him.' },
        { text: 'So these earlier witnesses should be tested against the traditional account, which can be taken on its own word.', why: 'This is reversed. The earlier date is what gives the outside witnesses their use as a check.' },
      ],
    ],
  },
  {
    topicId: 'sunni-overview',
    heading: 'The example that binds',
    traps: [
      [
        { text: 'Christians hold that Muhammad’s example, as recorded in the sound hadith, ought to bind every Muslim.', why: 'What Christians think binds no one. The argument works only from what Sunni Islam itself holds.' },
        { text: 'Many Sunnis today are troubled by some parts of Muhammad’s example as it is recorded in the sound hadith.', why: 'The lesson grants this, but the argument needs what Sunni doctrine holds: that the example is binding.' },
        { text: 'The Quran says there is a good example in the messenger of Allah (Quran 33:21).', why: 'The verse alone does not mention the hadith. The step must say the recorded example is held to be binding.' },
      ],
      [
        { text: 'The hadith Sunnis count most sound record many sayings about kindness to neighbors and guests (Sahih al-Bukhari 6018).', why: 'True, and the lesson grants it gladly, but it gives the conclusion’s “that command” nothing to refer to.' },
        { text: 'Books written by critics of Islam say that he commanded death for those who leave Islam.', why: 'A Sunni is not bound by critics’ books. The step must come from the hadith Sunnis themselves count most sound.' },
        { text: 'The four schools of law differed over what should be done to a woman who leaves Islam.', why: 'This is about the jurists. The argument needs what the sound hadith record Muhammad himself commanding.' },
      ],
      [
        { text: 'Therefore a Sunni must want those who leave Islam to be put to death today, since these books and this example are binding on every Muslim.', why: 'Too strong. The premises bind a Sunni to the example. How the command applies is still open, and some scholars now limit it to treason in its own day.' },
        { text: 'Therefore a Sunni must either defend that command as God’s will for all time, or give up Islam altogether.', why: 'These are not the only ways open. Some scholars keep the hadith and read it as a rule for treason in its own day.' },
        { text: 'Therefore a Sunni may keep the kind sayings as binding and set that command aside.', why: 'The first step makes the whole recorded example binding, so the premises do not allow picking and choosing.' },
      ],
    ],
  },
  {
    topicId: 'sunni-companions',
    heading: 'The Sunni answers, stated fairly',
    traps: [
      [
        { text: 'Sunni Islam honors the companions as the best generation of Muslims.', why: 'Honor alone is not enough. The step must say the Quran and hadith are accepted on the companions’ word.' },
        { text: 'The Quran says that Allah is pleased with the first emigrants and helpers (Quran 9:100).', why: 'True, but it does not say what Sunni Islam rests on the companions, and the conclusion’s “what rests on it” needs that.' },
        { text: 'Christians accept the New Testament on the word of the apostles, who sometimes argued with one another and were reconciled.', why: 'This is the other half of the lesson’s comparison. The argument needs what Sunni Islam rests on the companions.' },
      ],
      [
        { text: 'Books that Sunnis do not accept record that leading companions fought and killed one another.', why: 'The lesson takes its facts from the books Sunnis trust most. A Sunni need not answer for books he rejects.' },
        { text: 'Its most trusted books record that Muhammad called his own generation the best of people (Sahih al-Bukhari 6429).', why: 'True, but this supports the doctrine. The argument needs the reports that put it in question.' },
        { text: 'Its most trusted books record that the companions, like all people before and after them, were not free from sin or from honest mistakes, as Sunni scholars themselves have always been ready to say.', why: 'Too weak: Sunni scholars already say uprightness is not sinlessness, so this raises no difficulty for the doctrine.' },
      ],
      [
        { text: 'Therefore none of the companions was upright, and what rests on their word is false.', why: 'This goes too far. A sinner can tell the truth; the premises only remove the right to assume uprightness.' },
        { text: 'Therefore the companions were sinners, as all people are, and were not free from error.', why: 'Sunni scholars already grant this. The conclusion concerns whether the uprightness of all can simply be assumed.' },
        { text: 'Therefore the testimony of the apostles to Jesus is shown to be true, and what rests on it needs no other support at all.', why: 'The premises say nothing about the apostles. The lesson’s comparison comes later and does not settle every question.' },
      ],
    ],
  },
  {
    topicId: 'shia-sources',
    heading: 'The dilemma: who handed down the Quran?',
    traps: [
      [
        { text: 'It is a settled fact that most of Muhammad’s leading companions disobeyed his clear appointment of Ali.', why: 'The lesson takes no side on whether Ali was appointed. The step only reports what the Shia account says.' },
        { text: 'On the Sunni account, all of Muhammad’s companions are trustworthy witnesses.', why: 'True, but the dilemma is drawn from the Shia account. This gives no reason to question the companions.' },
        { text: 'On the Shia account, companions such as Salman, Abu Dharr, al-Miqdad and Ammar stood by Ali.', why: 'True, but the dilemma turns on the many who are said to have set the appointment aside, not the few.' },
      ],
      [
        { text: 'The hadith were handed down by those companions, and were gathered into books long after Abu Bakr, Umar and Uthman.', why: 'Wrong subject: the dilemma asks who handed down the Quran, not the hadith.' },
        { text: 'The Quran was altered by those companions when it was collected and standardized under Abu Bakr, Umar and Uthman.', why: 'The lesson does not claim this. The step says only who handed the Quran down; their reliability is the next step’s question.' },
        { text: 'The Shia read the same Arabic text of the Quran as every Sunni does, and mainstream Twelver teaching holds it to be complete.', why: 'True, and worth saying, but it does not say through whose hands the text came, which the next step needs.' },
      ],
      [
        { text: 'If they were reliable, Ali was certainly never appointed. If they were not, what they transmitted is certainly corrupt.', why: 'Too strong on both sides: the lesson speaks of weighty evidence and weakened confidence, not of certainty.' },
        { text: 'If they were reliable, confidence in what they transmitted is weakened. If they were not, their rejection of Ali’s appointment counts strongly against it.', why: 'The two halves are swapped. Reliable men do not weaken confidence, and the rejection of unreliable men proves little.' },
        { text: 'They were reliable, so their rejection of Ali’s appointment counts strongly against it.', why: 'This takes one side as settled. The lesson says it is not an argument for the Sunni side; both possibilities stay open.' },
      ],
      [
        { text: 'Either way the Sunni account of the companions is shown to be the right one.', why: 'The lesson says plainly that this is not an argument for the Sunni side.' },
        { text: 'Either way the Quran in Shia hands is shown to have been altered.', why: 'This goes too far: the premises raise a difficulty about confidence. They do not show that anything was altered.' },
        { text: 'Either way the Shia account of the companions is shown to be mistaken, and Ali was never appointed by Muhammad.', why: 'Only the first side points that way, and even there only as strong evidence, not as proof.' },
      ],
    ],
  },
  {
    topicId: 'quranist-answering',
    heading: 'The Quran came through the same hands',
    traps: [
      [
        { text: 'The Quran and the hadith came down in exactly the same way and are equally well attested.', why: 'Overstated: the lesson grants a real difference between them. The step claims only that the same generations handed both on.' },
        { text: 'The hadith were passed on by word of mouth for two centuries before they were written down.', why: 'A Quran-only Muslim already says this. The argument needs the link: the Quran came through the same hands.' },
        { text: 'The Quran was recited piece by piece over about twenty years.', why: 'True in the lesson, but it says nothing about who handed the Quran on, which the argument turns on.' },
      ],
      [
        { text: 'Sunni Muslims hold that what those generations reported about Muhammad is reliable and binding.', why: 'True, but this argument is put to the Quran-only Muslim, and the next step starts from his rejection of the reports.' },
        { text: 'Christians hold that what those generations reported about Muhammad is too unreliable to use.', why: 'The argument tests the Quran-only view by its own standard. What Christians think of the reports is beside the point.' },
        { text: 'Quran-only Muslims hold that the Quran was written down early and was recited by the whole community.', why: 'The lesson grants this, but the dilemma needs their judgment on the reports about Muhammad, not on the Quran.' },
      ],
      [
        { text: 'If their reports are that unreliable, the wholesale rejection of the rest is unjustified. If they are reliable enough for that, the reports of how the Quran was written, collected and standardized are in doubt as well.', why: 'The two halves are swapped. Unreliable reports justify rejection, and reliable ones put nothing in doubt.' },
        { text: 'If their reports are that unreliable, the Quran itself is certainly corrupt. If they are reliable enough for that, every one of the hadith must be accepted as true.', why: 'Too strong on both sides: the lesson says only “in doubt,” and objects only to rejecting the rest wholesale.' },
        { text: 'Their reports are that unreliable, so the reports of how the Quran was written, collected and standardized are in doubt as well.', why: 'This takes one side as settled. The argument leaves both open, which is why it concludes “either way.”' },
      ],
      [
        { text: 'Either way, the Quran is shown to be just as unreliable as the many reports about Muhammad that were handed down with it.', why: 'This goes too far: the premises show that two positions cannot be held together, not that the Quran is unreliable.' },
        { text: 'Either way, the Quran-only Muslim is bound to accept the hadith as binding.', why: 'The premises do not show that the hadith are binding, only that the witnesses cannot be dismissed wholesale.' },
        { text: 'Either way, the hadith are shown to be as reliable as the Quran.', why: 'The lesson grants a real difference between them. The premises do not make the two equal.' },
      ],
    ],
  },
  {
    topicId: 'canons-compared',
    heading: 'What turns on the disputed books',
    traps: [
      [
        { text: 'The Protestant Bible, with its sixty-six books, is the only true one, and all the other main traditions have added false books of their own at the edge of the Old Testament.', why: 'The lesson says never to call another church’s Bible wrong or its books false. The step only says where the lists differ.' },
        { text: 'Most of the main traditions share some New Testament books and some of the Hebrew Bible, and differ over the rest.', why: 'Too weak: if only some books were shared, the center of the faith might lie in the disputed ones.' },
        { text: 'The Jewish Bible has 24 books and the Protestant Old Testament 39, though the content of the two is the same.', why: 'True, but it is about counting. The step must say what all the traditions share and where they differ.' },
      ],
      [
        { text: 'Everything that Christians teach, in every tradition, is taught in books that every Christian tradition receives.', why: 'Overstated. The lesson grants that Catholic teaching on prayer for the dead appeals to 2 Maccabees.' },
        { text: 'That Jesus is the Christ and the Son of God, and that he died for our sins and rose on the third day, is taught in the books that the Protestant tradition receives.', why: 'Shifted: it must be books every tradition receives, or the dispute over the list could still touch the center.' },
        { text: 'The books at the edge of the Old Testament are, for the most part, Jewish writings from the last centuries before Christ.', why: 'True, but it does not say where the center of the faith is taught, so the conclusion does not follow.' },
      ],
      [
        { text: 'So the disagreement over the list is only about the edge of the Old Testament, and nothing that anyone believes turns on it.', why: 'Goes too far. The lesson says it would be untrue to say that nothing turns on these books.' },
        { text: 'So the Protestant list is the right one, and the longer Bibles of the other traditions are wrong.', why: 'The premises say what is shared, not which list is right. The lesson says never to call another Bible wrong.' },
        { text: 'So Christians do not really disagree about which books belong in the Bible.', why: 'The lists do differ, and the lesson says to admit it plainly. The conclusion is about what turns on the difference.' },
      ],
    ],
  },
  {
    topicId: 'old-testament-apocrypha',
    heading: 'How to use this',
    traps: [
      [
        { text: 'Jesus and the apostles give a full list of the books of Scripture, name by name, and it is the same as the list of the Hebrew Bible that the Jews use today.', why: 'Overstated. They give no list; the lesson says only that they treat the Scriptures as a known body of writings.' },
        { text: 'A council of rabbis at Jamnia fixed the Hebrew canon in about AD 90, and it shut these books out.', why: 'The lesson says to drop this old story. Scholars no longer hold it, and it says nothing of Jesus and the apostles.' },
        { text: 'Jesus argued with the Pharisees and the Sadducees about many things, and the Gospels record those arguments.', why: 'True, but it misses the point: what they are never recorded arguing about is which books were Scripture.' },
      ],
      [
        { text: 'None of these books is in the Hebrew Bible, and the New Testament writers show no knowledge of any of them.', why: 'Overstated. The lesson says the writers knew them: most commentators see the martyrs of 2 Maccabees in Hebrews 11:35.' },
        { text: 'These were Greek books, foreign to the Jews of the land of Israel, and so no New Testament writer used them.', why: 'The lesson calls this too simple: some of these books were read in the land of Israel in their original languages.' },
        { text: 'No New Testament writer quotes one of these books with a formula such as “it is written,” and a book that the New Testament does not quote is not Scripture.', why: 'That test would shut out Esther, Ecclesiastes and the Song of Songs, which the New Testament does not quote either.' },
      ],
      [
        { text: 'In the fourth century the whole church agreed that books such as Wisdom, Sirach, Judith and Tobit are not in the canon.', why: 'Overstated. Augustine and the North African councils took the other view; the early church spoke with two voices.' },
        { text: 'In the fourth century Athanasius gave the same list of Old Testament books that Protestants have today.', why: 'The lesson says his list is not the Protestant one: it includes Baruch and leaves Esther out.' },
        { text: 'Books such as Wisdom, Sirach, Judith and Tobit were not counted as Scripture until Rome added them at the Council of Trent.', why: 'The lesson says not to say this. They had been in the Latin Bible for more than a thousand years.' },
      ],
      [
        { text: 'So it is proved that these books are not Scripture, and Christians have no reason to read them.', why: 'Too strong twice over: the lesson calls the evidence short of proof, and says to read these books.' },
        { text: 'So these books are false from beginning to end, the Catholic and Orthodox churches were wrong to keep them in their Bibles, and Christians today should not be reading them at all.', why: 'The premises do not show the books false. The lesson says they deserve respect and grants the strength of the other case.' },
        { text: 'So nobody can say whether these books are Scripture, and the question is best left alone.', why: 'Too weak. The lesson calls the evidence real, and teaches you to state your own position modestly.' },
      ],
    ],
  },
  {
    topicId: 'other-gospels',
    heading: 'Why four',
    traps: [
      [
        { text: 'All scholars, skeptical ones included, agree that Matthew, Mark, Luke and John were written by eyewitnesses, within a few years of the crucifixion.', why: 'Overstated in every part. The lesson says most scholars, the first century, and within about seventy years.' },
        { text: 'The Council of Nicaea in AD 325 chose Matthew, Mark, Luke and John as the four Gospels of the church.', why: 'The lesson says Nicaea made no ruling about the books, and a council’s choice would not show the four are early.' },
        { text: 'Around AD 180 Irenaeus, in Gaul, argued that there are four Gospels, Matthew, Mark, Luke and John, and no more.', why: 'True, but it shows the four were accepted by then. The argument needs when they were written.' },
      ],
      [
        { text: 'Of the other gospels, not one has any serious defender of a first-century date.', why: 'Overstated. The lesson says Thomas has serious defenders of an early date, and that you should say so.' },
        { text: 'The other gospels, Thomas included, are all forgeries, written by heretics under the false names of apostles.', why: 'The lesson says not to call them forgeries as a class, and the argument is about dates, not names.' },
        { text: 'The other gospels are all in print, and good translations of them are in any bookshop.', why: 'True, and worth saying, but it does not tell us when those books were written.' },
      ],
      [
        { text: 'Winning does make a party right, and being rejected by the churches does make a source weaker.', why: 'The lesson says winning does not make a party right. A source is weighed by its date.' },
        { text: 'Winning does not make a party right, but being later does make a source worthless.', why: 'Overstated. The step says a later source is weaker, not that it can tell us nothing.' },
        { text: 'Winning does not make a party right, and being earlier or later makes no difference to a source.', why: 'Too weak: if date made no difference, the first two steps would lead nowhere.' },
      ],
      [
        { text: 'So the other gospels are worthless forgeries, and no one has any reason to read them.', why: 'The lesson says not to call them forgeries as a class, and encourages people to read them.' },
        { text: 'So everything in the Gospels the churches kept is proved to be true, and nothing in the other gospels, whatever their date, can tell us anything about Jesus.', why: 'The premises are about which sources are earlier. Earlier is stronger evidence; it is not proof of every word.' },
        { text: 'So there were no other gospels in the early church, and early Christians never disagreed with one another.', why: 'The lesson says to grant both. Denying them loses the trust of anyone who has read a little.' },
      ],
    ],
  },
  {
    topicId: 'edges-of-the-canon',
    heading: 'Books that were questioned and then received',
    traps: [
      [
        { text: 'The churches asked whether a book carried the name of an apostle, and received every book that did.', why: 'The lesson says the opposite: the churches did not take a book just because it carried a great name.' },
        { text: 'The bishops asked one another which books they preferred, and in the end a single vote at a council settled the list for the churches everywhere, whatever each had been using before.', why: 'The lesson says no single vote created the New Testament, and nobody had the power to impose a list on everyone.' },
        { text: 'The churches asked whether a book was popular, and whether those who read it loved and respected it.', why: 'The Shepherd was among the most popular books and was still not counted. The tests were origin, teaching and long use.' },
      ],
      [
        { text: 'The Shepherd of Hermas was not counted because it was a forgery of heretics, and it was not worth reading.', why: 'The lesson says the reverse: it was a good book, to be read. Its fault was its date.' },
        { text: 'The Shepherd of Hermas was one of the most popular books in the early church, and writers as early as Irenaeus and Clement of Alexandria quoted it as Scripture.', why: 'True, but it leaves out why the book was not counted: it was written after the apostles’ time.' },
        { text: 'The Shepherd of Hermas was in the New Testament of every church until the bishops voted it out.', why: 'Overstated. Some read it as Scripture, but the reason on record for not counting it is its date, not a vote.' },
      ],
      [
        { text: 'Hebrews and Revelation were never questioned, because every church had received them from the beginning.', why: 'The lesson says to be honest about the edge: both were questioned, each in a different half of the church.' },
        { text: 'Hebrews was questioned, and was received because a copy was found with its author’s name on it.', why: 'Hebrews has never carried its author’s name. Origen said that only God knows who wrote it.' },
        { text: 'Hebrews and Revelation were questioned, and were received because the synods at Hippo and Carthage voted them in.', why: 'The lesson says the synods recorded an agreement that had grown up. They did not create one.' },
      ],
      [
        { text: 'So the New Testament was never in any doubt, and no book now in it was ever questioned.', why: 'The lesson says to grant that the edge was unsettled for centuries. Only the center was firm early.' },
        { text: 'So the canon was arbitrary from the start, because a few books at the edge were received in some places and not in others, and no one can now say why the list ended where it did.', why: 'It does not follow. The premises show tests of date and origin applied in the open, which is not arbitrary.' },
        { text: 'So the books that were honored but not counted are worthless, and Christians should not read them.', why: '“Not Scripture” is a different verdict from “not worth reading.” The lesson says these books are well worth reading.' },
      ],
    ],
  },
  {
    topicId: 'islam-quran-readings',
    heading: 'How to use this',
    traps: [
      [
        { text: 'Many Muslims grow up hearing that the Quran is from God, and Christians do not accept that it is.', why: 'True, but the argument tests one reason given for it: that the text is the same down to the last letter.' },
        { text: 'Many Muslims grow up hearing that there is one Quran, and there is no real substance behind that confidence.', why: 'The lesson says the opposite: the written consonants have been remarkably stable, and you should say so plainly.' },
        { text: 'Many Muslims quote the verse, “We, even We, reveal the Reminder, and lo! We verily are its Guardian” (Quran 15:9), and they are sincere in what they believe about it.', why: 'That is the verse quoted, but the claim under test is the argument built on it: sameness as proof.' },
      ],
      [
        { text: 'Muslim scholars have always taught that the Quran is recited in several authorized readings, which differ only in details of pronunciation.', why: 'Too weak. Pronunciation is most of it, but the readings also differ in some words, and the argument needs that.' },
        { text: 'Critics of Islam have discovered, against the word of every Muslim scholar, that the Quran exists in several versions, which differ in a great many words and in what they teach.', why: 'The lesson offers this as what Muslim scholars themselves teach, and says differences of wording are far fewer than those of pronunciation.' },
        { text: 'The seven ahruf of the hadith are the seven readings, so the Prophet himself named the readings in use today.', why: 'Muslim scholars say firmly that they are not the same: the seven readers had not been born when the Prophet spoke.' },
      ],
      [
        { text: 'Printed Qurans in more than one reading are in use today, and the differences between them change what Muslims believe.', why: 'Overstated. The lesson says none of the differences overturns a Muslim doctrine.' },
        { text: 'Most printed Qurans in use today follow Hafs from ‘Asim, which became by far the most widespread transmission.', why: 'True, but it points to sameness. The step needed is that other readings are printed too, with some different words.' },
        { text: 'The manuscripts of the New Testament are in use today too, and they differ in many places, nearly all of them trivial.', why: 'True, and the lesson concedes it, but it is not a premise about whether the Quran is uniform.' },
      ],
      [
        { text: 'So the Quran is hopelessly corrupt, and Muslims cannot know what it says.', why: 'The lesson says you are not saying this. The readings agree on the overwhelming bulk of the text.' },
        { text: 'So the Quran is not from God, and the Muslim account of the readings is false.', why: 'Goes beyond the premises. They remove one proof, and the lesson says a Christian need not show that account false.' },
        { text: 'So differences of wording undo the Quran, while the many differences of wording in the manuscripts of the New Testament do not matter and need not be mentioned.', why: 'That uses two sets of scales. The lesson asks for one standard for both books.' },
      ],
    ],
  },
  {
    topicId: 'jw-governing-body',
    heading: 'The math behind 1914',
    traps: [
      [
        { text: 'The Governing Body’s authority rests on words that its members receive from God.', why: 'They say the opposite: “neither inspired nor infallible.” What they claim is to have been appointed.' },
        { text: 'The Governing Body has no authority of any kind over what Witnesses believe and do.', why: 'That is not the step, and it is not so. The argument begins from what the authority is said to rest on.' },
        { text: 'The Governing Body’s authority rests on its being chosen by a vote of the members.', why: 'Witnesses do not vote for it. They believe that Christ appointed it in 1919.' },
      ],
      [
        { text: 'That appointment depends on Christ having risen from the dead in the first century.', why: 'True, but it would not lead to 1919. In their account he inspected his people after he became King in 1914.' },
        { text: 'That appointment was announced by an angel to the first president in 1914.', why: 'Nobody claims this. The appointment is worked out from a date and not from a message.' },
        { text: 'That appointment depends on a world war having broken out in 1914.', why: 'The war is offered as a sign. What the appointment needs is that Christ became King that year.' },
      ],
      [
        { text: 'The date 1914 depends on the war that broke out in the summer of that year.', why: 'The date was announced decades before the war. It comes from counting years, beginning in 607 BC.' },
        { text: 'The count to 1914 begins with the Jews’ return from exile in 537 BC.', why: 'The return is used to find 607. The count itself begins when Jerusalem fell.' },
        { text: 'The date 1914 depends on Jerusalem having fallen in AD 70 to the Romans.', why: 'That is a different fall of the city. The count begins with the fall to Babylon.' },
      ],
      [
        { text: 'The Babylonian records are useless, and only the Bible can tell us when the city fell.', why: 'The lesson uses both, and they fit together.' },
        { text: 'The Bible contradicts the records, and historians have shown that it is wrong about the exile.', why: 'The lesson says the opposite: Jeremiah’s own words fit the dates from Babylon.' },
        { text: 'The Babylonian records show that Jerusalem was never destroyed at all.', why: 'The records tell of Jerusalem’s capture. The question is the year.' },
      ],
      [
        { text: 'So everything that the Governing Body has ever taught about the Bible is false.', why: 'Too much. The argument reaches the claim about 1919, not each thing that is taught.' },
        { text: 'So Jehovah’s Witnesses do not love God or take the Bible seriously.', why: 'The argument is about a date and a claim. It says nothing about how sincere anyone is.' },
        { text: 'So Christ has never ruled as King, in 1914 or at any other time.', why: 'He was given “all authority” when he rose. What fails is the date, not his rule.' },
      ],
    ],
  },
  {
    topicId: 'jw-new-world-translation',
    heading: 'Two verses later',
    traps: [
      [
        { text: 'Some of the things that came into existence came into existence through the Word (John 1:3).', why: '“Some” leaves a gap. John says “not even one thing” was made without him.' },
        { text: 'All other things came into existence through the Word, who had come into existence first (John 1:3).', why: 'That puts in the word “other.” John 1:3 does not have it, even in the New World Translation.' },
        { text: 'Everything that came into existence came into existence with the Word beside it (John 1:3).', why: '“Beside” is too weak. John says that all things were made through him.' },
      ],
      [
        { text: 'Nothing can come into existence through someone else.', why: 'This would deny what John has just said. The point is that nothing can bring itself into being.' },
        { text: 'Nothing can come into existence at all.', why: 'Then there would be no world. The step is only about a thing being its own maker.' },
        { text: 'God cannot come into existence through himself.', why: 'True, but the step has to hold for everything, or it does not yet touch the Word.' },
      ],
      [
        { text: 'So the Word came into existence before the others.', why: 'That still puts him among the things that were made, and John leaves nothing there without a maker.' },
        { text: 'So the Word came into existence in some other way.', why: 'John closes that gap: nothing that was made was made without him.' },
        { text: 'So the Word does not exist.', why: 'The step says that he had no beginning, not that he is not there.' },
      ],
      [
        { text: 'Only God and the angels have always been.', why: 'Angels were made. If they had always been, this step would not lead to God alone.' },
        { text: 'Only God is stronger than the angels.', why: 'That is about strength. The argument turns on who had no beginning.' },
        { text: 'Only God knows the future.', why: 'True, but the argument is about having no beginning.' },
      ],
      [
        { text: 'So the Word is the Father, as John 1:1 says.', why: 'John says that the Word was with God. He is not the same person as the Father.' },
        { text: 'So the Word is a second god beside the Father.', why: 'That makes two gods. The Bible allows only one.' },
        { text: 'So the Word is like God in many ways, as John 1:1 says.', why: 'Too weak. One who had no beginning is not only like God.' },
      ],
    ],
  },
  {
    topicId: 'jw-jesus-michael',
    heading: '“To which of the angels?”',
    traps: [
      [
        { text: 'God never spoke to any angel at all (Hebrews 1:5 and 1:13).', why: 'Too much. God speaks to angels in the same chapter. He never spoke to one as he speaks to the Son.' },
        { text: 'God spoke to only one of the angels as he speaks to the Son (Hebrews 1:5 and 1:13).', why: 'This lets Michael in, and it is what the chapter denies. The answer expected is “None.”' },
        { text: 'God never sent any angel as he sent the Son (Hebrews 1:5 and 1:13).', why: 'Angels are sent too. The verses are about what God says to the Son.' },
      ],
      [
        { text: 'Michael is a prince, and one of several (Daniel 10:13).', why: 'True, but the argument needs him to be an angel.' },
        { text: 'Michael is above the angels and is not one of them.', why: 'An archangel is a chief angel, as a head coach is a coach.' },
        { text: 'Michael is an angel, the only one with a name (Jude 9).', why: 'The Bible names Gabriel as well.' },
      ],
      [
        { text: 'So God never spoke to Michael at all.', why: 'Goes beyond the first step. It only says that God never spoke to him as he speaks to the Son.' },
        { text: 'So God spoke to Michael as he speaks to the Son.', why: 'This is the step turned around.' },
        { text: 'So Michael never spoke to God as the Son speaks to him.', why: 'The verses are about what God says, not about what is said to him.' },
      ],
      [
        { text: 'So the Son is greater than Michael.', why: 'He is, but the steps reach further: they are not the same person.' },
        { text: 'So Michael is not an angel.', why: 'The second step says that he is one.' },
        { text: 'So the Son has no angels.', why: 'The angels are his. The question was whether he is one of them.' },
      ],
    ],
  },
  {
    topicId: 'jw-trinity-spirit',
    heading: 'What the Bible says, piece by piece',
    traps: [
      [
        { text: 'The Bible teaches that there is one God who is above all the other gods (Deuteronomy 6:4).', why: 'This lets lesser gods back in. The Bible says that there are no others.' },
        { text: 'The Bible teaches that the Father alone is God (Deuteronomy 6:4).', why: 'The verse says that God is one. It does not say that only the Father is that God.' },
        { text: 'The Bible teaches that God has one name (Deuteronomy 6:4).', why: 'The step is about how many Gods there are, not about names.' },
      ],
      [
        { text: 'It teaches that the Father is God, that the Son is like God and that the Spirit comes from God.', why: 'Too weak. Thomas calls Jesus “my God,” and a lie to the Spirit is a lie to God.' },
        { text: 'It teaches that the Father, the Son and the Holy Spirit are three Gods.', why: 'That breaks the first step.' },
        { text: 'It teaches that the Father, the Son and the Holy Spirit are three parts of God.', why: 'Each of them is God, and not a third of God.' },
      ],
      [
        { text: 'It teaches that the Father, the Son and the Spirit are three names for the same person.', why: 'At his baptism the Son stood in the water while the Father spoke and the Spirit came down.' },
        { text: 'It teaches that the Father, the Son and the Spirit do not have the same nature.', why: 'This gives up the second step. What differs is the person, not the nature.' },
        { text: 'It teaches that the Father, the Son and the Spirit do not agree with one another.', why: 'They always act together. The step is only that one is not the other.' },
      ],
      [
        { text: 'So the one God is one person with three masks.', why: 'The third step rules this out: they are not the same person.' },
        { text: 'So there are three gods who act as one.', why: 'The first step rules this out.' },
        { text: 'So the Trinity is a contradiction.', why: 'One being and three persons is not a contradiction. One being and three beings would be.' },
      ],
    ],
  },
  {
    topicId: 'jw-hope-death',
    heading: '“You must be born again”',
    traps: [
      [
        { text: 'Everyone who has been baptized as a Witness has been born of God (1 John 5:1).', why: 'The verse does not mention baptism. It says, “Everyone who believes that Jesus is the Christ.”' },
        { text: 'Everyone who will rule with Christ in heaven has been born of God (1 John 5:1).', why: 'That is how Witnesses limit it. John’s word is “everyone who believes.”' },
        { text: 'Everyone has been born of God, whatever they believe (1 John 5:1).', why: 'Too wide. John says it of those who believe that Jesus is the Christ.' },
      ],
      [
        { text: 'Witnesses teach that nobody is ever born again.', why: 'They teach that it is for the 144,000 and not for most believers.' },
        { text: 'Millions of Witnesses do not know that the Bible speaks of being born again.', why: 'They know it well. They are taught that it is for somebody else.' },
        { text: 'Millions of Witnesses do not believe that Jesus is the Christ.', why: 'They would say that they do. That is what makes the verse so hopeful for them.' },
      ],
      [
        { text: 'So nobody who is a Witness can ever be born of God, whatever they believe.', why: 'The verse says the opposite. Whoever believes has been born of God.' },
        { text: 'So John was writing only about a small number of people, and not about believers in general.', why: 'He writes “everyone who believes,” and he gives no hint of a second group.' },
        { text: 'So being born again is not important, because Witnesses serve God faithfully without it.', why: 'Jesus says that no one can see the kingdom without it.' },
      ],
    ],
  },
  {
    topicId: 'lds-first-vision',
    heading: 'How the Bible tests a prophet',
    traps: [
      [
        { text: 'So far God has told nobody who he is, and that is why a prophet is needed to tell us.', why: 'This would throw away the Bible. The argument begins from what God has already said.' },
        { text: 'God told Moses who he is, but what he said was forgotten by the time of the apostles.', why: 'The apostles quote Moses again and again. Nothing had been forgotten.' },
        { text: 'God has told us who he is, but only through what each of us feels when we pray.', why: 'The step is about what God said openly, through people whose words we can still read.' },
      ],
      [
        { text: 'A later prophet must be tested by whether a great number of sincere people believe in him.', why: 'Many prophets in many faiths have had sincere followers. Moses gives another test.' },
        { text: 'A later prophet must be tested by whether he can show us a sign or tell of a vision.', why: 'Deuteronomy 13 says that even if the sign comes about, we must not follow him to another god.' },
        { text: 'A later prophet can’t be tested, because he alone knows what God has said to him.', why: 'God told his people to test prophets, and he told them how.' },
      ],
      [
        { text: 'The Bible says that God became God before the mountains were made and the earth was formed.', why: 'Psalm 90 says that he was God already, “from everlasting to everlasting.”' },
        { text: 'The Bible says that God is the greatest of many gods who have lived in many different worlds.', why: 'Isaiah says that there is no other. God says that he knows of none.' },
        { text: 'The Bible doesn’t tell us whether God had a beginning, so that we have to wait and see.', why: 'It does tell us, more than once, and in plain words.' },
      ],
      [
        { text: 'Joseph Smith taught that God is a spirit and that nobody has ever been able to see him.', why: 'He said that he had seen the Father, and later that the Father has a body.' },
        { text: 'Joseph Smith taught that there is no God, and that people have to be their own gods.', why: 'He never taught that. He believed in God and prayed to him.' },
        { text: 'Joseph Smith taught that God has always been God, but that Jesus was once only a man.', why: 'It was of the Father that he said this, in the sermon of April 1844.' },
      ],
      [
        { text: 'So Joseph Smith never prayed in the woods and made up the whole story to become rich.', why: 'The argument says nothing about what he did or why. It is about what he taught.' },
        { text: 'So nothing that Joseph Smith ever said or wrote about any subject could possibly be true.', why: 'Too much. The argument is about one question, though it is the most important one.' },
        { text: 'So Latter-day Saints don’t love God, and it is of no use to talk with them about him.', why: 'It does not follow, and it is unkind. The test is for the prophet and not for your friend.' },
      ],
    ],
  },
  {
    topicId: 'lds-abraham',
    heading: 'How Latter-day Saints answer',
    traps: [
      [
        { text: 'Joseph Smith said that he dreamed the book of Abraham and never told anyone about any papyri.', why: 'He pointed to the papyri, and the book’s heading calls it a translation of them.' },
        { text: 'Joseph Smith said that a scholar from Egypt had read the papyri to him and explained the pictures.', why: 'He never said this. Hardly anyone in America could read Egyptian at that time.' },
        { text: 'Joseph Smith said that he had copied the book of Abraham out of an old Hebrew Bible he had bought.', why: 'He said that it came from the Egyptian papyri that the Saints bought in Ohio.' },
      ],
      [
        { text: 'All of the papyri were burned in the Chicago fire, so none of them can be read today by anyone.', why: 'People thought so for a long time. But some had survived, and the church has had them since 1967.' },
        { text: 'All of the papyri that he had can be read today, and not one piece of them is missing.', why: 'Part of the collection is certainly missing. It is fair to say so.' },
        { text: 'Some of those papyri still exist, but nobody has ever learned to read the language on them.', why: 'Egyptian has been read since the 1820s, and these have been translated and published.' },
      ],
      [
        { text: 'In the third picture he said that certain characters name Pharaoh, and Egyptologists have found that he was right.', why: 'Those who have published a reading of them found the name of the goddess Isis.' },
        { text: 'In the third picture he never said what the characters mean, so there is nothing for anyone to compare.', why: 'He said that Pharaoh’s name “is given in the characters above his head.”' },
        { text: 'In the third picture the writing was never printed, so nobody today can know what was in it.', why: 'It was printed in 1842, with his explanation beside it.' },
      ],
      [
        { text: 'So everything in the book of Abraham was copied by him from another book that he owned.', why: 'The argument doesn’t show where the book came from. It shows only that the papyri don’t say it.' },
        { text: 'So he knew the whole time that the papyri said something else, and he hid it from the Saints.', why: 'The papyri can’t show what he knew. A sincere person can be mistaken.' },
        { text: 'So there is no way of telling whether he could translate, because nothing of his can be checked.', why: 'This is the place where something can best be checked.' },
      ],
      [
        { text: 'That proves that the gold plates never existed and that every one of the witnesses was lying.', why: 'The argument can’t reach that far. It gives a reason for caution, and not a proof.' },
        { text: 'That is a good reason to give up on God, because no one who speaks of him can be trusted.', why: 'It is about one man’s translating. Jesus doesn’t stand or fall with it.' },
        { text: 'That makes no difference, because each of his translations has to be judged by itself alone.', why: 'If a man’s reading fails where we can check it, that does bear on the places where we can’t.' },
      ],
    ],
  },
  {
    topicId: 'lds-god',
    heading: 'What their own scriptures say',
    traps: [
      [
        { text: 'The Bible says that God was the first of the gods, and that other gods were formed after him.', why: 'Isaiah 43:10 rules out both: none before him, and none after him.' },
        { text: 'The Bible says that God has been God since the day on which he made the heavens and the earth.', why: 'That gives him a beginning. The psalm says that he was God before the world was made.' },
        { text: 'The Bible says that no one can know whether there was ever a time before God was God.', why: 'It says so plainly: “from everlasting to everlasting You are God.”' },
      ],
      [
        { text: 'The Book of Mormon and the revelation of 1830 say that God was once a man who lived on an earth.', why: 'That comes from the sermon of 1844. These earlier books say the opposite.' },
        { text: 'The Book of Mormon and the revelation of 1830 say nothing at all about what God is like.', why: 'They say a good deal, and that is why they are so useful with a friend who trusts them.' },
        { text: 'The Book of Mormon says that God never changes, but the revelation of 1830 says that he does.', why: 'Both say the same. The revelation calls him “the same unchangeable God.”' },
      ],
      [
        { text: 'In 1844 Joseph Smith taught that God is a spirit, who has no body and has never been a man.', why: 'That is closer to what his church printed in 1835. The sermon says something else.' },
        { text: 'In 1844 Joseph Smith taught that people can never become like God, whatever they may do.', why: 'He told his hearers that they must learn to be gods themselves.' },
        { text: 'In 1844 Joseph Smith taught that the Book of Mormon had been wrong, and he took it back.', why: 'He never said that. This is why the two are left standing side by side.' },
      ],
      [
        { text: 'If he came to be God, then he can still be called unchangeable, because he has not changed since then.', why: 'The words are “from all eternity.” And becoming God is the greatest change that there could be.' },
        { text: 'If he came to be God, then it makes no difference to us, because he is our God today in any case.', why: 'God himself treats it as important: “Before Me no god was formed.”' },
        { text: 'If he came to be God, then each one of us must have been God from the beginning as well.', why: 'That doesn’t follow, and nobody teaches it. The sermon says that people must learn to be gods.' },
      ],
      [
        { text: 'So every Latter-day Saint believes the sermon and doesn’t care what the Bible has to say.', why: 'Many have never thought about it, and some would say no. That is why you ask.' },
        { text: 'So the Book of Mormon must be the word of God, since it agrees with the Bible on this point.', why: 'A book can be right about one thing without being from God. The argument doesn’t go there.' },
        { text: 'So Latter-day Saints have never believed anything true about God in all of their history.', why: 'Too much. Their own earlier books say true things about him, and that’s the bridge.' },
      ],
    ],
  },
  {
    topicId: 'lds-grace',
    heading: 'What the gospel says',
    traps: [
      [
        { text: 'Wages are owed for work, and a gift is owed to those who have worked harder than all the rest.', why: 'A gift is never owed. If it were, it would be wages.' },
        { text: 'Wages and gifts are the same thing, because both of them come to us from someone else’s hand.', why: 'Paul sets them against each other: one is an obligation, and the other isn’t.' },
        { text: 'Wages are given by people, but a gift can come only from God, and never from anyone else.', why: 'People give gifts too. The point is that a gift isn’t earned.' },
      ],
      [
        { text: 'If I must do something first to deserve grace, then it is worth more to me when I receive it.', why: 'It may feel so. But what I’ve deserved is pay, and no longer a gift.' },
        { text: 'If I must do something first to deserve grace, then God helps me to do it, and it is still a gift.', why: 'Help to earn something is kind. But a thing that’s earned, even with help, is owed.' },
        { text: 'If I do nothing first to deserve grace, then God has no reason to care about how I live.', why: 'He cares very much. The good works come after, as the fruit.' },
      ],
      [
        { text: 'Paul says that we are saved by grace after we have done all that we can do for ourselves.', why: 'Those words are from 2 Nephi. Paul says, “not by works, so that no one can boast.”' },
        { text: 'Paul says that we are saved by works, and that grace is only for those who have fallen behind.', why: 'He says the reverse: by grace, through faith, and not by works.' },
        { text: 'Paul says that we are raised by grace, but that we must earn our place with the Father ourselves.', why: 'He says that we are saved by grace, and he keeps back nothing for us to earn.' },
      ],
      [
        { text: 'So nothing that I do matters to God, and I can live in any way that seems good to me.', why: 'Paul says, “Certainly not!” We’re created in Christ Jesus to do good works.' },
        { text: 'So I must do more than other people do if I want to be sure of my place with the Father.', why: 'Then it would rest on me again, and I could never be sure.' },
        { text: 'So nobody can ever know whether he will have a place with the Father until the last day.', why: 'John wrote so that those who believe “may know” that they have eternal life.' },
      ],
      [
        { text: 'Good works are of no use to anybody, and a person who has been saved has no need of them.', why: 'They are of great use, and God prepared them for us. They just aren’t the price.' },
        { text: 'Good works are the price of being saved, but God is so kind that he asks for only a small one.', why: 'A small price is still a price. Paul calls it a gift.' },
        { text: 'Good works are what keep a person saved, and one who stops doing them is lost once again.', why: 'Christians differ over falling away. But the argument is that works are fruit and not payment.' },
      ],
    ],
  },
  {
    topicId: 'hin-scriptures',
    heading: 'Why it matters whether it happened',
    traps: [
      [
        { text: 'Advice about how to live is wise only if the person who gave it really lived long ago.', why: 'Good advice is good advice, whoever gave it. That’s where the argument begins.' },
        { text: 'Advice about how to live is never wise unless it comes from a book that is holy.', why: 'Wise advice turns up in many places. The step admits that freely.' },
        { text: 'Advice about how to live is the greatest gift that any religion could ever give us.', why: 'If that were so, it wouldn’t matter whether anything had happened. The gospel offers more.' },
      ],
      [
        { text: 'But the gospel is first of all a set of rules that Jesus gave us for a good life.', why: 'Rules are advice. The gospel is news of something that has been done.' },
        { text: 'But the gospel is first of all a feeling of peace that Jesus can put in our hearts.', why: 'He does give peace. But the gospel tells us what he did, whether we feel it or not.' },
        { text: 'But the gospel is first of all a story that shows us how much one man could suffer.', why: 'It says more than that. It says that God did something for us there.' },
      ],
      [
        { text: 'News is true whenever the people who bring it are sincere and believe it with all their hearts.', why: 'Sincere people can be mistaken. News is about what took place.' },
        { text: 'News is true as long as it helps the people who hear it to live better than before.', why: 'A false report may cheer people up. It’s still false.' },
        { text: 'News is true in its own way, even if the event that it tells of never took place.', why: 'A story can be like that, but not a report. If nothing happened, there’s no news.' },
      ],
      [
        { text: 'So the gospel depends on whether people who believe it are better than other people.', why: 'Christians often fail. The gospel stands or falls with Jesus, and not with us.' },
        { text: 'So the gospel depends on whether each of us can feel in the heart that it’s true.', why: 'Feelings come and go. It depends on something that took place.' },
        { text: 'So the gospel depends on whether the Sermon on the Mount is the best teaching of all.', why: 'It may be, and it still wouldn’t show that Jesus died and rose.' },
      ],
      [
        { text: 'And because it happened so long ago, nobody can find out any more whether it’s true.', why: 'We know a great deal about that time, and some who wrote about it had been there.' },
        { text: 'And because it speaks of God, it would be wrong to look for any evidence of it.', why: 'The apostles pointed to witnesses. They invited people to ask.' },
        { text: 'And because it speaks of a real time and place, it must be true, and we needn’t look.', why: 'A real time and place makes it possible to check. It doesn’t do the checking for us.' },
      ],
    ],
  },
  {
    topicId: 'hin-one-god',
    heading: 'If everything is God',
    traps: [
      [
        { text: 'On this view Brahman made the world, and he is a person who knows and loves each one of us.', why: 'That is nearer to Ramanuja and Madhva. This argument is about Shankara’s view.' },
        { text: 'On this view many things are real, and Brahman is only the greatest and the oldest of them.', why: 'Shankara’s school says that Brahman alone is real in the end.' },
        { text: 'On this view only Brahman is real, but Brahman knows as little about it as we do.', why: 'His school says that Brahman is perfect knowledge. The question comes from that.' },
      ],
      [
        { text: 'Our trouble is said to be sin, because we have turned away from the God who made us.', why: 'That’s what the Bible says. On this view the trouble is ignorance.' },
        { text: 'Our trouble is said to be bad luck, because we were born in the wrong time and place.', why: 'It isn’t luck. It’s said to be ignorance of who we really are.' },
        { text: 'Our trouble is said to be the body, because Brahman should never have made anything.', why: 'The teaching is that we take ourselves for something other than Brahman.' },
      ],
      [
        { text: 'But ignorance is a good thing, because nobody could be happy who knew the whole truth.', why: 'On this view ignorance is just what keeps us unhappy.' },
        { text: 'But ignorance belongs to nobody at all, because it’s only a word and not a real thing.', why: 'If nobody is ignorant, then nobody needs to be set free.' },
        { text: 'But ignorance can be cured, and so there’s no need to ask where it could have come from.', why: 'Curing it is one matter. The argument asks how it could be there in the first place.' },
      ],
      [
        { text: 'It belongs to each one of us, because we really are separate from Brahman and always were.', why: 'Madhva would say so. But on this view nothing is separate from Brahman.' },
        { text: 'It belongs to Brahman, who is perfect knowledge and is also ignorant at the very same time.', why: 'Perfect knowledge that doesn’t know is a contradiction.' },
        { text: 'It belongs to the world around us, which has always been real in the same way as Brahman is.', why: 'On this view the world isn’t finally real, so it can’t hold the ignorance.' },
      ],
      [
        { text: 'So Shankara was a foolish man, and nothing that he wrote is worth the time it takes to read.', why: 'He was one of the great thinkers. A hard question about a view isn’t an insult.' },
        { text: 'So nobody in the world is ever really ignorant, and everyone knows already that they are God.', why: 'Then there would be nothing to teach. The point is that the view leaves this unexplained.' },
        { text: 'So it has been proved that there is only one God, and that he is the Father of Jesus Christ.', why: 'It’s too soon for that. The argument only shows a problem in one view.' },
      ],
    ],
  },
  {
    topicId: 'hin-karma',
    heading: 'Questions that karma leaves open',
    traps: [
      [
        { text: 'Karma says that suffering is an accident, and that it has nothing to do with what we did.', why: 'It says the opposite. Nothing that we suffer is without a cause in what we did.' },
        { text: 'Karma says that God is angry, and that he sends suffering to whomever he happens to choose.', why: 'Hindus say that it’s the fruit of our own deeds, and not God’s anger.' },
        { text: 'Karma says that people suffer now so that they’ll be given something better in heaven.', why: 'It looks back, and not forward. Suffering now comes from what was done before.' },
      ],
      [
        { text: 'But in that life everyone was happy, and nobody had yet done anything that was wrong.', why: 'Then why did they do wrong? The teaching says that every life had one before it.' },
        { text: 'But that life can be remembered, so each of us can find out what it was that we did.', why: 'Hardly any of us remembers one. And that life would still have needed another before it.' },
        { text: 'But that life was the first one of all, and it was God who decided how it should begin.', why: 'Shankara says that there was no first one. The world has no beginning.' },
      ],
      [
        { text: 'The chain goes back to one first deed, and that deed explains all the suffering there is.', why: 'On this teaching there is no first deed. The chain has no beginning.' },
        { text: 'The chain goes back to Adam, who was the first person to be born a second time.', why: 'Adam belongs to the Bible, and the Bible says that people die once.' },
        { text: 'The chain goes back only a few lives, so there isn’t very much that has to be explained.', why: 'It goes back without end. That’s why the question never gets an answer.' },
      ],
      [
        { text: 'Each step explains one life by another, and once there are enough steps nothing is left to ask.', why: 'Adding steps doesn’t help if each one raises the same question.' },
        { text: 'Each step shows that somebody else is to blame for the things that we are suffering now.', why: 'Karma says that each of us is to blame for our own.' },
        { text: 'Each step makes the suffering smaller, so in the end there’s nothing left to be explained.', why: 'Nothing in the teaching says that it shrinks as you go back.' },
      ],
      [
        { text: 'So karma is cruel, and the people who believe in it can’t care about those who suffer.', why: 'Many Hindus are very kind to people who suffer. The argument is about the explanation.' },
        { text: 'So karma has been proved false, and nobody has any reason to think that deeds matter.', why: 'It hasn’t been proved false, and deeds do matter. The argument shows what it leaves open.' },
        { text: 'So karma explains why there is suffering, but it can’t tell me where my own came from.', why: 'It’s the other way around. It offers a source for mine, but no reason for it all.' },
      ],
    ],
  },
  {
    topicId: 'hin-all-paths',
    heading: 'Everybody draws a line somewhere',
    traps: [
      [
        { text: 'The claim that all paths lead to God is only a way of being polite, and it says nothing about God.', why: 'It says a great deal: that God can be reached in every way, and that he doesn’t mind which.' },
        { text: 'The claim that all paths lead to God is a claim about which religion has the best people in it.', why: 'It’s about God and how we reach him, and not about whose people are better.' },
        { text: 'The claim that all paths lead to God is a feeling, so it can’t be either true or false.', why: 'If it’s true, it matters. It tells us something about how things are.' },
      ],
      [
        { text: 'Many religions accept it, and it’s only Christians who have ever had any trouble with it.', why: 'Many Jews, Muslims and Buddhists would deny it too, and so did Madhva.' },
        { text: 'Many religions deny it, but only because they haven’t yet understood what they teach.', why: 'That may be said, but it already means telling them that they’re wrong.' },
        { text: 'Many religions have never said anything about how a person can come to God.', why: 'Most of them have a great deal to say about it, and they say different things.' },
      ],
      [
        { text: 'If the claim is true, then all of those religions are also true in everything that they say.', why: 'They say that the claim is false. They can’t be right about that if it’s true.' },
        { text: 'If the claim is true, then all of those religions should be closed down by the government.', why: 'Nothing like that follows. Being wrong isn’t a crime.' },
        { text: 'If the claim is true, then nobody has ever been wrong about anything that concerns God.', why: 'People who deny the claim would be wrong about it. So somebody is.' },
      ],
      [
        { text: 'So it says that every religious belief is true, and that none of them could ever be false.', why: 'It has to say that “not every path leads to God” is false.' },
        { text: 'So it says that religious beliefs don’t matter, and that people should give up all of them.', why: 'People who make the claim often love their own faith very much.' },
        { text: 'So it says nothing that anyone could disagree with, whatever religion they belong to.', why: 'Jews, Christians and Muslims have disagreed with it from the start.' },
      ],
      [
        { text: 'It’s more open than the others are, so it doesn’t need to give reasons as they have to do.', why: 'It draws a line too. So it needs reasons like everyone else.' },
        { text: 'It has now been shown to be false, and so Christianity must be the one that is true.', why: 'The argument only says that the claim needs reasons. Christianity needs them too.' },
        { text: 'It isn’t worth talking about, because people who believe it will never listen to reasons.', why: 'Many of them listen very well. That’s a reason to talk, and to do it kindly.' },
      ],
    ],
  },
  {
    topicId: 'hin-jesus',
    heading: 'What Jesus said about himself',
    traps: [
      [
        { text: 'Jesus taught among Greeks, who believed in many gods and thought that they often came down.', why: 'He taught among Jews. That is why his words meant what they did.' },
        { text: 'Jesus taught among sages, who believed that God is hidden in the heart of every person.', why: 'He taught in Galilee and Jerusalem, and not in the forests of India.' },
        { text: 'Jesus taught among Jews, who believed that God and everything he made are really one.', why: 'They believed that God made everything and isn’t a part of it.' },
      ],
      [
        { text: 'In that place, to say that you are one with God meant only that you were a very good man.', why: 'Nobody picks up stones to kill someone for being good.' },
        { text: 'In that place, to say that you are one with God was something that every teacher used to say.', why: 'No other Jewish teacher said it. That’s why they were so shocked.' },
        { text: 'In that place, to say that you are one with God had no meaning that anyone could understand.', why: 'They understood it very well, and they told him what they thought he meant.' },
      ],
      [
        { text: 'His hearers understood him to say that they were God too, and they were very glad to hear it.', why: 'They were angry. They said, “You, who are a man, declare Yourself to be God.”' },
        { text: 'His hearers understood him to claim to be a prophet, and they had no quarrel with that.', why: 'Many did think that he was a prophet. But here they said that it was blasphemy.' },
        { text: 'His hearers didn’t understand him, and so they went home and never spoke of it again.', why: 'They picked up stones, and at his trial it was the charge against him.' },
      ],
      [
        { text: 'He took it back at once, and told them that he was only a man like everybody else.', why: 'He never did that, though it would have saved his life.' },
        { text: 'He didn’t take it back, but he refused to let anyone worship him or call him Lord.', why: 'He let them. Thomas called him “My Lord and my God!”' },
        { text: 'He didn’t take it back, because he had come to teach a secret that only a few could know.', why: 'He told the high priest openly, “I am.”' },
      ],
      [
        { text: 'So he claimed to be one avatar among many, and his Jewish hearers simply didn’t know the word.', why: 'They knew nothing of many comings down. He claimed to be the one God’s only Son.' },
        { text: 'So he claimed to be God, and that is enough to show that it must be true.', why: 'It shows what he claimed. Whether it’s true is the next question, and he rose to answer it.' },
        { text: 'So he claimed to be a teacher and no more, and it was his followers who made him God.', why: 'His words came first. They are the reason why he was condemned.' },
      ],
    ],
  },
  {
    topicId: 'hin-sharing',
    heading: 'How can mercy be just?',
    traps: [
      [
        { text: 'What we have done wrong isn’t real, because our true self was never touched by any of it.', why: 'The people whom we hurt were really hurt.' },
        { text: 'What we have done wrong is real, but a kind God would act as though it had never happened.', why: 'Then the people who were hurt wouldn’t count. That isn’t kind to them.' },
        { text: 'What we have done wrong is real, and so a just God could never forgive any of us at all.', why: 'He can, if he bears the cost himself. That’s where the argument is going.' },
      ],
      [
        { text: 'We can undo it ourselves, as long as we do more good things than bad ones from now on.', why: 'Good done today doesn’t take back what was done yesterday.' },
        { text: 'We can undo it ourselves, but it will take each of us a great many lives to do it.', why: 'We’d go on adding to it in every life.' },
        { text: 'We can’t undo it ourselves, because God has decided that he never wants us to be free.', why: 'He wants it very much. That’s why he came.' },
      ],
      [
        { text: 'So if we are to be forgiven, someone has to persuade God to stop caring about what is right.', why: 'He never stops caring about it. He pays the cost of it himself.' },
        { text: 'So if we are to be forgiven, we have to bear the cost of it first, and then ask for mercy.', why: 'If we had paid, we wouldn’t need mercy.' },
        { text: 'So if we are to be forgiven, it can only be because what we did was never very serious.', why: 'It was serious. That’s why it cost him so much.' },
      ],
      [
        { text: 'The gospel says that he did this in Jesus for those who were pure enough to deserve it.', why: '“While we were still sinners, Christ died for us.”' },
        { text: 'The gospel says that he will do this one day, when the world has become good enough for it.', why: 'It says that it’s done. He didn’t wait for us to be good.' },
        { text: 'The gospel says that he does this again in every age, whenever evil has grown too strong.', why: 'It says that he did it once for all.' },
      ],
      [
        { text: 'So his mercy is kind but it isn’t just, and we have to hope that nobody will ever notice.', why: 'He bore the cost openly. That’s how it can be both.' },
        { text: 'So his mercy is just as well as kind, but we can’t be sure of it until the day that we die.', why: 'It rests on what he has already done, so we can be sure of it now.' },
        { text: 'So his mercy is just as well as kind, and it no longer matters how we live after that.', why: 'We’re made new so that we can do good. Love like that changes people.' },
      ],
    ],
  },
];
