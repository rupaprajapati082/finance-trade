import { useState } from 'react';

export default function OrderForm({ symbol, currentPrice, onPlaceOrder, disabled }) {
  const [side, setSide] = useState('buy');
  const [type, setType] = useState('market');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [triggerPrice, setTriggerPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = { symbol, side, type, quantity: parseInt(quantity, 10) || 0 };
    if (['limit', 'take_profit'].includes(type)) body.price = parseFloat(price) || 0;
    if (type === 'stop_loss') body.triggerPrice = parseFloat(triggerPrice) || 0;
    onPlaceOrder(body);
    setQuantity('');
    setPrice('');
    setTriggerPrice('');
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <div className="side-toggle">
        <button type="button" className={side === 'buy' ? 'active buy' : ''} onClick={() => setSide('buy')}>Buy</button>
        <button type="button" className={side === 'sell' ? 'active sell' : ''} onClick={() => setSide('sell')}>Sell</button>
      </div>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="market">Market</option>
        <option value="limit">Limit</option>
        <option value="stop_loss">Stop-Loss</option>
        <option value="take_profit">Take-Profit</option>
      </select>
      <input type="number" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} min={1} required />
      {['limit', 'take_profit'].includes(type) && (
        <input type="number" step="0.01" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required={type !== 'market'} />
      )}
      {type === 'stop_loss' && (
        <input type="number" step="0.01" placeholder="Trigger Price" value={triggerPrice} onChange={(e) => setTriggerPrice(e.target.value)} required />
      )}
      <div className="hint">Market: {currentPrice?.toFixed(2)}</div>
      <button type="submit" disabled={disabled}>Place Order</button>
    </form>
  );
}
