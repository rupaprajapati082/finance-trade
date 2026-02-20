import { useState, useEffect } from 'react';
import { admin } from '../../api';

export default function MarketControl() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  const load = async () => {
    try {
      const c = await admin.getConfig();
      setConfig(c);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const update = async (body) => {
    try {
      setErr('');
      const c = await admin.patchConfig(body);
      setConfig(c);
    } catch (e) {
      setErr(e.message);
    }
  };

  const start = async () => { await admin.startMarket(); load(); };
  const pause = async () => { await admin.pauseMarket(); load(); };
  const stop = async () => { await admin.stopMarket(); load(); };

  if (loading || !config) return <div>Loading...</div>;

  return (
    <div className="market-control">
      <h1>Market Control</h1>
      {err && <div className="err">{err}</div>}
      <div className="status-card">
        <span className="label">Status</span>
        <span className={`status ${config.status}`}>{config.status}</span>
      </div>
      <div className="actions">
        <button onClick={start} disabled={config.status === 'running'} className="green">Start</button>
        <button onClick={pause} disabled={config.status !== 'running'}>Pause</button>
        <button onClick={stop} disabled={config.status === 'stopped'} className="red">Stop</button>
      </div>
      <div className="params">
        <div>
          <label>Volatility</label>
          <input type="number" step="0.1" min="0" value={config.volatilityMultiplier} onChange={(e) => update({ volatilityMultiplier: +e.target.value })} />
        </div>
        <div>
          <label>Liquidity</label>
          <input type="number" step="0.1" min="0" value={config.liquidityMultiplier} onChange={(e) => update({ liquidityMultiplier: +e.target.value })} />
        </div>
        <div>
          <label>Agents</label>
          <input type="number" min="0" value={config.agentCount} onChange={(e) => update({ agentCount: +e.target.value })} />
        </div>
      </div>
      <style>{`
        .market-control { max-width: 500px; }
        .market-control h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .status-card { background: var(--card); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; margin-bottom: 1rem; }
        .status-card .label { color: var(--muted); font-size: 0.9rem; }
        .status-card .status { display: block; font-size: 1.25rem; font-weight: 600; text-transform: capitalize; margin-top: 0.25rem; }
        .status.running { color: var(--green); }
        .status.paused { color: #d29922; }
        .status.stopped { color: var(--red); }
        .actions { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
        .actions button { padding: 0.5rem 1rem; border-radius: 6px; border: 1px solid var(--border); background: var(--card); color: var(--text); }
        .actions button:disabled { opacity: 0.5; cursor: not-allowed; }
        .actions button.green { background: var(--green); border-color: var(--green); color: #fff; }
        .actions button.red { background: var(--red); border-color: var(--red); color: #fff; }
        .params { display: flex; flex-direction: column; gap: 1rem; }
        .params label { display: block; font-size: 0.9rem; margin-bottom: 0.25rem; }
        .params input { padding: 0.5rem; width: 120px; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); color: var(--text); }
      `}</style>
    </div>
  );
}
