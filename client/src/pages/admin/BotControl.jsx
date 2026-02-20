import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function BotControl() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    adminApi.getBotsConfig?.().then(setConfig).catch(() => setConfig({ enabled: false, aggressiveness: 0.5 }));
  }, []);

  const update = async (body) => {
    try {
      const c = await adminApi.patchBotsConfig?.(body);
      setConfig(c || { ...config, ...body });
    } catch (e) {
      setConfig((prev) => ({ ...prev, ...body }));
    }
  };

  return (
    <div className="bot-control">
      <h1>Bot Control</h1>
      <div className="toggle">
        <label>Enable Bots <input type="checkbox" checked={config?.enabled} onChange={(e) => update({ enabled: e.target.checked })} /></label>
      </div>
      <div className="params">
        <label>Aggressiveness: <input type="range" min="0" max="1" step="0.1" value={config?.aggressiveness ?? 0.5} onChange={(e) => update({ aggressiveness: +e.target.value })} /></label>
        <label>Volume Limit: <input type="number" value={config?.volumeLimit ?? 10000} onChange={(e) => update({ volumeLimit: +e.target.value })} /></label>
      </div>
    </div>
  );
}
