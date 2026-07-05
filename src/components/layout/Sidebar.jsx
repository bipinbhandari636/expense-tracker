import { NavLink } from 'react-router-dom';
import { FiBarChart2, FiBriefcase, FiGrid, FiHelpCircle, FiHome, FiLogOut, FiPieChart, FiSettings, FiTag, FiTarget, FiTrendingUp, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AppProviders.jsx';

const links = [
  ['/', 'Dashboard', FiHome],
  ['/expenses', 'Expenses', FiTrendingUp],
  ['/income', 'Income', FiBriefcase],
  ['/categories', 'Categories', FiTag],
  ['/budget', 'Budget', FiTarget],
  ['/reports', 'Reports', FiBarChart2],
  ['/profile', 'Profile', FiUser],
  ['/settings', 'Settings', FiSettings],
  ['/help', 'Help', FiHelpCircle]
];

export default function Sidebar({ open, collapsed, setCollapsed }) {
  const { logout } = useAuth();
  return (
    <aside className={`sidebar ${open ? 'open' : ''} ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand">
        <FiPieChart />
        <div>
          <strong>SpendWise</strong>
          <span>Budget Manager</span>
        </div>
      </div>
      <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar"><FiGrid /></button>
      <nav>
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/'}>
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <button className="logout-btn" onClick={logout}><FiLogOut /><span>Logout</span></button>
    </aside>
  );
}
