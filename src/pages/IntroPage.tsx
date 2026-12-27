import { useNavigate } from 'react-router-dom';
import Intro from '../components/Intro';
import { useLeave } from '../components/Round';

/** How the app works, to look at again from Settings. */
export default function IntroPage() {
  const leave = useLeave('/settings');
  const navigate = useNavigate();
  return <Intro start="Done" onDone={leave} onTip={() => navigate('/support', { replace: true })} />;
}
