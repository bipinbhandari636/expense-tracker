import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from '../components/common/Button.jsx';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={(e) => { e.preventDefault(); toast.success('Password reset UI submitted.'); }}>
        <h1>Reset password</h1>
        <p>Enter your email to simulate a password reset request.</p>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <Button>Send Reset Link</Button>
        <div className="auth-links"><Link to="/login">Back to login</Link></div>
      </form>
    </main>
  );
}
