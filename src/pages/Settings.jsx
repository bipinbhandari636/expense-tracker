import { FiSave } from 'react-icons/fi';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { useTheme } from '../context/AppProviders.jsx';

export default function Settings() {
  const { settings, updateSettings } = useTheme();
  const set = (key, value) => updateSettings({ [key]: value });
  return (
    <div className="page">
      <div className="page-header"><div><p>Preferences</p><h1>Settings</h1></div><Button icon={<FiSave />} onClick={() => updateSettings(settings)}>Save Settings</Button></div>
      <section className="settings-grid">
        <Card hover={false}><h2>Theme</h2><div className="segmented">{['light', 'dark', 'system'].map((theme) => <button className={settings.theme === theme ? 'active' : ''} key={theme} onClick={() => set('theme', theme)}>{theme}</button>)}</div></Card>
        <Card hover={false}><h2>Currency</h2><select value={settings.currency} onChange={(e) => set('currency', e.target.value)}>{['USD', 'NPR', 'INR', 'EUR'].map((currency) => <option key={currency}>{currency}</option>)}</select></Card>
        <Card hover={false}><h2>Language</h2><select value={settings.language} onChange={(e) => set('language', e.target.value)}>{['English', 'Nepali', 'Hindi'].map((language) => <option key={language}>{language}</option>)}</select></Card>
        <Card hover={false}><h2>Notifications</h2><label className="toggle"><input type="checkbox" checked={settings.notificationsEnabled} onChange={(e) => set('notificationsEnabled', e.target.checked)} /><span /> Enable notifications</label></Card>
      </section>
    </div>
  );
}
