import Card from '../components/common/Card.jsx';

export default function Help() {
  const faqs = [
    ['How is data saved?', 'All current data is saved in browser LocalStorage and can later be connected to Flask from services/api.js.'],
    ['Can I export reports?', 'Yes. Expenses, income, and reports can be exported as CSV or PDF.'],
    ['Do budget alerts work?', 'Yes. Budget status changes to safe, warning, or exceeded based on monthly spending.']
  ];
  return (
    <div className="page">
      <div className="page-header"><div><p>Support</p><h1>Help</h1></div></div>
      <section className="dashboard-grid">
        <Card hover={false}><h2>FAQs</h2>{faqs.map(([q, a]) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}</Card>
        <Card hover={false}><h2>Contact</h2><p>Email: support@example.com</p><p>Phone: +977 9800000000</p></Card>
        <Card hover={false}><h2>About Project</h2><p>Personal Expense Tracker & Budget Management System for BCA final project.</p><p>Version: 1.0.0</p></Card>
        <Card hover={false}><h2>Developer Information</h2><p>Built with React, Vite, Context API, Chart.js, Framer Motion, and CSS variables.</p></Card>
      </section>
    </div>
  );
}
