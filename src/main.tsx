import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/600.css';
import '@fontsource/inter-tight/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import 'editorial-ui/tokens.css';
import App from './App';
import './styles.css';
import { steadyTaps } from './lib/taps';
import { loadPassages } from './lib/passages';
import { applyTheme, loadTheme } from './lib/theme';
import { updateReady } from './lib/update';

registerSW({ immediate: true, onNeedReload: updateReady });
applyTheme(loadTheme());
// Fetched before they are wanted: once a new version is out, this one's files are gone.
setTimeout(() => void Promise.all([loadPassages(), import('./lib/shareCard')]).catch(() => undefined), 1000);
steadyTaps();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
