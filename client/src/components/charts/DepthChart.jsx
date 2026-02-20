import { useMemo } from 'react';

export default function DepthChart({ bids = [], asks = [], height = 200 }) {
  const { bidBars, askBars, maxVol } = useMemo(() => {
    const bVol = bids.reduce((s, b) => s + (b.quantity || 0), 0);
    const aVol = asks.reduce((s, a) => s + (a.quantity || 0), 0);
    const max = Math.max(bVol, aVol, 1);
    return {
      bidBars: bids.slice(0, 15).map((b, i) => ({
        ...b,
        w: ((b.quantity || 0) / max) * 150,
      })),
      askBars: asks.slice(0, 15).map((a, i) => ({
        ...a,
        w: ((a.quantity || 0) / max) * 150,
      })),
      maxVol: max,
    };
  }, [bids, asks]);

  return (
    <div className="depth-chart">
      <div className="bids">
        <span className="label">Bids</span>
        {bidBars.map((b, i) => (
          <div key={i} className="row">
            <span className="qty">{(b.quantity || 0).toLocaleString()}</span>
            <span className="bar" style={{ width: `${b.w}px` }} />
            <span className="price mono">{b.price?.toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="asks">
        <span className="label">Asks</span>
        {askBars.map((a, i) => (
          <div key={i} className="row">
            <span className="qty">{(a.quantity || 0).toLocaleString()}</span>
            <span className="bar ask" style={{ width: `${a.w}px` }} />
            <span className="price mono">{a.price?.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
