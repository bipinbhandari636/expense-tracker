import { useState } from 'react';
import { FiDownload, FiFileText, FiPlus } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import Filters from '../components/common/Filters.jsx';
import Modal from '../components/common/Modal.jsx';
import TransactionForm from '../components/common/TransactionForm.jsx';
import TransactionTable from '../components/common/TransactionTable.jsx';
import { useFinance, useNotifications, useTheme } from '../context/AppProviders.jsx';
import { incomeCategories } from '../data/sampleData.js';
import useFilters from '../hooks/useFilters.js';
import { exportCSV, exportPDF } from '../utils/exporters.js';

export default function Income() {
  const { income, addIncome, updateIncome, deleteIncome } = useFinance();
  const { settings } = useTheme();
  const { notify } = useNotifications();
  const { filters, filtered, updateFilter, resetFilters } = useFilters(income);
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const close = () => { setOpen(false); setEditing(null); };
  const save = async (data) => { editing ? await updateIncome(editing.id, data) : await addIncome(data); close(); };
  return (
    <div className="page">
      <div className="page-header"><div><p>Income Management</p><h1>Income</h1></div><div className="header-actions"><Button icon={<FiDownload />} variant="ghost" onClick={() => { exportCSV('income.csv', filtered); notify('Export completed.', 'success'); }}>CSV</Button><Button icon={<FiFileText />} variant="ghost" onClick={() => { exportPDF('income.pdf', 'Income Report', filtered); notify('Export completed.', 'success'); }}>PDF</Button><Button icon={<FiPlus />} onClick={() => setOpen(true)}>Add Income</Button></div></div>
      <Card hover={false}><Filters filters={filters} updateFilter={updateFilter} resetFilters={resetFilters} categories={incomeCategories} /><TransactionTable rows={filtered} currency={settings.currency} onEdit={(row) => { setEditing(row); setOpen(true); }} onDelete={deleteIncome} /></Card>
      <Modal open={open} title={editing ? 'Edit Income' : 'Add Income'} onClose={close}><TransactionForm item={editing} categories={incomeCategories} onSubmit={save} onCancel={close} submitLabel={editing ? 'Save Income' : 'Add Income'} /></Modal>
    </div>
  );
}
