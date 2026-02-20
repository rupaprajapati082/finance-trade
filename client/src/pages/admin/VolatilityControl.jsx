import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function VolatilityControl() {
  const [config, setConfig] = useState(null);
  const [injections, setInjections] = useState([]);

  useEffect(() => {
    adminApi.getConfig().then(setConfig).catch(console.error);
    adminApi.getLiquidityInjections?.().then(setInjections).catch(() => setInjections([]));
  }, []);

  const update = async (body) => {
    try {
      const c = await adminApi.patchConfig(body);
      setConfig(c);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="volatility-control">
      <h1>Volatility & Liquidity</h1>
      {config && (
        <div className="params">
          <label>Volatility: <input type="number" step="0.1" value={config.volatilityMultiplier} onChange={(e) => update({ volatilityMultiplier: +e.target.value })} /></label>
          <label>Liquidity: <input type="number" step="0.1" value={config.liquidityMultiplier} onChange={(e) => update({ liquidityMultiplier: +e.target.value })} /></label>
          <label>Spread: <input type="number" step="0.001" value={config.spreadControl} onChange={(e) => update({ spreadControl: +e.target.value })} /></label>
        </div>
      )}
      <h3>Liquidity Injections</h3>
      <p className="muted">{injections.length} active</p>
    </div>
  );
}
