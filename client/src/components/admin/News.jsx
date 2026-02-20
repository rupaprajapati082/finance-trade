import { useState, useEffect } from 'react';
import { admin } from '../../api';

export default function News() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [form, setForm] = useState({ title: '', description: '', type: 'neutral', symbol: '', impact: 0 });

  const load = async () => {
    try {
      const data = await admin.getNews();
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
      await admin.addNews(form);
      setForm({ title: '', description: '', type: 'neutral', symbol: '', impact: 0 });
      load();
    } catch (e) {
      setErr(e.message);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="news">
      <h1>News Events</h1>
      {err && <div className="err">{err}</div>}
      <form onSubmit={add} className="add-form">
        <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="positive">Positive</option>
          <option value="negative">Negative</option>
          <option value="neutral">Neutral</option>
        </select>
        <input placeholder="Symbol (optional)" value={form.symbol} onChange={(e) => setForm({ ...form, symbol: e.target.value })} />
        <button type="submit">Add News</button>
      </form>
      <div className="list">
        {list.map((n) => (
          <div key={n._id} className="news-item">
            <span className={`type ${n.type}`}>{n.type}</span>
            <span className="title">{n.title}</span>
            {n.symbol && <span className="mono">{n.symbol}</span>}
          </div>
        ))}
      </div>
      <style>{`
        .news h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        .add-form { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .add-form input, .add-form select { padding: 0.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); color: var(--text); }
        .add-form button { padding: 0.5rem 1rem; background: var(--accent); color: #fff; border: none; border-radius: 6px; }
        .news-item { display: flex; gap: 0.75rem; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid var(--border); }
        .news-item .type { font-size: 0.75rem; text-transform: uppercase; padding: 0.2rem 0.4rem; border-radius: 4px; }
        .news-item .type.positive { background: rgba(63,185,80,0.2); color: var(--green); }
        .news-item .type.negative { background: rgba(248,81,73,0.2); color: var(--red); }
        .news-item .type.neutral { background: rgba(139,148,158,0.2); color: var(--muted); }
      `}</style>
    </div>
  );
}
