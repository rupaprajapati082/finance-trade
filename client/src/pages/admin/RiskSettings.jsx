import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function RiskSettings() {
  const [rules, setRules] = useState(null);

  useEffect(() => {
    adminApi.getMarginRules?.().then(setRules).catch(() => setRules({}));
  }, []);

  const update = async (body) => {
    try {
      const r = await adminApi.patchMarginRules?.(body);
      setRules(r || { ...rules, ...body });
    } catch (e) {
      setRules((prev) => ({ ...prev, ...body }));
    }
  };

  return (
    <div className="risk-settings">
      <h1>Risk & Margin</h1>
      {rules && (
        <div className="params">
          <label>Initial Margin %: <input type="number" value={rules.initialMarginPercent ?? 20} onChange={(e) => update({ initialMarginPercent: +e.target.value })} /></label>
          <label>Maintenance %: <input type="number" value={rules.maintenanceMarginPercent ?? 10} onChange={(e) => update({ maintenanceMarginPercent: +e.target.value })} /></label>
          <label>Max Leverage: <input type="number" value={rules.maxLeverage ?? 10} onChange={(e) => update({ maxLeverage: +e.target.value })} /></label>
        </div>
      )}
      <div className="kill-switch">
        <button className="danger" onClick={() => adminApi.killSwitch?.()}>Kill Switch (Emergency)</button>
      </div>
    </div>
  );
}
