import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';
import OrderBook from '../../components/trading/OrderBook';
import TradeTable from '../../components/trading/TradeTable';

export default function LiveMonitoring() {
  const [orderBook, setOrderBook] = useState({ bids: [], asks: [] });
  const [trades, setTrades] = useState([]);
  const [movers, setMovers] = useState({ gainers: [], losers: [] });

  useEffect(() => {
    const load = () => {
      adminApi.getOrderBook?.().then(setOrderBook).catch(() => {});
      adminApi.getTradeTape?.().then(setTrades).catch(() => setTrades([]));
      adminApi.getTopMovers?.().then(setMovers).catch(() => setMovers({ gainers: [], losers: [] }));
    };
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="live-monitoring">
      <h1>Live Monitoring</h1>
      <div className="grid">
        <div><h3>Order Book</h3><OrderBook bids={orderBook.bids} asks={orderBook.asks} /></div>
        <div><h3>Trade Tape</h3><TradeTable trades={trades} /></div>
        <div><h3>Top Gainers</h3>{movers.gainers?.slice(0, 5).map((g) => <div key={g.symbol}>{g.symbol} +{g.changePercent}%</div>)}</div>
        <div><h3>Top Losers</h3>{movers.losers?.slice(0, 5).map((l) => <div key={l.symbol}>{l.symbol} {l.changePercent}%</div>)}</div>
      </div>
    </div>
  );
}
