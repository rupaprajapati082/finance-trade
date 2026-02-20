import { Routes, Route, Link, Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Footer from '../../components/common/Footer';

const adminNav = [
  { path: '/admin', label: 'Dashboard' },
  { path: '/admin/market', label: 'Market Control' },
  { path: '/admin/volatility', label: 'Volatility' },
  { path: '/admin/bots', label: 'Bots' },
  { path: '/admin/risk', label: 'Risk' },
  { path: '/admin/monitoring', label: 'Monitoring' },
  { path: '/admin/logs', label: 'Logs' },
];

export default function AdminLayout({ user, onLogout }) {
  return (
    <div className="admin-layout">
      <Navbar user={user} onLogout={onLogout} />
      <div className="body">
        <Sidebar items={adminNav} />
        <main>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
