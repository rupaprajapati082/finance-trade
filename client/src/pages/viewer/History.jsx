import { useState, useEffect } from 'react';

export default function History() {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    fetch('/api/trader/recent-trades', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setTrades)
      .catch(() => setTrades([]));
  }, []);

  return (
    <div className="history-page">
      <h1>Recent Trades</h1>
      <table>
        <thead><tr><th>Time</th><th>Symbol</th><th>Price</th><th>Qty</th></tr></thead>
        <tbody>
          {trades.map((t) => (
            <tr key={t._id}>
              <td>{new Date(t.createdAt).toLocaleTimeString()}</td>
              <td className="mono">{t.symbol}</td>
              <td>₹{t.price?.toFixed(2)}</td>
              <td>{t.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
