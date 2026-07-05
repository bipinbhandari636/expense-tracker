import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBell, FiMenu, FiMoon, FiSearch, FiSun, FiUser } from 'react-icons/fi';
import { useNotifications, useProfile, useTheme } from '../../context/AppProviders.jsx';

export default function TopNavbar({ onMenu }) {
  const { settings, toggleTheme } = useTheme();
  const { notifications, dismiss, markAllRead } = useNotifications();
  const { profile } = useProfile();
  const [open, setOpen] = useState(false);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <header className="topbar">
      <button className="icon-btn mobile-menu" onClick={onMenu} aria-label="Open menu"><FiMenu /></button>
      <label className="global-search"><FiSearch /><input placeholder="Search dashboard" aria-label="Search dashboard" /></label>
      <div className="top-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{settings.theme === 'dark' ? <FiSun /> : <FiMoon />}</button>
        <div className="notification-wrap">
          <button className="icon-btn" onClick={() => setOpen(!open)} aria-label="Open notifications">
            <FiBell />{unread > 0 && <span className="badge">{unread}</span>}
          </button>
          {open && (
            <div className="dropdown notification-menu">
              <div className="dropdown-title"><strong>Notifications</strong><button onClick={markAllRead}>Mark read</button></div>
              {notifications.length === 0 ? <p>No notifications.</p> : notifications.map((item) => (
                <div className={`note ${item.type}`} key={item.id}>
                  <span>{item.message}</span>
                  <button onClick={() => dismiss(item.id)}>Dismiss</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <Link to="/profile" className="profile-chip"><span className="avatar">{profile.avatar || <FiUser />}</span><span>{profile.username}</span></Link>
      </div>
    </header>
  );
}
