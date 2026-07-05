import { FiInbox } from 'react-icons/fi';
import Card from './Card.jsx';

export default function EmptyState({ title = 'No data found', message = 'Try adding a record or clearing filters.' }) {
  return (
    <Card className="empty-state" hover={false}>
      <FiInbox />
      <h3>{title}</h3>
      <p>{message}</p>
    </Card>
  );
}
