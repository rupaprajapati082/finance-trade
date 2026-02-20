import { useState, useEffect } from 'react';

export default function MarketView() {
  const [prices, setPrices] = useState([]);

  useEffect(() => {
    fetch('/api/health').then(() => fetch('/api/trader/dashboard', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }))
      .then((r) => r.ok ? r.json() : { prices: [] })
      .then((d) => setPrices(d.prices || []))
      .catch(() => setPrices([]));
  }, []);

  return (
    <div className="market-view">
      <h1>Market Overview</h1>
      <div className="prices">
        {prices.map((p) => (
          <div key={p.symbol} className="price-card">
            <span className="mono">{p.symbol}</span>
            <span>₹{p.price?.toFixed(2)}</span>
            <span className={parseFloat(p.change) >= 0 ? 'up' : 'down'}>{p.change}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
