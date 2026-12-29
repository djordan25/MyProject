import { Link } from 'react-router-dom';
import { EdButton, EdEmptyState, EdIcon } from 'editorial-ui';

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <section className="card">
        <EdEmptyState
          icon={<EdIcon name="Compass" size="xl" />}
          title="That page doesn’t exist, or the link is out of date"
          actions={<EdButton asChild variant="primary"><Link to="/path">Back to the path</Link></EdButton>}
        />
      </section>
    </>
  );
}
