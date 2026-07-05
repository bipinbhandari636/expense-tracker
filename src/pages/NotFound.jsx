import { Link } from 'react-router-dom';
import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p>The page you requested does not exist.</p>
      <Link to="/"><Button>Back to Dashboard</Button></Link>
    </main>
  );
}
