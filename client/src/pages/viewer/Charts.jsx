import { useState, useEffect } from 'react';
import CandleChart from '../../components/charts/CandleChart';

export default function Charts() {
  const [symbol, setSymbol] = useState('AAPL');
  const [data, setData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    fetch(`/api/trader/candlesticks/${symbol}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData([]));
  }, [symbol]);

  return (
    <div className="charts-page">
      <h1>Charts</h1>
      <select value={symbol} onChange={(e) => setSymbol(e.target.value)}>
        <option value="AAPL">AAPL</option>
        <option value="GOOGL">GOOGL</option>
        <option value="MSFT">MSFT</option>
      </select>
      <CandleChart data={data} />
    </div>
  );
}
