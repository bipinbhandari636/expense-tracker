import { useMemo, useState } from 'react';
import {
  FiArrowDownCircle,
  FiArrowUpCircle,
  FiPlus,
  FiTarget,
  FiTrendingUp,
  FiDollarSign
} from 'react-icons/fi';
import Card from '../components/common/Card.jsx';
import Modal from '../components/common/Modal.jsx';
import Button from '../components/common/Button.jsx';
import TransactionForm from '../components/common/TransactionForm.jsx';
import { MonthlyBarChart, PieChart, WeeklyLineChart } from '../components/common/Charts.jsx';
import { useFinance, useProfile, useTheme } from '../context/AppProviders.jsx';
import { incomeCategories } from '../data/sampleData.js';
import { currentMonthItems, sumAmount } from '../utils/analytics.js';
import { formatCurrency, todayLabel } from '../utils/formatters.js';

export default function Dashboard() {
  const { expenses, income, budget, categories, addExpense, addIncome } = useFinance();
  const { profile } = useProfile();
  const { settings } = useTheme();
  const [modal, setModal] = useState(null);
  const stats = useMemo(() => {
    const monthExpenses = sumAmount(currentMonthItems(expenses));
    const monthIncome = sumAmount(currentMonthItems(income));
    const totalExpense = sumAmount(expenses);
    const totalIncome = sumAmount(income);
    return { monthExpenses, monthIncome, totalExpense, totalIncome, balance: totalIncome - totalExpense, savings: monthIncome - monthExpenses };
  }, [expenses, income]);
  const usedPercent = budget?.amount ? Math.min(100, Math.round((stats.monthExpenses / budget.amount) * 100)) : 0;
  const alertClass = usedPercent >= 100 ? 'danger' : usedPercent >= 75 ? 'warning' : 'safe';
  const recent = [...expenses.map((x) => ({ ...x, type: 'Expense' })), ...income.map((x) => ({ ...x, type: 'Income' }))].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <div className="page">
      <div className="page-header">
        <div><p>{todayLabel()}</p><h1>Hi, {profile.username}</h1></div>
        <div className="header-actions"><Button icon={<FiPlus />} onClick={() => setModal('expense')}>Quick Add Expense</Button><Button variant="secondary" icon={<FiPlus />} onClick={() => setModal('income')}>Quick Add Income</Button></div>
      </div>
      <section className="summary-grid">
        <Summary title="Total Income" value={stats.totalIncome} icon={<FiArrowUpCircle />} currency={settings.currency} />
        <Summary title="Total Expense" value={stats.totalExpense} icon={<FiArrowDownCircle />} currency={settings.currency} />
        <Summary title="Remaining Balance" value={stats.balance} icon={<FiDollarSign />} currency={settings.currency} />
        <Summary title="Monthly Budget" value={budget?.amount || 0} icon={<FiTarget />} currency={settings.currency} />
        <Summary title="Monthly Spending" value={stats.monthExpenses} icon={<FiTrendingUp />} currency={settings.currency} />
        <Summary title="Savings" value={stats.savings} icon={<FiDollarSign />} currency={settings.currency} />
      </section>
      <section className="dashboard-grid">
        <Card className={`budget-status ${alertClass}`}>
          <h2>Budget Status</h2>
          <div className="progress"><span style={{ width: `${usedPercent}%` }} /></div>
          <p>{usedPercent}% used. {formatCurrency((budget?.amount || 0) - stats.monthExpenses, settings.currency)} remaining.</p>
        </Card>
        <Card><h2>Expense Distribution</h2><div className="chart-box"><PieChart items={expenses} /></div></Card>
        <Card><h2>Monthly Expense</h2><div className="chart-box"><MonthlyBarChart items={expenses} /></div></Card>
        <Card><h2>Weekly Spending</h2><div className="chart-box"><WeeklyLineChart items={expenses} /></div></Card>
        <Card className="activity-card"><h2>Recent Transactions</h2>{recent.map((item) => <div className="activity" key={`${item.type}-${item.id}`}><span>{item.title}<small>{item.type} • {item.category}</small></span><strong>{formatCurrency(item.amount, settings.currency)}</strong></div>)}</Card>
        <Card className="activity-card"><h2>Recent Activity</h2><p>Dashboard refreshed with local data, charts, alerts, and latest transactions.</p><p>Expense tracking is ready for daily use.</p></Card>
      </section>
      <Modal open={modal === 'expense'} title="Quick Add Expense" onClose={() => setModal(null)}><TransactionForm categories={categories} onCancel={() => setModal(null)} onSubmit={(data) => { addExpense(data); setModal(null); }} submitLabel="Add Expense" /></Modal>
      <Modal open={modal === 'income'} title="Quick Add Income" onClose={() => setModal(null)}><TransactionForm categories={incomeCategories} onCancel={() => setModal(null)} onSubmit={(data) => { addIncome(data); setModal(null); }} submitLabel="Add Income" /></Modal>
    </div>
  );
}

function Summary({ title, value, icon, currency }) {
  return <Card className="summary-card"><div className="summary-icon">{icon}</div><span>{title}</span><strong>{formatCurrency(value, currency)}</strong></Card>;
}
