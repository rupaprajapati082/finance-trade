import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function MarketControl() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    adminApi.getConfig().then(setConfig).catch(console.error);
  }, []);

  const update = async (body) => {
    try {
      const c = await adminApi.patchConfig(body);
      setConfig(c);
    } catch (e) {
      console.error(e);
    }
  };

  if (!config) return <div>Loading...</div>;

  return (
    <div className="market-control">
      <h1>Market Control</h1>
      <div className="actions">
        <button onClick={() => update({ status: 'running', marketOpen: true })} disabled={config.status === 'running'}>Open</button>
        <button onClick={() => update({ status: 'halted', circuitBreakerActive: true })}>Halt</button>
        <button onClick={() => update({ status: 'stopped', marketOpen: false })} disabled={config.status === 'stopped'}>Close</button>
      </div>
      <div className="config">
        <label>Volatility: <select value={config.volatilityLevel} onChange={(e) => update({ volatilityLevel: e.target.value })}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="extreme">Extreme</option>
        </select></label>
      </div>
    </div>
  );
}
