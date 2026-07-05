import { useState } from 'react';
import { FiDownload, FiFileText, FiPlus } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Filters from '../components/common/Filters.jsx';
import Modal from '../components/common/Modal.jsx';
import TransactionForm from '../components/common/TransactionForm.jsx';
import TransactionTable from '../components/common/TransactionTable.jsx';
import { useFinance, useNotifications, useTheme } from '../context/AppProviders.jsx';
import useFilters from '../hooks/useFilters.js';
import { exportCSV, exportPDF } from '../utils/exporters.js';

export default function Expenses() {
  const { expenses, categories, addExpense, updateExpense, deleteExpense } = useFinance();
  const { settings } = useTheme();
  const { notify } = useNotifications();
  const { filters, filtered, updateFilter, resetFilters } = useFilters(expenses);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); setEditing(null); };
  const save = async (data) => { editing ? await updateExpense(editing.id, data) : await addExpense(data); close(); };
  return (
    <div className="page">
      <div className="page-header"><div><p>Expense Management</p><h1>Expenses</h1></div><div className="header-actions"><Button icon={<FiDownload />} variant="ghost" onClick={() => { exportCSV('expenses.csv', filtered); notify('Export completed.', 'success'); }}>CSV</Button><Button icon={<FiFileText />} variant="ghost" onClick={() => { exportPDF('expenses.pdf', 'Expense Report', filtered); notify('Export completed.', 'success'); }}>PDF</Button><Button icon={<FiPlus />} onClick={() => setOpen(true)}>Add Expense</Button></div></div>
      <Card hover={false}><Filters filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} categories={categories} /><TransactionTable rows={filtered} currency={settings.currency} onEdit={(row) => { setEditing(row); setOpen(true); }} onDelete={deleteExpense} /></Card>
      <Modal open={open} title={editing ? 'Edit Expense' : 'Add Expense'} onClose={close}><TransactionForm item={editing} categories={categories} onSubmit={save} onCancel={close} submitLabel={editing ? 'Save Expense' : 'Add Expense'} /></Modal>
    </div>
  );
}
