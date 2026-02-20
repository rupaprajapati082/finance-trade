import { useState, useEffect } from 'react';
import { trader } from '../../api';

export default function Trades({ user }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    trader.getTrades().then(setList);
  }, []);

  const uid = user?.id || user?._id;

  return (
    <div className="trades">
      <h1>Trade History</h1>
      <table>
        <thead>
          <tr><th>Time</th><th>Symbol</th><th>Side</th><th>Qty</th><th>Price</th></tr>
        </thead>
        <tbody>
          {list.map((t) => {
            const isBuy = (t.buyerId?._id || t.buyerId)?.toString?.() === uid?.toString?.();
            return (
              <tr key={t._id}>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
                <td className="mono">{t.symbol}</td>
                <td className={isBuy ? 'up' : 'down'}>{isBuy ? 'Buy' : 'Sell'}</td>
                <td>{t.quantity}</td>
                <td className="mono">₹{t.price?.toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!list.length && <p>No trades</p>}
      <style>{`
        .trades h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 0.6rem; text-align: left; border-bottom: 1px solid var(--border); }
        th { color: var(--muted); font-size: 0.9rem; }
      `}</style>
    </div>
  );
}
