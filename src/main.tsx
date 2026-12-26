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
import { applyTheme, loadTheme } from './lib/theme';
import { updateReady } from './lib/update';

registerSW({ immediate: true, onNeedReload: updateReady });
applyTheme(loadTheme());
steadyTaps();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
