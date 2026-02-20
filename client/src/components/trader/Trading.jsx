import { useState, useEffect } from 'react';
import { trader } from '../../api';

export default function Trading({ user }) {
  const [instruments, setInstruments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [side, setSide] = useState('buy');
  const [type, setType] = useState('market');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    trader.getInstruments().then(setInstruments);
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setErr('');
    setLoading(true);
    try {
      const body = {
        symbol: selected.symbol,
        side,
        type,
        quantity: parseInt(quantity, 10) || 0,
      };
      if (type === 'limit') body.price = parseFloat(price) || 0;
      await trader.placeOrder(body);
      setQuantity('');
      setPrice('');
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="trading">
      <h1>Buy / Sell</h1>
      <div className="trading-grid">
        <div className="instrument-list">
          <h3>Instruments</h3>
          {instruments.map((i) => (
            <div
              key={i._id}
              className={`item ${selected?._id === i._id ? 'active' : ''}`}
              onClick={() => setSelected(i)}
            >
              <span className="mono">{i.symbol}</span>
              <span>₹{i.currentPrice?.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="order-form">
          {selected && (
            <h3>{selected.symbol} - {selected.name}</h3>
          )}
          <form onSubmit={placeOrder}>
            <div className="side-toggle">
              <button type="button" className={side === 'buy' ? 'active buy' : ''} onClick={() => setSide('buy')}>Buy</button>
              <button type="button" className={side === 'sell' ? 'active sell' : ''} onClick={() => setSide('sell')}>Sell</button>
            </div>
            <div>
              <label>Order Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="market">Market</option>
                <option value="limit">Limit</option>
              </select>
            </div>
            <div>
              <label>Quantity</label>
              <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
            </div>
            {type === 'limit' && (
              <div>
                <label>Price (₹)</label>
                <input type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} required={type === 'limit'} />
              </div>
            )}
            {selected && <div className="hint">Current: ₹{selected.currentPrice?.toFixed(2)}</div>}
            {err && <div className="err">{err}</div>}
            <button type="submit" disabled={loading || !selected}>Place Order</button>
          </form>
        </div>
      </div>
      <style>{`
        .trading h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .trading-grid { display: grid; grid-template-columns: 200px 1fr; gap: 2rem; max-width: 600px; }
        .instrument-list h3, .order-form h3 { font-size: 0.95rem; margin-bottom: 1rem; color: var(--muted); }
        .item { padding: 0.6rem; border: 1px solid var(--border); border-radius: 6px; margin-bottom: 0.5rem; cursor: pointer; display: flex; justify-content: space-between; }
        .item:hover, .item.active { border-color: var(--accent); background: rgba(88,166,255,0.1); }
        .order-form form { display: flex; flex-direction: column; gap: 1rem; }
        .side-toggle { display: flex; gap: 0.5rem; }
        .side-toggle button { flex: 1; padding: 0.6rem; border: 1px solid var(--border); border-radius: 6px; background: var(--card); color: var(--text); }
        .side-toggle button.buy.active { background: var(--green); border-color: var(--green); color: #fff; }
        .side-toggle button.sell.active { background: var(--red); border-color: var(--red); color: #fff; }
        .order-form label { display: block; font-size: 0.9rem; margin-bottom: 0.25rem; }
        .order-form input, .order-form select { padding: 0.6rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); color: var(--text); width: 100%; max-width: 200px; }
        .order-form button[type="submit"] { padding: 0.7rem; background: var(--accent); color: #fff; border: none; border-radius: 6px; font-weight: 600; max-width: 200px; }
        .order-form button:disabled { opacity: 0.6; cursor: not-allowed; }
        .hint { font-size: 0.85rem; color: var(--muted); }
      `}</style>
    </div>
  );
}
