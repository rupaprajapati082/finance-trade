import { useState, useEffect } from 'react';
import { admin } from '../../api';

export default function Instruments() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({ symbol: '', name: '', basePrice: 100, volatility: 0.02, liquidity: 1000 });

  const load = async () => {
    try {
      const data = await admin.getInstruments();
      setList(data);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      setErr('');
      await admin.addInstrument(form);
      setForm({ symbol: '', name: '', basePrice: 100, volatility: 0.02, liquidity: 1000 });
      load();
    } catch (e) {
      setErr(e.message);
    }
  };

  const update = async (id, field, value) => {
    try {
      await admin.patchInstrument(id, { [field]: value });
      load();
    } catch (e) {
      setErr(e.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="instruments">
      <h1>Instruments</h1>
      {err && <div className="err">{err}</div>}
      <form onSubmit={add} className="add-form">
        <input placeholder="Symbol" value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value.toUpperCase() })} required />
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="number" placeholder="Base Price" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: +e.target.value })} />
        <button type="submit">Add</button>
      </form>
      <table>
        <thead>
          <tr><th>Symbol</th><th>Name</th><th>Price</th><th>Volatility</th><th>Liquidity</th><th>Status</th></tr>
        </thead>
        <tbody>
          {list.map((i) => (
            <tr key={i._id}>
              <td className="mono">{i.symbol}</td>
              <td>{i.name}</td>
              <td className="mono">{i.currentPrice?.toFixed(2)}</td>
              <td>{i.volatility}</td>
              <td>{i.liquidity}</td>
              <td>{i.isActive ? 'Active' : 'Inactive'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <style>{`
        .instruments h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .add-form { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .add-form input { padding: 0.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); color: var(--text); width: 120px; }
        .add-form button { padding: 0.5rem 1rem; background: var(--accent); color: #fff; border: none; border-radius: 6px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 0.6rem; text-align: left; border-bottom: 1px solid var(--border); }
        th { color: var(--muted); font-size: 0.9rem; font-weight: 500; }
      `}</style>
    </div>
  );
}
