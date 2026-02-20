import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminApi.getStats().then(setStats).catch(console.error);
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="admin-dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card"><span className="val">{stats.users}</span><span className="label">Traders</span></div>
        <div className="stat-card"><span className="val">{stats.instruments}</span><span className="label">Instruments</span></div>
        <div className="stat-card"><span className="val">{stats.openOrders}</span><span className="label">Open Orders</span></div>
        <div className="stat-card"><span className="val">{stats.totalTrades}</span><span className="label">Total Trades</span></div>
        <div className="stat-card"><span className={`val status ${stats.marketStatus}`}>{stats.marketStatus}</span><span className="label">Market</span></div>
      </div>
    </div>
  );
}
