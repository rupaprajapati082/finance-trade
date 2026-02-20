import { Routes, Route, Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Footer from '../../components/common/Footer';

const traderNav = [
  { path: '/trader', label: 'Dashboard' },
  { path: '/trader/trade', label: 'Trade' },
  { path: '/trader/orderbook', label: 'Order Book' },
  { path: '/trader/portfolio', label: 'Portfolio' },
  { path: '/trader/risk', label: 'Risk' },
  { path: '/trader/history', label: 'History' },
  { path: '/trader/news', label: 'News' },
  { path: '/trader/replay', label: 'Replay' },
];

export default function TraderLayout({ user, onLogout }) {
  return (
    <div className="trader-layout">
      <Navbar user={user} onLogout={onLogout} />
      <div className="body">
        <Sidebar items={traderNav} />
        <main>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
