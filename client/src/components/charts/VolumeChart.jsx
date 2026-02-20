import { useMemo } from 'react';

export default function VolumeChart({ data = [], height = 120 }) {
  const bars = useMemo(() => {
    if (!data.length) return [];
    const max = Math.max(...data.map((d) => d.volume || 0), 1);
    return data.map((d, i) => ({
      ...d,
      h: ((d.volume || 0) / max) * (height - 20),
    }));
  }, [data, height]);

  if (!data.length) return <div className="volume-chart empty" style={{ height }}>No volume data</div>;

  return (
    <div className="volume-chart" style={{ height }}>
      {bars.map((b, i) => (
        <div
          key={i}
          className="bar"
          style={{
            height: `${b.h}px`,
            backgroundColor: b.close >= (b.open || b.close) ? 'rgba(63,185,80,0.5)' : 'rgba(248,81,73,0.5)',
          }}
          title={`Vol: ${(b.volume || 0).toLocaleString()}`}
        />
      ))}
    </div>
  );
}
