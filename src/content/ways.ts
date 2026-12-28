/** The same answer said in other ways. Nothing is claimed here that the full answer does not say, so it needs no sources of its own. */
export interface OtherWays {
  /** A sentence or two in everyday words, easy to remember. */
  short: string;
  /** A question to ask back, which leads to the same point. */
  ask: string;
}

/** By the id of the objection. */
export const OTHER_WAYS: Record<string, OtherWays> = {
  'tr-rel-1': {
    short: 'If Jesus rose from the dead, that’s true for everyone. If he didn’t, I’m wrong. It can’t be true for me and false for you.',
    ask: 'Do you mean it isn’t meaningful to you, or that it didn’t happen? If Jesus really rose, wouldn’t that be true for both of us?',
  },
  'tr-rel-2': {
    short: 'I didn’t work it out by being smarter than anyone. And you think I’m wrong, so we both believe that some views are true and others aren’t.',
    ask: 'You think I’m mistaken, and I don’t think that makes you arrogant. So could we ask which of us is right, and why?',
  },
  'tr-rel-3': {
    short: 'They share some morals, but they disagree about what’s wrong with us and how it’s put right. Christianity says being good isn’t enough. God had to come and rescue us.',
    ask: 'What does each religion say is wrong with us, and how is it put right? Do you think they would all give the same answer?',
  },
  'tr-rel-4': {
    short: 'Where I was born explains how I heard it, not whether it’s true. The same goes for whatever you believe.',
    ask: 'If you’d been born somewhere else, you might think differently too. Would that make what you believe now false? So how could we find out what’s true?',
  },
  'eog-1': {
    short: 'I’m not saying everything needs a cause, only things that begin. God never began, so he doesn’t need one.',
    ask: 'If something had always existed, would it need a cause? That’s what I mean by God. So did the universe always exist, or did it begin?',
  },
  'eog-2': {
    short: 'There’s no direct evidence of other universes. And whatever makes them might need fine-tuning too.',
    ask: 'What evidence do we have of other universes? And if something is producing them, wouldn’t that need explaining as well?',
  },
  'eog-3': {
    short: 'I agree. You can be a good person without believing in God. I’m asking what makes anything really good or evil if there is no God.',
    ask: 'I agree. But when you call something evil, is it really wrong, or only wrong in your opinion? If it’s really wrong, what makes it so?',
  },
  'eog-4': {
    short: 'Science tells us how the universe works. It can’t tell us why there is a universe, or why it has laws at all.',
    ask: 'Science is very good at how things work. Could it ever tell us why there is anything at all, or why there are laws to discover?',
  },
  'eog-5': {
    short: 'You can tell that someone made an arrowhead without knowing anything about them. And the chain of causes has to end somewhere, in something that needs no cause.',
    ask: 'If you dug up an arrowhead, would you need to know who its maker was before you could say that someone made it?',
  },
  'eog-6': {
    short: 'Evolution explains how life changes once there is life. Fine-tuning is about what had to be right before there could be any.',
    ask: 'Evolution can’t start without stars, chemistry and steady laws. What do you think explains those?',
  },
  'eog-7': {
    short: 'I think there’s a good deal: a universe that began, laws that allow life, right and wrong, and Jesus himself. It may not persuade you, but that isn’t the same as no evidence.',
    ask: 'What kind of evidence would you accept? And would you look at some of it with me?',
  },
};
