import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { paymentMethods } from '../../data/sampleData.js';
import { isFutureDate } from '../../utils/formatters.js';
import Button from './Button.jsx';

const empty = { title: '', amount: '', category: '', paymentMethod: 'Cash', date: new Date().toISOString().slice(0, 10), notes: '' };

export default function TransactionForm({ item, categories, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(item || { ...empty, category: categories[0] || 'Others' });
  }, [item, categories]);

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.category || !form.date) return toast.error('Please fill all required fields.');
    if (Number(form.amount) <= 0) return toast.error('Amount must be positive.');
    if (isFutureDate(form.date)) return toast.error('Future dates are not allowed.');
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <form className="form-grid" onSubmit={submit}>
      <label>Title<input value={form.title} onChange={(e) => setField('title', e.target.value)} required /></label>
      <label>Amount<input type="number" min="1" step="0.01" value={form.amount} onChange={(e) => setField('amount', e.target.value)} required /></label>
      <label>Category<select value={form.category} onChange={(e) => setField('category', e.target.value)} required>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
      <label>Payment Method<select value={form.paymentMethod} onChange={(e) => setField('paymentMethod', e.target.value)}>{paymentMethods.map((method) => <option key={method}>{method}</option>)}</select></label>
      <label>Date<input type="date" value={form.date} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setField('date', e.target.value)} required /></label>
      <label className="full">Notes<textarea value={form.notes} onChange={(e) => setField('notes', e.target.value)} rows="3" /></label>
      <div className="form-actions full">
        <Button type="submit">{submitLabel}</Button>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
