import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trader as traderApi } from '../../services/api';
import './TraderDashboard.css';

export default function TraderDashboard({ user }) {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    traderApi.getDashboard?.().then(setDashboard).catch(() => setDashboard({ prices: [] }));
  }, []);

  // Calculate total P&L (mock logic for now since we don't have position history easily accessible here yet)
  // In a real app, this would come from the backend dashboard stats
  const totalPnL = user?.balance ? (user.balance - 100000) : 0; // Assuming 100k starting balance for demo
  const pnlPercent = user?.balance ? ((totalPnL / 100000) * 100).toFixed(2) : 0;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Hello, {user?.name || 'Trader'} 👋</h1>
          <p>Here's what's happening with your portfolio today.</p>
        </div>
        <div className="header-actions">
          <button className="action-btn secondary" onClick={() => navigate('/trader/portfolio')}>
            <span>Deposit</span>
          </button>
          <button className="action-btn primary" onClick={() => navigate('/trader/trade')}>
            <span>+ New Trade</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card featured" onClick={() => navigate('/trader/portfolio')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Total Balance</span>
            <div className="stat-icon">💰</div>
          </div>
          <div className="stat-value">₹{user?.balance?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
          <div className="stat-change positive">
            <span>+2.5%</span> <span>this week</span>
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/trader/history')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Total P&L</span>
            <div className="stat-icon">📈</div>
          </div>
          <div className="stat-value" style={{ color: totalPnL >= 0 ? '#16a34a' : '#dc2626' }}>
            {totalPnL >= 0 ? '+' : ''}₹{Math.abs(totalPnL).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div className={`stat-change ${totalPnL >= 0 ? 'positive' : 'negative'}`}>
            {totalPnL >= 0 ? '▲' : '▼'} {Math.abs(pnlPercent)}%
          </div>
        </div>

        <div className="stat-card" onClick={() => navigate('/trader/portfolio')} style={{ cursor: 'pointer' }}>
          <div className="stat-header">
            <span className="stat-label">Open Positions</span>
            <div className="stat-icon">⚡</div>
          </div>
          <div className="stat-value">0</div>
          <span className="stat-label" style={{ marginTop: '0.5rem' }}>Active trades</span>
        </div>
      </div>

      {/* Market Overview */}
      <div className="section-title">
        <span>Live Market</span>
        <button onClick={() => navigate('/trader/orderbook')} className="view-all-link" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>View All Markets →</button>
      </div>

      <div className="market-grid">
        {(dashboard?.prices || []).map((p) => {
          const isUp = parseFloat(p.change) >= 0;
          return (
            <div
              key={p.symbol}
              className={`market-card ${isUp ? 'flash-up' : 'flash-down'}`}
              onClick={() => navigate(`/trader/trade?symbol=${p.symbol}`)}
            >
              <div className="ticker-info">
                <div className="ticker-icon">
                  {p.symbol.substring(0, 1)}
                </div>
                <div>
                  <span className="ticker-symbol">{p.symbol}</span>
                  <span className="ticker-name">Stock Name</span>
                </div>
              </div>
              <div className="price-info">
                <span className="current-price">₹{p.price?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                <span className={`price-change ${isUp ? 'up' : 'down'}`}>
                  {isUp ? '+' : ''}{p.change}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
