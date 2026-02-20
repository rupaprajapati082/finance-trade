import { useState, useEffect } from 'react';
import { admin } from '../../api';

export default function Stats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const s = await admin.getStats();
        setStats(s);
      } catch {}
    };
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);

  if (!stats) return <div>Loading...</div>;

  return (
    <div className="stats">
      <h1>Dashboard</h1>
      <div className="grid">
        <div className="card">
          <span className="val">{stats.users}</span>
          <span className="label">Traders</span>
        </div>
        <div className="card">
          <span className="val">{stats.instruments}</span>
          <span className="label">Instruments</span>
        </div>
        <div className="card">
          <span className="val">{stats.openOrders}</span>
          <span className="label">Open Orders</span>
        </div>
        <div className="card">
          <span className="val">{stats.totalTrades}</span>
          <span className="label">Total Trades</span>
        </div>
        <div className="card wide">
          <span className={`status ${stats.marketStatus}`}>{stats.marketStatus}</span>
          <span className="label">Market Status</span>
        </div>
      </div>
      <style>{`
        .stats h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 1rem; }
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 1.25rem; }
        .card.wide { grid-column: span 2; }
        .card .val, .card .status { font-size: 1.5rem; font-weight: 600; display: block; }
        .card .status.running { color: var(--green); }
        .card .status.paused { color: #d29922; }
        .card .status.stopped { color: var(--red); }
        .card .label { font-size: 0.9rem; color: var(--muted); }
      `}</style>
    </div>
  );
}
