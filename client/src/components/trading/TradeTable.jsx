export default function TradeTable({ trades = [] }) {
  return (
    <div className="trade-table">
      <div className="header">
        <span>Time</span>
        <span>Price</span>
        <span>Qty</span>
      </div>
      {trades.slice(0, 20).map((t, i) => (
        <div key={t._id || i} className="row">
          <span className="time">{new Date(t.createdAt).toLocaleTimeString()}</span>
          <span className="mono">{t.price?.toFixed(2)}</span>
          <span>{t.quantity}</span>
        </div>
      ))}
    </div>
  );
}
