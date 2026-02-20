import { useState, useEffect } from 'react';
import { admin } from '../../api';

export default function Traders() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    admin.getTraders().then(setList).finally(() => setLoading(false));
  }, []);

  const updateBalance = async (id, balance) => {
    try {
      await admin.patchTraderBalance(id, +balance);
      setList((prev) => prev.map((t) => (t._id === id ? { ...t, balance: +balance } : t)));
    } catch {}
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="traders">
      <h1>Traders</h1>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Balance</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {list.map((t) => (
            <tr key={t._id}>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td className="mono">{t.balance?.toLocaleString()}</td>
              <td>
                <input type="number" defaultValue={t.balance} onBlur={(e) => updateBalance(t._id, e.target.value)} style={{ width: 100 }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <style>{`
        .traders h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 0.6rem; text-align: left; border-bottom: 1px solid var(--border); }
        th { color: var(--muted); font-size: 0.9rem; }
        td input { padding: 0.35rem; border: 1px solid var(--border); border-radius: 4px; background: var(--bg); color: var(--text); }
      `}</style>
    </div>
  );
}
