import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLogIn } from 'react-icons/fi';
import { useAuth } from '../context/AppProviders.jsx';
import Button from '../components/common/Button.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'student@example.com', password: 'password' });
  const submit = (e) => {
    e.preventDefault();
    if (login(form.email, form.password)) navigate('/');
  };
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        <p>Track expenses, budgets, and reports from one clean dashboard.</p>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
        <Button icon={<FiLogIn />}>Login</Button>
        <div className="auth-links"><Link to="/register">Create account</Link><Link to="/forgot-password">Forgot password?</Link></div>
      </form>
    </main>
  );
}
