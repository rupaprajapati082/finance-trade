import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';
import './TraderCommon.css';

export default function Portfolio({ user }) {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    traderApi.getPositions().then(setPositions).catch(() => setPositions([]));
  }, []);

  const totalValue = positions.reduce((acc, p) => acc + (p.amount * p.currentPrice), 0);
  const totalPnL = positions.reduce((acc, p) => acc + p.pnl, 0);

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Portfolio</h1>
          <p>Track your holdings and performance.</p>
        </div>
        <div>
          <button className="action-btn primary">
            <span>Deposit Funds</span>
          </button>
        </div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', marginBottom: '2rem', display: 'grid', gap: '1.5rem' }}>
        <div className="trader-card">
          <span className="trader-form-label">Total Asset Value</span>
          <div className="stat-value">₹{totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
        </div>
        <div className="trader-card">
          <span className="trader-form-label">Unrealized P&L</span>
          <div className="stat-value" style={{ color: totalPnL >= 0 ? '#16a34a' : '#dc2626' }}>
            {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="trader-card">
          <span className="trader-form-label">Available Cash</span>
          <div className="stat-value">₹{user?.balance?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
        </div>
      </div>

      <div className="trader-card">
        <h3 className="trader-form-label" style={{ marginBottom: '1rem' }}>Open Positions</h3>
        {positions.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            No open positions found.
          </div>
        ) : (
          <div className="trader-table-container">
            <table className="trader-table">
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Amount</th>
                  <th>Avg. Entry</th>
                  <th>Current Price</th>
                  <th>Value</th>
                  <th>P&L</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((p) => (
                  <tr key={p.symbol}>
                    <td>
                      <span style={{ fontWeight: 600 }}>{p.symbol}</span>
                    </td>
                    <td>{p.amount}</td>
                    <td>₹{p.averageEntryPrice.toFixed(2)}</td>
                    <td>₹{p.currentPrice.toFixed(2)}</td>
                    <td>₹{(p.amount * p.currentPrice).toFixed(2)}</td>
                    <td>
                      <span className={`badge ${p.pnl >= 0 ? 'success' : 'danger'}`}>
                        {p.pnl >= 0 ? '+' : ''}₹{p.pnl.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
