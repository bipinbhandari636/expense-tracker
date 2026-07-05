import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { formatCurrency, formatDate } from '../../utils/formatters.js';
import EmptyState from './EmptyState.jsx';

export default function TransactionTable({ rows, currency, onEdit, onDelete }) {
  if (!rows.length) return <EmptyState />;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Payment</th>
            <th>Date</th>
            <th className="right">Amount</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><strong>{row.title}</strong><small>{row.notes}</small></td>
              <td><span className="pill">{row.category}</span></td>
              <td>{row.paymentMethod}</td>
              <td>{formatDate(row.date)}</td>
              <td className="right">{formatCurrency(row.amount, currency)}</td>
              <td className="right table-actions">
                <button className="icon-btn" onClick={() => onEdit(row)} aria-label={`Edit ${row.title}`}><FiEdit2 /></button>
                <button className="icon-btn danger" onClick={() => onDelete(row.id)} aria-label={`Delete ${row.title}`}><FiTrash2 /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
