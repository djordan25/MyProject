import { useEffect, useRef } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { EdAppBar, EdAppBarNav, EdAppBarNavItem, EdIcon, type EdIconName } from 'editorial-ui';
import { useAboveKeyboard } from './lib/keyboard';
import { isNative } from './lib/native';
import { usePageNamed } from './lib/pageName';
import { useScrollPlace } from './lib/scroll';
import { takeUpdate } from './lib/update';
import { onVisit } from './lib/visit';
import Home from './pages/Home';
import IntroPage from './pages/IntroPage';
import LessonRound from './pages/LessonRound';
import PathPage from './pages/PathPage';
import TopicPage from './pages/TopicPage';
import TrackPage from './pages/TrackPage';
import PracticeRound from './pages/PracticeRound';
import ProgressPage from './pages/ProgressPage';
import Search from './pages/Search';
import Settings from './pages/Settings';
import About from './pages/About';
import Support from './pages/Support';
import Glossary from './pages/Glossary';
import Privacy from './pages/Privacy';
import QuizRound from './pages/QuizRound';
import Memorize from './pages/Memorize';
import MemorizeRound from './pages/MemorizeRound';
import MemoryRound from './pages/MemoryRound';
import NotFound from './pages/NotFound';
import DueRound from './pages/DueRound';
import MixedRound from './pages/MixedRound';
import Journal from './pages/Journal';
import Play from './pages/Play';
import Volley from './pages/Volley';
import Game from './pages/Game';
import TimelinePage from './pages/TimelinePage';
import Challenge from './pages/Challenge';
import Exam from './pages/Exam';
import Motto from './components/Motto';
import Seal from './components/Seal';
import { PassageProvider } from './components/PassagePopup';
import SafePage from './components/SafePage';
import XpToast from './components/XpToast';
import AwardMoment from './components/AwardMoment';
import { usePlaying } from './lib/playing';

const NAV: { to: string; label: string; icon: EdIconName }[] = [
  { to: '/', label: 'Today', icon: 'Flame' },
  { to: '/path', label: 'Path', icon: 'Map' },
  { to: '/play', label: 'Practice', icon: 'MessagesSquare' },
  { to: '/progress', label: 'Progress', icon: 'ChartNoAxesColumn' },
  { to: '/search', label: 'Search', icon: 'Search' },
];

/** The pages that belong to each tab, besides its own. */
const UNDER: Record<string, string[]> = {
  '/path': ['/path', '/track', '/topic', '/learn', '/boss', '/exam'],
  '/play': ['/play', '/round', '/practice', '/verses', '/quiz', '/recall', '/timeline'],
  '/progress': ['/progress', '/journal', '/due', '/settings', '/support'],
  '/search': ['/search'],
};
const isActive = (to: string, path: string) => (to === '/' ? path === '/' : UNDER[to].some((x) => path.startsWith(x)));

export default function App() {
  const path = useLocation().pathname;
  // The feed fills the screen between the bars, and scrolls by itself. A round, and the first screen, have the whole of it on a phone.
  const playing = usePlaying();
  const feeding = path === '/' || playing;
  const app = useRef<HTMLDivElement>(null);
  useAboveKeyboard(app, feeding);
  useScrollPlace(feeding);
  useEffect(() => takeUpdate(path), [path]);
  usePageNamed(path, feeding);
  const navigate = useNavigate();
  useEffect(() => onVisit((to) => void (to !== path && navigate(to))), [path, navigate]);
  return (
    <PassageProvider>
      <div ref={app} className={`app${feeding ? ' feeding' : ''}${playing ? ' playing' : ''}`}>
        <div className="appbar">
          <EdAppBar
            brand={
              <Link to="/" className="brand">
                <Seal size={24} />
                Apologetics Trainer
              </Link>
            }
            nav={
              <EdAppBarNav aria-label="Main">
                {NAV.map((n) => (
                  <EdAppBarNavItem key={n.to} asChild active={isActive(n.to, path)}>
                    <Link to={n.to}>{n.label}</Link>
                  </EdAppBarNavItem>
                ))}
              </EdAppBarNav>
            }
          />
        </div>
        <main>
          <SafePage path={path}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/path" element={<PathPage />} />
              <Route path="/track/:trackId" element={<TrackPage />} />
              <Route path="/topic/:topicId/*" element={<TopicPage />} />
              <Route path="/learn/:topicId" element={<LessonRound />} />
              <Route path="/round" element={<MixedRound />} />
              <Route path="/practice" element={<PracticeRound />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/intro" element={<IntroPage />} />
              <Route path="/search" element={<Search />} />
              <Route path="/about" element={<About />} />
              {isNative && <Route path="/support" element={<Support />} />}
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/quiz" element={<QuizRound />} />
              <Route path="/recall" element={<MemoryRound />} />
              <Route path="/today" element={<Navigate to="/" replace />} />
              <Route path="/due/:trackId?" element={<DueRound />} />
              <Route path="/verses" element={<Memorize />} />
              <Route path="/verses/practice" element={<MemorizeRound />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/play" element={<Play />} />
              <Route path="/play/volley" element={<Volley />} />
              <Route path="/play/:game" element={<Game />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/boss/:trackId/:section" element={<Challenge />} />
              <Route path="/exam/:trackId" element={<Exam />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </SafePage>
        </main>
        <XpToast />
        <AwardMoment />
        <nav className="tabbar" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={isActive(n.to, path) ? 'active' : undefined} aria-current={isActive(n.to, path) ? 'page' : undefined}>
              <EdIcon name={n.icon} size="md" aria-hidden />
              <span>{n.label}</span>
            </Link>
          ))}
        </nav>
        <footer className="footer">
          <Motto className="footer-verse" />
          <div className="footer-links">
            <NavLink to="/about">About and sources</NavLink>
            <NavLink to="/glossary">Glossary</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/settings">Settings</NavLink>
          </div>
        </footer>
      </div>
    </PassageProvider>
  );
}
