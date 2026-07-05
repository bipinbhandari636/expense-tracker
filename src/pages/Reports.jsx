import { useMemo, useState } from 'react';
import { FiDownload, FiFileText } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { IncomeVsExpenseChart, MonthlyBarChart, PieChart, WeeklyLineChart } from '../components/common/Charts.jsx';
import { useFinance, useNotifications, useTheme } from '../context/AppProviders.jsx';
import { filterByRange, groupByCategory, sumAmount } from '../utils/analytics.js';
import { exportCSV, exportPDF } from '../utils/exporters.js';
import { formatCurrency } from '../utils/formatters.js';

export default function Reports() {
  const { expenses, income } = useFinance();
  const { settings } = useTheme();
  const { notify } = useNotifications();
  const [range, setRange] = useState('month');
  const [custom, setCustom] = useState({ from: '', to: '' });
  const filteredExpenses = useMemo(() => filterByRange(expenses, range, custom), [expenses, range, custom]);
  const filteredIncome = useMemo(() => filterByRange(income, range, custom), [income, range, custom]);
  const expenseTotal = sumAmount(filteredExpenses);
  const incomeTotal = sumAmount(filteredIncome);
  const distribution = groupByCategory(filteredExpenses);
  const rows = [...filteredIncome.map((x) => ({ ...x, type: 'Income' })), ...filteredExpenses.map((x) => ({ ...x, type: 'Expense' }))];
  return (
    <div className="page">
      <div className="page-header"><div><p>Simple Reporting</p><h1>Reports</h1></div><div className="header-actions"><Button variant="ghost" icon={<FiDownload />} onClick={() => { exportCSV('finance-report.csv', rows); notify('Export completed.', 'success'); }}>CSV</Button><Button variant="ghost" icon={<FiFileText />} onClick={() => { exportPDF('finance-report.pdf', 'Finance Report', rows); notify('Export completed.', 'success'); }}>PDF</Button></div></div>
      <Card hover={false}><div className="filters report-filter"><select value={range} onChange={(e) => setRange(e.target.value)}><option value="today">Today</option><option value="week">This Week</option><option value="month">This Month</option><option value="year">This Year</option><option value="custom">Custom Date</option></select>{range === 'custom' && <><input type="date" value={custom.from} onChange={(e) => setCustom({ ...custom, from: e.target.value })} /><input type="date" value={custom.to} onChange={(e) => setCustom({ ...custom, to: e.target.value })} /></>}</div></Card>
      <section className="summary-grid compact">
        <Card className="summary-card"><span>Total Income</span><strong>{formatCurrency(incomeTotal, settings.currency)}</strong></Card>
        <Card className="summary-card"><span>Total Expense</span><strong>{formatCurrency(expenseTotal, settings.currency)}</strong></Card>
        <Card className="summary-card"><span>Net Balance</span><strong>{formatCurrency(incomeTotal - expenseTotal, settings.currency)}</strong></Card>
      </section>
      <section className="dashboard-grid">
        <Card><h2>Pie Chart</h2><div className="chart-box"><PieChart items={filteredExpenses} /></div></Card>
        <Card><h2>Monthly Bar Chart</h2><div className="chart-box"><MonthlyBarChart items={filteredExpenses} /></div></Card>
        <Card><h2>Weekly Line Chart</h2><div className="chart-box"><WeeklyLineChart items={filteredExpenses} /></div></Card>
        <Card><h2>Expense vs Income</h2><div className="chart-box"><IncomeVsExpenseChart income={incomeTotal} expenses={expenseTotal} /></div></Card>
        <Card className="wide" hover={false}><h2>Category Distribution</h2>{Object.entries(distribution).map(([category, total]) => <div className="activity" key={category}><span>{category}</span><strong>{formatCurrency(total, settings.currency)}</strong></div>)}</Card>
      </section>
    </div>
  );
}
