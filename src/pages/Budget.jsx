import { useState } from 'react';
import { FiSave, FiTrash2 } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { useFinance, useTheme } from '../context/AppProviders.jsx';
import { currentMonthItems, groupByCategory, sumAmount } from '../utils/analytics.js';
import { formatCurrency } from '../utils/formatters.js';

export default function Budget() {
  const { budget, expenses, categories, saveBudget, deleteBudget } = useFinance();
  const { settings } = useTheme();
  const [amount, setAmount] = useState(budget?.amount || 0);
  const spent = sumAmount(currentMonthItems(expenses));
  const percentage = budget?.amount ? Math.min(100, Math.round((spent / budget.amount) * 100)) : 0;
  const grouped = groupByCategory(currentMonthItems(expenses));
  return (
    <div className="page">
      <div className="page-header"><div><p>Budget Management</p><h1>Monthly Budget</h1></div><div className="header-actions"><Button icon={<FiSave />} onClick={() => saveBudget({ ...(budget || {}), month: new Date().toISOString().slice(0, 7), amount })}>Save Budget</Button><Button variant="danger" icon={<FiTrash2 />} onClick={deleteBudget}>Delete Budget</Button></div></div>
      <section className="dashboard-grid">
        <Card hover={false}><h2>Budget Editor</h2><label>Monthly Budget<input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} /></label></Card>
        <Card className={percentage >= 100 ? 'budget-status danger' : percentage >= 75 ? 'budget-status warning' : 'budget-status safe'}>
          <h2>Budget Alert</h2><div className="progress"><span style={{ width: `${percentage}%` }} /></div><p>{percentage}% used. {formatCurrency((budget?.amount || 0) - spent, settings.currency)} remaining.</p>
        </Card>
        <Card className="wide" hover={false}><h2>Category Spending</h2>{categories.map((category) => { const limit = budget?.categoryLimits?.[category] || 0; const used = grouped[category] || 0; const pct = limit ? Math.min(100, Math.round((used / limit) * 100)) : 0; return <div className="budget-row" key={category}><span>{category}</span><strong>{formatCurrency(used, settings.currency)} / {formatCurrency(limit, settings.currency)}</strong><div className="progress"><span style={{ width: `${pct}%` }} /></div></div>; })}</Card>
      </section>
    </div>
  );
}
