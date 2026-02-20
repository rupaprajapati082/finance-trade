export default function OrderBook({ bids = [], asks = [] }) {
  return (
    <div className="order-book">
      <div className="header">
        <span>Price</span>
        <span>Qty</span>
      </div>
      <div className="asks">
        {asks.slice(0, 10).map((a, i) => (
          <div key={i} className="row ask">
            <span className="mono">{a.price?.toFixed(2)}</span>
            <span>{(a.quantity || 0).toLocaleString()}</span>
          </div>
        ))}
      </div>
      <div className="spread">—</div>
      <div className="bids">
        {bids.slice(0, 10).map((b, i) => (
          <div key={i} className="row bid">
            <span className="mono">{b.price?.toFixed(2)}</span>
            <span>{(b.quantity || 0).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
