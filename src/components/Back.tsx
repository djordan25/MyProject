import { Link, useNavigate } from 'react-router-dom';
import { hasPageBefore } from '../lib/history';

/** Goes back to the page the learner came from. `to` is for one opened directly, with nothing before it. */
export default function Back({ to }: { to: string }) {
  const navigate = useNavigate();
  return (
    <Link
      to={to} className="back"
      onClick={(e) => {
        if (!hasPageBefore() || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        void navigate(-1);
      }}
    >
      ← Back
    </Link>
  );
}
