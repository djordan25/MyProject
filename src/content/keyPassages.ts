/**
 * For “Which passage goes with this?”: the passages, of those a part of a lesson cites, that anyone who knows them would
 * match with its key line (`fits`), and passages cited in other parts of the lesson that could be matched with it just as
 * well, by chapter, so that they are not offered as wrong (`also`). A part left out has no such question, because it cites
 * its passages for something the key line does not say. A lesson left out here takes any passage a part cites.
 */
export interface KeyPassages {
  fits: string[];
  also?: string[];
}

export const KEY_PASSAGES: Record<string, Record<number, KeyPassages>> = {
  'jw-understanding': {
    3: { fits: ['Matthew 16:15'] },
    5: { fits: ['Colossians 4:6'], also: ['1 Peter 3'] },
  },
  'jw-governing-body': {
    0: { fits: ['Matthew 24:45-47'] },
    3: { fits: ['Matthew 24:34'] },
    4: { fits: ['Daniel 4:25', 'Luke 21:24', 'Jeremiah 25:11'] },
    5: { fits: ['Acts 1:7', 'Matthew 24:36', 'Matthew 24:26-27'] },
    6: { fits: ['Acts 17:11'] },
  },
  'jw-new-world-translation': {
    1: { fits: ['John 1:1'] },
    2: { fits: ['John 1:3'], also: ['Colossians 1'] },
    3: { fits: ['Colossians 1:16-17'] },
    4: { fits: ['Romans 10:13'] },
    5: { fits: ['Titus 2:13', '2 Peter 1:1', 'John 8:58'], also: ['John 1', 'Colossians 1', 'Romans 10', '1 Peter 2', 'Isaiah 9'] },
  },
  'jw-jesus-michael': {
    1: { fits: ['1 Thessalonians 4:16', 'Daniel 12:1'], also: ['Jude 1'] },
    3: { fits: ['Jude 1:9', 'Luke 4:35-36'] },
    4: { fits: ['Colossians 1:15-16', 'Revelation 3:14'] },
    5: { fits: ['Isaiah 44:6', 'Revelation 1:17-18', 'John 5:23'], also: ['Hebrews 1', 'Revelation 19', 'Revelation 21'] },
    6: { fits: ['John 2:19-22', 'Luke 24:37-43'] },
  },
  'jw-trinity-spirit': {
    1: { fits: ['Matthew 3:16-17', 'Deuteronomy 6:4'], also: ['Matthew 28', '2 Corinthians 13', 'Ephesians 2', 'John 14', 'John 15', 'John 16', 'Acts 7'] },
    2: { fits: ['Genesis 1:2', 'Luke 11:20'] },
    3: { fits: ['Acts 13:2', 'Acts 10:19-20', 'Ephesians 4:30'], also: ['John 14', 'John 15', 'John 16'] },
    4: { fits: ['John 14:16-17', 'John 14:26', 'John 16:7'] },
    5: { fits: ['Matthew 28:19'] },
  },
  'jw-hope-death': {
    0: { fits: ['Revelation 7:4', 'Revelation 14:1-3'], also: ['John 10'] },
    1: { fits: ['John 10:16', 'Ephesians 4:4', 'Galatians 3:26-28'], also: ['John 3', '1 John 5'] },
    2: { fits: ['Revelation 7:9', 'Revelation 7:15'], also: ['Revelation 6'] },
    3: { fits: ['John 3:3-7', '1 John 5:1'] },
    4: { fits: ['2 Corinthians 5:6-8', 'Philippians 1:21-23'], also: ['Luke 23'] },
    5: { fits: ['Luke 23:39-43'] },
    6: { fits: ['Matthew 25:46', '2 Thessalonians 1:9'] },
  },
  'jw-sharing': {
    0: { fits: ['Ephesians 2:8-10', 'Romans 4:4-5'], also: ['Romans 3', 'John 5', '1 John 5'] },
    1: { fits: ['1 Timothy 2:5-6'] },
    2: { fits: ['Romans 3:23-24', 'John 5:24', '1 John 5:11-13'], also: ['Romans 4', 'Ephesians 2'] },
    3: { fits: ['John 9:22', 'John 9:34-38', 'Mark 10:29-30'] },
    4: { fits: ['Colossians 4:5-6', '2 Timothy 2:24-26'] },
    5: { fits: ['Acts 7:59', '1 Corinthians 1:2'] },
  },
  'lds-first-vision': {
    0: { fits: ['James 1:5'] },
    3: { fits: ['Matthew 16:18', 'Matthew 28:20'] },
    4: { fits: ['Deuteronomy 13:1-3'] },
    5: { fits: ['Deuteronomy 18:20-22'], also: ['Deuteronomy 13'] },
  },
  'lds-book-of-mormon': {
    6: { fits: ['James 1:5'] },
  },
  'lds-abraham': {
    4: { fits: ['Matthew 24:35'] },
    6: { fits: ['Hebrews 1:1-2'] },
  },
  'lds-god': {
    3: { fits: ['Isaiah 43:10', 'Isaiah 44:6-8', 'Psalm 90:2'], also: ['Isaiah 46', 'John 1'] },
    4: { fits: ['John 4:24', '1 Kings 8:27', 'John 1:14'] },
    6: { fits: ['2 Peter 1:4', 'Galatians 4:4-7'] },
  },
  'lds-grace': {
    0: { fits: ['1 Corinthians 15:40-44'] },
    1: { fits: ['Ephesians 2:8-10', 'Romans 11:6'], also: ['Romans 4', 'Luke 18'] },
    3: { fits: ['Romans 4:4-5', 'Luke 18:9-14'], also: ['Romans 11'] },
    4: { fits: ['Matthew 27:51', 'Hebrews 9:7-14', 'Hebrews 10:19-22'] },
  },
  'lds-sharing': {
    0: { fits: ['Mark 10:29-30', 'Matthew 10:37'] },
    5: { fits: ['Matthew 12:20'] },
    6: { fits: ['John 19:30'], also: ['Hebrews 10', '1 Corinthians 15', 'Romans 4', 'Luke 18', 'Isaiah 43'] },
  },
  'hin-understanding': {
    3: { fits: ['Galatians 6:7-8'], also: ['John 3'] },
    5: { fits: ['Galatians 3:28', 'James 2:1-4', 'Acts 17:26'] },
    6: { fits: ['John 3:3-7'], also: ['John 8', 'Galatians 6'] },
    7: { fits: ['Acts 17:22-23', 'Colossians 4:5-6'], also: ['1 Peter 3', 'Proverbs 18'] },
  },
  'hin-scriptures': {
    5: { fits: ['Luke 1:1-4', '2 Peter 1:16'], also: ['Acts 26', 'Luke 3', 'Luke 24'] },
    6: { fits: ['1 Corinthians 15:3-8', 'Acts 26:25-26', 'Luke 3:1-2'], also: ['Luke 1', '2 Peter 1'] },
  },
  'hin-one-god': {
    2: { fits: ['Acts 17:24-28'], also: ['Hebrews 1', 'John 1', 'Colossians 1', 'John 17'] },
    3: { fits: ['1 John 4:8-10', 'John 17:5, 24'] },
    4: { fits: ['Isaiah 5:20'] },
    5: { fits: ['Exodus 20:3-5', 'Deuteronomy 4:15-16', 'Acts 17:29'] },
    6: { fits: ['John 1:18', 'John 14:8-9'], also: ['Colossians 1'] },
  },
  'hin-karma': {
    1: { fits: ['Galatians 6:7-8', 'Romans 2:6', 'Ecclesiastes 12:14'], also: ['Hebrews 9'] },
    2: { fits: ['John 9:1-7', 'Luke 13:1-5', 'Job 42:7'] },
    4: { fits: ['Hebrews 9:27'], also: ['1 Corinthians 15', 'Revelation 21', 'Philippians 3'] },
    6: { fits: ['1 Corinthians 15:20-23, 42-44', 'Philippians 3:20-21'], also: ['Romans 8', 'Luke 24', 'Acts 1', 'Hebrews 9'] },
    7: { fits: ['Colossians 2:13-14', 'Psalm 103:10-12'], also: ['1 Corinthians 15'] },
  },
  'hin-all-paths': {
    6: { fits: ['Colossians 4:6'] },
  },
  'hin-jesus': {
    0: { fits: ['Matthew 16:13-16', 'Mark 8:27-29'] },
    2: { fits: ['Hebrews 9:26-28'], also: ['Hebrews 10', 'John 1', 'Philippians 2', 'John 19', '1 Corinthians 1', 'Mark 10', 'Acts 1'] },
    3: { fits: ['John 10:30-39'], also: ['John 1'] },
    4: { fits: ['John 19:30', 'Hebrews 10:11-14', 'Acts 1:11'], also: ['Hebrews 9'] },
    5: { fits: ['1 Corinthians 1:22-25', 'Mark 10:45'], also: ['John 19', 'Luke 23', 'Philippians 2', 'Hebrews 2', 'Hebrews 9', 'Romans 5'] },
    6: { fits: ['Mark 6:2-3', 'Luke 2:51-52', 'Luke 4:16-21'] },
  },
  'hin-sharing': {
    0: { fits: ['Ecclesiastes 3:11'] },
    1: { fits: ['Romans 5:6-8', 'Isaiah 53:6', 'Romans 3:23-26'] },
    2: { fits: ['Luke 7:36-50', 'John 4:7-26'] },
    3: { fits: ['Matthew 5:1-12'] },
    4: { fits: ['Mark 10:28-30', 'Luke 14:27-28'], also: ['Philippians 3'] },
    5: { fits: ['Acts 15:10-20', 'Revelation 7:9'], also: ['1 Corinthians 10', '1 Corinthians 8'] },
    6: { fits: ['1 Corinthians 10:19-29', '1 Corinthians 8:4-9'], also: ['Romans 14', 'Acts 15'] },
    7: { fits: ['1 Thessalonians 2:8'] },
  },
  'lds-understanding': {},
};
