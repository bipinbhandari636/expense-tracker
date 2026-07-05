import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import TopNavbar from './TopNavbar.jsx';

export default function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`app-shell ${collapsed ? 'is-collapsed' : ''}`}>
      <Sidebar open={menuOpen} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="main-shell">
        <TopNavbar onMenu={() => setMenuOpen((open) => !open)} />
        <main className="content" onClick={() => setMenuOpen(false)}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
