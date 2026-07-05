import { useState } from 'react';
import { FiSave, FiUser } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { useProfile } from '../context/AppProviders.jsx';

export default function Profile() {
  const { profile, updateProfile } = useProfile();
  const [form, setForm] = useState(profile);
  return (
    <div className="page">
      <div className="page-header"><div><p>User Profile</p><h1>Profile</h1></div><Button icon={<FiSave />} onClick={() => updateProfile(form)}>Save Profile</Button></div>
      <Card hover={false}>
        <div className="profile-hero"><div className="large-avatar">{form.avatar || <FiUser />}</div><div><h2>{form.username}</h2><p>{form.occupation}</p></div></div>
        <div className="form-grid">
          <label>Avatar Text<input value={form.avatar} onChange={(e) => setForm({ ...form, avatar: e.target.value.slice(0, 2).toUpperCase() })} /></label>
          <label>Username<input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></label>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Occupation<input value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })} /></label>
          <label>Monthly Income Goal<input type="number" value={form.monthlyIncomeGoal} onChange={(e) => setForm({ ...form, monthlyIncomeGoal: Number(e.target.value) })} /></label>
        </div>
      </Card>
    </div>
  );
}
