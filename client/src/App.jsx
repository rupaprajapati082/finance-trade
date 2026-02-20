import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { authService } from './services/authService';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import MarketControl from './pages/admin/MarketControl';
import VolatilityControl from './pages/admin/VolatilityControl';
import BotControl from './pages/admin/BotControl';
import RiskSettings from './pages/admin/RiskSettings';
import LiveMonitoring from './pages/admin/LiveMonitoring';
import AdminLogs from './pages/admin/AdminLogs';

import TraderLogin from './pages/trader/TraderLogin';
import TraderLayout from './pages/trader/TraderLayout';
import TraderDashboard from './pages/trader/TraderDashboard';
import Trade from './pages/trader/Trade';
import OrderBookPage from './pages/trader/OrderBookPage';
import Portfolio from './pages/trader/Portfolio';
import Risk from './pages/trader/Risk';
import TradeHistory from './pages/trader/TradeHistory';
import MarketNews from './pages/trader/MarketNews';
import Replay from './pages/trader/Replay';

import ViewerLayout from './pages/viewer/ViewerLayout';
import MarketView from './pages/viewer/MarketView';
import Charts from './pages/viewer/Charts';
import History from './pages/viewer/History';
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Faq from './pages/Faq';
import Reviews from './pages/Reviews';

const getStoredUser = () => {
  try {
    const u = JSON.parse(localStorage.getItem('user'));
    const t = localStorage.getItem('token');
    if (u && t) return { ...u, token: t };
  } catch {}
  return null;
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getStoredUser());
    setLoading(false);
  }, []);

  useEffect(() => {
    const clsAdmin = 'theme-admin';
    const clsTrader = 'theme-trader';
    document.body.classList.remove(clsAdmin, clsTrader);
    if (user?.role === 'admin') document.body.classList.add(clsAdmin);
    if (user?.role === 'trader') document.body.classList.add(clsTrader);
    return () => {
      document.body.classList.remove(clsAdmin, clsTrader);
    };
  }, [user]);

  const onLogin = (u, token) => {
    const payload = u ? { ...u, token } : null;
    setUser(payload);
    if (payload) {
      localStorage.setItem('user', JSON.stringify(payload));
      localStorage.setItem('token', token || payload.token);
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <Routes>
      <Route path="/login" element={<TraderLogin onLogin={onLogin} />} />

      <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout user={user} onLogout={() => onLogin(null)} /> : <Navigate to="/login" />}>
        <Route index element={<AdminDashboard />} />
        <Route path="market" element={<MarketControl />} />
        <Route path="volatility" element={<VolatilityControl />} />
        <Route path="bots" element={<BotControl />} />
        <Route path="risk" element={<RiskSettings />} />
        <Route path="monitoring" element={<LiveMonitoring />} />
        <Route path="logs" element={<AdminLogs />} />
      </Route>

      <Route path="/trader" element={user?.role === 'trader' ? <TraderLayout user={user} onLogout={() => onLogin(null)} /> : <Navigate to="/login" />}>
        <Route index element={<TraderDashboard />} />
        <Route path="trade" element={<Trade />} />
        <Route path="orderbook" element={<OrderBookPage />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="risk" element={<Risk />} />
        <Route path="history" element={<TradeHistory />} />
        <Route path="news" element={<MarketNews />} />
        <Route path="replay" element={<Replay />} />
      </Route>

      <Route path="/viewer" element={<ViewerLayout />}>
        <Route index element={<MarketView />} />
        <Route path="charts" element={<Charts />} />
        <Route path="history" element={<History />} />
      </Route>

      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/reviews" element={<Reviews />} />

      <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/trader'} /> : <Home />} />
    </Routes>
  );
}
