import { useState, useEffect } from 'react';
import { trader } from '../../api';

export default function Portfolio() {
  const [data, setData] = useState(null);

  useEffect(() => {
    trader.getPortfolio().then(setData);
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div className="portfolio">
      <h1>Portfolio</h1>
      <div className="summary">
        <div className="card">
          <span className="label">Cash Balance</span>
          <span className="val mono">₹{data.balance?.toLocaleString()}</span>
        </div>
        <div className="card">
          <span className="label">Total Equity</span>
          <span className="val mono">₹{data.totalEquity?.toLocaleString()}</span>
        </div>
      </div>
      <h3>Positions</h3>
      <table>
        <thead>
          <tr><th>Symbol</th><th>Qty</th><th>Avg Cost</th><th>Current</th><th>P&L</th></tr>
        </thead>
        <tbody>
          {data.positions?.length ? data.positions.map((p) => {
            const curr = p.instrumentId?.currentPrice || p.avgCost;
            const pl = (curr - p.avgCost) * p.quantity;
            return (
              <tr key={p._id}>
                <td className="mono">{p.symbol}</td>
                <td>{p.quantity}</td>
                <td className="mono">₹{p.avgCost?.toFixed(2)}</td>
                <td className="mono">₹{curr?.toFixed(2)}</td>
                <td className={pl >= 0 ? 'up' : 'down'}>₹{pl?.toFixed(2)}</td>
              </tr>
            );
          }) : (
            <tr><td colSpan={5}>No positions</td></tr>
          )}
        </tbody>
      </table>
      <style>{`
        .portfolio h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .portfolio h3 { font-size: 1rem; margin: 1.5rem 0 0.75rem; color: var(--muted); }
        .summary { display: flex; gap: 1rem; margin-bottom: 1rem; }
        .card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 1rem 1.5rem; }
        .card .label { font-size: 0.9rem; color: var(--muted); display: block; }
        .card .val { font-size: 1.25rem; font-weight: 600; }
        table { width: 100%; border-collapse: collapse; max-width: 600px; }
        th, td { padding: 0.6rem; text-align: left; border-bottom: 1px solid var(--border); }
        th { color: var(--muted); font-size: 0.9rem; }
      `}</style>
    </div>
  );
}
