import { useMemo } from 'react';

export default function CandleChart({ data = [], height = 300 }) {
  const { candles, minPrice, maxPrice, width } = useMemo(() => {
    if (!data.length) return { candles: [], minPrice: 0, maxPrice: 100, width: 400 };
    const prices = data.flatMap((c) => [c.open, c.high, c.low, c.close]);
    const min = Math.min(...prices) * 0.998;
    const max = Math.max(...prices) * 1.002;
    const range = max - min || 1;
    return {
      candles: data.map((c, i) => ({
        ...c,
        x: (i / (data.length - 1 || 1)) * 350,
        openY: height - ((c.open - min) / range) * (height - 20),
        highY: height - ((c.high - min) / range) * (height - 20),
        lowY: height - ((c.low - min) / range) * (height - 20),
        closeY: height - ((c.close - min) / range) * (height - 20),
        w: 8,
      })),
      minPrice: min,
      maxPrice: max,
      width: 400,
    };
  }, [data, height]);

  if (!data.length) {
    return <div className="candle-chart empty" style={{ height }}>No data</div>;
  }

  return (
    <div className="candle-chart" style={{ width, height }}>
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        {candles.map((c, i) => (
          <g key={i}>
            <line x1={c.x} y1={c.highY} x2={c.x} y2={c.lowY} stroke={c.close >= c.open ? 'var(--green)' : 'var(--red)'} strokeWidth="1" />
            <rect x={c.x - c.w / 2} y={Math.min(c.openY, c.closeY)} width={c.w} height={Math.abs(c.closeY - c.openY) || 2} fill={c.close >= c.open ? 'var(--green)' : 'var(--red)'} />
          </g>
        ))}
      </svg>
      <div className="price-axis">
        <span>{maxPrice?.toFixed(2)}</span>
        <span>{minPrice?.toFixed(2)}</span>
      </div>
    </div>
  );
}
