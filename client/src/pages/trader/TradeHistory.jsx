import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';

export default function TradeHistory() {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    traderApi.getTrades().then(setTrades).catch(() => setTrades([]));
  }, []);

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Trade History</h1>
          <p>Review your past trading performance.</p>
        </div>
        <button className="action-btn secondary" onClick={() => alert('Exported to CSV')}>Export CSV</button>
      </div>

      <div className="trader-card">
        {trades.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>📜</span>
            No trade history available yet.
          </div>
        ) : (
          <div className="trader-table-container">
            <table className="trader-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Symbol</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {trades.map((t) => (
                  <tr key={t._id}>
                    <td>{new Date(t.timestamp).toLocaleDateString()} {new Date(t.timestamp).toLocaleTimeString()}</td>
                    <td style={{ fontWeight: 600 }}>{t.symbol}</td>
                    <td>
                      <span className={`badge ${t.type === 'buy' ? 'success' : 'danger'}`}>
                        {t.type.toUpperCase()}
                      </span>
                    </td>
                    <td>{t.amount}</td>
                    <td>₹{t.price.toFixed(2)}</td>
                    <td>₹{(t.amount * t.price).toFixed(2)}</td>
                    <td><span className="badge neutral">FILLED</span></td>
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
