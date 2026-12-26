import { Component, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { EdButton, EdEmptyState, EdIcon } from 'editorial-ui';
import { clearFeed } from '../lib/feedState';

interface Props {
  path: string;
  children: ReactNode;
}

/** Keeps a page that fails from taking the whole app down with it. What the learner has done is never touched. */
export default class SafePage extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError = () => ({ failed: true });

  componentDidUpdate(before: Props) {
    if (this.state.failed && before.path !== this.props.path) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const again = () => this.setState({ failed: false });
    const home = this.props.path === '/';
    return (
      <section className="card">
        <EdEmptyState
          icon={<EdIcon name="RotateCcw" size="xl" />}
          title={home ? 'Today’s cards could not be shown' : 'This page could not be shown'}
          body="Your progress is safe."
          actions={
            home
              ? <EdButton variant="primary" onClick={() => { clearFeed(); again(); }}>Deal new cards</EdButton>
              : <><EdButton variant="primary" onClick={again}>Try again</EdButton><EdButton asChild variant="secondary"><Link to="/">Today’s cards</Link></EdButton></>
          }
        />
      </section>
    );
  }
}
