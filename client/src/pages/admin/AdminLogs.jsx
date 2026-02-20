import { useState, useEffect } from 'react';
import { admin as adminApi } from '../../services/api';

export default function AdminLogs() {
  const [logs, setLogs] = useState([]);
  const [tab, setTab] = useState('audit');

  useEffect(() => {
    const load = () => {
      if (tab === 'audit') adminApi.getAuditLogs?.().then(setLogs).catch(() => setLogs([]));
      if (tab === 'orders') adminApi.getOrderLogs?.().then(setLogs).catch(() => setLogs([]));
      if (tab === 'trades') adminApi.getTradeLogs?.().then(setLogs).catch(() => setLogs([]));
    };
    load();
  }, [tab]);

  return (
    <div className="admin-logs">
      <h1>Logs & Audit</h1>
      <div className="tabs">
        <button className={tab === 'audit' ? 'active' : ''} onClick={() => setTab('audit')}>Audit</button>
        <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>Orders</button>
        <button className={tab === 'trades' ? 'active' : ''} onClick={() => setTab('trades')}>Trades</button>
      </div>
      <div className="log-list">
        {logs.slice(0, 50).map((l) => (
          <div key={l._id} className="log-row">
            <span>{new Date(l.createdAt).toLocaleString()}</span>
            <span>{l.action || l.symbol || l.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
