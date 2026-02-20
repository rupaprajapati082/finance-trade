import Order from '../models/Order.js';
import Trade from '../models/Trade.js';
import User from '../models/User.js';
import Position from '../models/Position.js';
import Instrument from '../models/Instrument.js';

const getMarketUserId = async () => {
  const u = await User.findOne({ email: 'market@system.com' });
  return u?._id;
};

export const matchOrder = async (order, instrument) => {
  const marketUserId = await getMarketUserId();
  const orderPrice = order.type === 'market' ? instrument.currentPrice : (order.price || order.triggerPrice);
  const fillQty = Math.min(order.quantity, Math.floor(instrument.liquidity / 10) || order.quantity);

  if (fillQty <= 0) return { filled: false, order };

  order.filledQuantity = fillQty;
  order.status = fillQty >= order.quantity ? 'filled' : 'partial';
  await order.save();

  await Trade.create({
    buyerId: order.side === 'buy' ? order.userId : marketUserId,
    sellerId: order.side === 'sell' ? order.userId : marketUserId,
    instrumentId: instrument._id,
    symbol: instrument.symbol,
    quantity: fillQty,
    price: orderPrice,
    buyOrderId: order.side === 'buy' ? order._id : null,
    sellOrderId: order.side === 'sell' ? order._id : null,
  });

  const user = await User.findById(order.userId);
  if (order.side === 'buy') {
    user.balance -= fillQty * orderPrice;
    await user.save();
    let pos = await Position.findOne({ userId: order.userId, symbol: instrument.symbol });
    if (!pos) pos = await Position.create({ userId: order.userId, instrumentId: instrument._id, symbol: instrument.symbol, quantity: 0, avgCost: 0 });
    const newQty = pos.quantity + fillQty;
    pos.avgCost = (pos.avgCost * pos.quantity + fillQty * orderPrice) / newQty;
    pos.quantity = newQty;
    await pos.save();
  } else {
    user.balance += fillQty * orderPrice;
    await user.save();
    const pos = await Position.findOne({ userId: order.userId, symbol: instrument.symbol });
    if (pos) {
      pos.quantity -= fillQty;
      if (pos.quantity <= 0) await Position.findByIdAndDelete(pos._id);
      else await pos.save();
    }
  }

  return { filled: true, order };
};
