import { useState, useEffect } from 'react';
import { trader } from '../../api';

export default function Orders() {
  const [list, setList] = useState([]);

  const load = () => trader.getOrders().then(setList);
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    try {
      await trader.cancelOrder(id);
      load();
    } catch {}
  };

  return (
    <div className="orders">
      <h1>Orders</h1>
      <table>
        <thead>
          <tr><th>Symbol</th><th>Side</th><th>Type</th><th>Qty</th><th>Filled</th><th>Price</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {list.map((o) => (
            <tr key={o._id}>
              <td className="mono">{o.symbol}</td>
              <td className={o.side === 'buy' ? 'up' : 'down'}>{o.side}</td>
              <td>{o.type}</td>
              <td>{o.quantity}</td>
              <td>{o.filledQuantity}</td>
              <td className="mono">{o.price ? `₹${o.price}` : 'MKT'}</td>
              <td>{o.status}</td>
              <td>
                {['pending', 'partial'].includes(o.status) && (
                  <button className="small" onClick={() => cancel(o._id)}>Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!list.length && <p>No orders</p>}
      <style>{`
        .orders h1 { font-size: 1.5rem; margin-bottom: 1.5rem; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 0.6rem; text-align: left; border-bottom: 1px solid var(--border); }
        th { color: var(--muted); font-size: 0.9rem; }
        button.small { padding: 0.25rem 0.5rem; font-size: 0.8rem; background: var(--red); color: #fff; border: none; border-radius: 4px; }
      `}</style>
    </div>
  );
}
