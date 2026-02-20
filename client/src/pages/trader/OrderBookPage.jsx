import { useState, useEffect } from 'react';
import { trader as traderApi } from '../../services/api';
import OrderBook from '../../components/trading/OrderBook';
import './TraderCommon.css';

export default function OrderBookPage() {
  const [instruments, setInstruments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] });

  useEffect(() => {
    traderApi.getInstruments().then((data) => {
      setInstruments(data);
      if (data.length > 0) setSelected(data[0]);
    });
  }, []);

  useEffect(() => {
    if (!selected?.symbol) return;
    traderApi.getOrderBook?.(selected.symbol).then(setOrderBook).catch(() => { });

    // Poll for updates every 2 seconds
    const interval = setInterval(() => {
      traderApi.getOrderBook?.(selected.symbol).then(setOrderBook).catch(() => { });
    }, 2000);
    return () => clearInterval(interval);
  }, [selected?.symbol]);

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Order Book</h1>
          <p>View deep market liquidity for all assets.</p>
        </div>
        <div className="instrument-selector" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {instruments.map((i) => (
            <button
              key={i._id}
              className={`action-btn ${selected?._id === i._id ? 'primary' : 'secondary'}`}
              onClick={() => setSelected(i)}
            >
              {i.symbol}
            </button>
          ))}
        </div>
      </div>

      <div className="trader-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h3 className="trader-form-label" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          {selected?.symbol} Depth
        </h3>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <OrderBook bids={orderBook.bids} asks={orderBook.asks} />
        </div>
      </div>
    </div>
  );
}
