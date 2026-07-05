import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { groupByCategory, monthlyTotals, weeklyTotals } from '../../utils/analytics.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, Legend, LinearScale, LineElement, PointElement, Tooltip);

const palette = ['#0F766E', '#14B8A6', '#22C55E', '#F59E0B', '#EF4444', '#6366F1', '#06B6D4', '#84CC16', '#64748B'];
const options = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } };

export function PieChart({ items }) {
  const grouped = groupByCategory(items);
  return <Pie options={options} data={{ labels: Object.keys(grouped), datasets: [{ data: Object.values(grouped), backgroundColor: palette }] }} />;
}

export function MonthlyBarChart({ items }) {
  const totals = monthlyTotals(items);
  return <Bar options={options} data={{ labels: totals.map((x) => x.label), datasets: [{ label: 'Expenses', data: totals.map((x) => x.total), backgroundColor: '#14B8A6', borderRadius: 8 }] }} />;
}

export function WeeklyLineChart({ items }) {
  const totals = weeklyTotals(items);
  return <Line options={options} data={{ labels: totals.map((x) => x.label), datasets: [{ label: 'Weekly spending', data: totals.map((x) => x.total), borderColor: '#0F766E', backgroundColor: '#0F766E', tension: 0.35 }] }} />;
}

export function IncomeVsExpenseChart({ income, expenses }) {
  return <Bar options={options} data={{ labels: ['Income', 'Expense'], datasets: [{ label: 'Amount', data: [income, expenses], backgroundColor: ['#22C55E', '#EF4444'], borderRadius: 8 }] }} />;
}
