import { mirrorStore, restoreStore } from './storage';

/** Where the phone app starts: bring back saved progress first, then load the same app the website runs, then connect it to the phone. */
await restoreStore().catch(() => undefined);
mirrorStore();
await import('../main');
(await import('./bridge')).connect();
