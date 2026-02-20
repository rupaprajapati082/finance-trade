import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trader as traderApi } from '../../services/api';
import OrderForm from '../../components/trading/OrderForm';
import OrderBook from '../../components/trading/OrderBook';
import TradeTable from '../../components/trading/TradeTable';
import CandleChart from '../../components/charts/CandleChart';
import './TraderCommon.css';

export default function Trade() {
  const [searchParams] = useSearchParams();
  const initialSymbol = searchParams.get('symbol');

  const [instruments, setInstruments] = useState([]);
  const [selected, setSelected] = useState(null);
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] });
  const [trades, setTrades] = useState([]);
  const [candles, setCandles] = useState([]);

  useEffect(() => {
    traderApi.getInstruments().then((data) => {
      setInstruments(data);
      if (data.length > 0) {
        const found = initialSymbol ? data.find(i => i.symbol === initialSymbol) : data[0];
        setSelected(found || data[0]);
      }
    });
  }, [initialSymbol]);

  useEffect(() => {
    if (!selected?.symbol) return;
    traderApi.getOrderBook?.(selected.symbol).then(setOrderBook).catch(() => { });
    traderApi.getRecentTrades?.(selected.symbol).then(setTrades).catch(() => setTrades([]));
    traderApi.getCandlesticks?.(selected.symbol).then(setCandles).catch(() => setCandles([]));
  }, [selected?.symbol]);

  const placeOrder = (body) => traderApi.placeOrder(body).then(() => {
    // Refresh data after trade
    if (selected?.symbol) {
      traderApi.getOrderBook?.(selected.symbol).then(setOrderBook).catch(() => { });
      traderApi.getRecentTrades?.(selected.symbol).then(setTrades).catch(() => { });
    }
  });

  return (
    <div className="trader-page-container">
      <div className="page-header">
        <div>
          <h1>Trade</h1>
          <p>Execute trades and monitor live market data.</p>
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

      <div className="trade-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1.5rem' }}>
        <div className="left-column" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Chart Section */}
          <div className="trader-card" style={{ height: '400px' }}>
            <h3 className="trader-form-label">{selected?.symbol} Chart</h3>
            <CandleChart data={candles} />
          </div>

          {/* Recent Trades */}
          <div className="trader-card">
            <h3 className="trader-form-label">Recent Trades</h3>
            <TradeTable trades={trades} />
          </div>
        </div>

        <div className="right-column" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Order Form */}
          <div className="trader-card">
            <h3 className="trader-form-label">Place Order</h3>
            <OrderForm
              symbol={selected?.symbol}
              currentPrice={selected?.currentPrice}
              onPlaceOrder={placeOrder}
            />
          </div>

          {/* Order Book */}
          <div className="trader-card">
            <h3 className="trader-form-label">Order Book</h3>
            <OrderBook bids={orderBook.bids} asks={orderBook.asks} />
          </div>
        </div>
      </div>

      {/* Mobile responsive fix */}
      <style>{`
        @media (max-width: 1024px) {
          .trade-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
